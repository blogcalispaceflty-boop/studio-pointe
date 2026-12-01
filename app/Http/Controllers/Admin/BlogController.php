<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Blog;
use Carbon\Carbon;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class BlogController extends Controller
{
    /**
     * List all blogs for the admin panel (paginated).
     */
    public function index(): JsonResponse
    {
        // Auto-promote any past-due scheduled blogs to published
        Blog::where('status', 'scheduled')
            ->whereNotNull('scheduled_at')
            ->where('scheduled_at', '<=', now())
            ->update([
                'status' => 'published',
            ]);

        $blogs = Blog::withCount([
                'views',
                'likes',
                'comments' => fn ($q) => $q->where('is_approved', true),
            ])
            ->latest()
            ->paginate(15);

        return response()->json(array_merge($blogs->toArray(), [
            'published_count' => Blog::where('status', 'published')->count(),
            'draft_count'     => Blog::where('status', 'draft')->count(),
            'scheduled_count' => Blog::where('status', 'scheduled')->count(),
        ]));
    }

    /**
     * Show a single blog for editing.
     */
    public function show(Blog $blog): JsonResponse
    {
        return response()->json([
            'data' => $blog,
        ]);
    }

    /**
     * Store a newly created blog post.
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'title'          => ['required', 'string', 'max:255'],
            'category'       => ['nullable', 'string', 'max:100'],
            'excerpt'        => ['nullable', 'string', 'max:500'],
            'content'        => ['required', 'string'],
            'status'         => ['nullable', 'string', 'in:draft,published,scheduled'],
            'scheduled_at'   => ['nullable'],
            'featured_image' => ['nullable', 'image', 'mimes:jpeg,png,webp', 'max:5120'],
        ]);

        $validated['slug'] = $this->generateUniqueSlug($validated['title']);

        if ($request->hasFile('featured_image')) {
            $validated['featured_image'] = $request->file('featured_image')
                ->store('blogs', 'public');
        }

        $publishOption = $request->input('publish_option') ?? $validated['status'] ?? 'draft';

        if ($publishOption === 'scheduled' || $publishOption === 'publish_later' || ($request->filled('scheduled_at') && $publishOption !== 'published' && $publishOption !== 'publish_now')) {
            $scheduleTime = Carbon::parse($request->input('scheduled_at'));
            $validated['status'] = 'scheduled';
            $validated['scheduled_at'] = $scheduleTime;
            $validated['published_at'] = $scheduleTime;
        } elseif ($publishOption === 'published' || $publishOption === 'publish_now') {
            $validated['status'] = 'published';
            $validated['scheduled_at'] = null;
            $validated['published_at'] = now();
        } else {
            $validated['status'] = 'draft';
            $validated['scheduled_at'] = null;
            $validated['published_at'] = null;
        }

        $blog = Blog::create($validated);

        return response()->json([
            'message' => 'Blog created successfully.',
            'data'    => $blog,
        ], 201);
    }

    /**
     * Update the specified blog post.
     */
    public function update(Request $request, Blog $blog): JsonResponse
    {
        $validated = $request->validate([
            'title'          => ['required', 'string', 'max:255'],
            'category'       => ['nullable', 'string', 'max:100'],
            'excerpt'        => ['nullable', 'string', 'max:500'],
            'content'        => ['required', 'string'],
            'status'         => ['nullable', 'string', 'in:draft,published,scheduled'],
            'scheduled_at'   => ['nullable'],
            'featured_image' => ['nullable', 'image', 'mimes:jpeg,png,webp', 'max:5120'],
        ]);

        if ($validated['title'] !== $blog->title) {
            $validated['slug'] = $this->generateUniqueSlug($validated['title'], $blog->id);
        }

        if ($request->hasFile('featured_image')) {
            if ($blog->featured_image) {
                Storage::disk('public')->delete($blog->featured_image);
            }

            $validated['featured_image'] = $request->file('featured_image')
                ->store('blogs', 'public');
        }

        if ($request->boolean('remove_featured_image')) {
            if ($blog->featured_image) {
                Storage::disk('public')->delete($blog->featured_image);
            }

            $validated['featured_image'] = null;
        }

        $publishOption = $request->input('publish_option') ?? $validated['status'] ?? 'draft';

        if ($publishOption === 'scheduled' || $publishOption === 'publish_later' || ($request->filled('scheduled_at') && $publishOption !== 'published' && $publishOption !== 'publish_now')) {
            $scheduleTime = Carbon::parse($request->input('scheduled_at'));
            $validated['status'] = 'scheduled';
            $validated['scheduled_at'] = $scheduleTime;
            $validated['published_at'] = $scheduleTime;
        } elseif ($publishOption === 'published' || $publishOption === 'publish_now') {
            $validated['status'] = 'published';
            $validated['scheduled_at'] = null;
            $validated['published_at'] = $blog->published_at ?? now();
        } else {
            $validated['status'] = 'draft';
            $validated['scheduled_at'] = null;
            $validated['published_at'] = null;
        }

        $blog->update($validated);

        return response()->json([
            'message' => 'Blog updated successfully.',
            'data'    => $blog->fresh(),
        ]);
    }

    /**
     * Delete the specified blog post.
     */
    public function destroy(Blog $blog): JsonResponse
    {
        if ($blog->featured_image) {
            Storage::disk('public')->delete($blog->featured_image);
        }

        $blog->delete();

        return response()->json([
            'message' => 'Blog deleted successfully.',
        ]);
    }

    /**
     * Generate a unique slug from the given title.
     */
    private function generateUniqueSlug(string $title, ?int $excludeId = null): string
    {
        $slug = Str::slug($title);
        $original = $slug;
        $counter = 1;

        while (
            Blog::where('slug', $slug)
                ->when($excludeId, fn ($q) => $q->where('id', '!=', $excludeId))
                ->exists()
        ) {
            $slug = $original . '-' . $counter;
            $counter++;
        }

        return $slug;
    }
}
