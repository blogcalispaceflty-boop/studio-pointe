<?php

namespace App\Http\Controllers;

use App\Models\Blog;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class BlogController extends Controller
{
    public function index(Request $request)
    {
        // Auto-promote any past-due scheduled blogs to published
        Blog::where('status', 'scheduled')
            ->whereNotNull('scheduled_at')
            ->where('scheduled_at', '<=', now())
            ->update([
                'status' => 'published',
            ]);

        $query = Blog::query()
            ->withCount([
                'views',
                'likes',
                'comments' => fn ($q) => $q->where('is_approved', true),
            ])
            ->where(function ($q) {
                $q->where(function ($sub) {
                    $sub->where('status', 'published')
                        ->where(function ($timeCheck) {
                            $timeCheck->whereNull('published_at')
                                ->orWhere('published_at', '<=', now());
                        });
                })->orWhere(function ($sub) {
                    $sub->where('status', 'scheduled')
                        ->whereNotNull('scheduled_at')
                        ->where('scheduled_at', '<=', now());
                });
            });

        if ($request->filled('category') && $request->input('category') !== 'all') {
            $query->where('category', $request->input('category'));
        }

        if ($request->filled('search')) {
            $search = '%' . $request->input('search') . '%';
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', $search)
                    ->orWhere('excerpt', 'like', $search)
                    ->orWhere('content', 'like', $search);
            });
        }

        return $query->latest('published_at')->paginate(9);
    }

    public function show(string $slug)
    {
        $blog = Blog::where('slug', $slug)
            ->withCount([
                'views',
                'likes',
                'comments' => fn ($q) => $q->where('is_approved', true),
            ])
            ->firstOrFail();

        // Allow preview if authenticated admin
        if (Auth::check() && Auth::user()?->is_admin) {
            $blog->is_liked = $blog->likes()->where('user_id', Auth::id())->exists();
            return response()->json($blog);
        }

        // Auto-promote if scheduled time has arrived
        if ($blog->status === 'scheduled' && $blog->scheduled_at && $blog->scheduled_at <= now()) {
            $blog->update(['status' => 'published']);
            $blog->refresh();
        }

        $isPublished = ($blog->status === 'published' && (! $blog->published_at || $blog->published_at <= now()))
            || ($blog->status === 'scheduled' && $blog->scheduled_at && $blog->scheduled_at <= now());

        if (! $isPublished) {
            abort(404, 'Article not found or not yet published.');
        }

        $blog->is_liked = Auth::check() ? $blog->likes()->where('user_id', Auth::id())->exists() : false;

        return response()->json($blog);
    }
}
