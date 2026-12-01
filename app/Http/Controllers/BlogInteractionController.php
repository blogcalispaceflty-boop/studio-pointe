<?php

namespace App\Http\Controllers;

use App\Models\Blog;
use App\Models\BlogComment;
use App\Models\BlogLike;
use App\Models\BlogView;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class BlogInteractionController extends Controller
{
    /**
     * Record a view for a blog post.
     */
    public function recordView(Request $request, string $slug): JsonResponse
    {
        $blog = Blog::where('slug', $slug)->firstOrFail();
        $ip = $request->ip();
        $userId = Auth::id();

        // Prevent duplicate views within 1 hour from the same IP/user
        $existing = BlogView::where('blog_id', $blog->id)
            ->where(function ($q) use ($ip, $userId) {
                if ($userId) {
                    $q->where('user_id', $userId);
                } else {
                    $q->where('ip_address', $ip);
                }
            })
            ->where('created_at', '>=', now()->subHour())
            ->exists();

        if (! $existing) {
            BlogView::create([
                'blog_id'    => $blog->id,
                'user_id'    => $userId,
                'ip_address' => $ip,
            ]);
        }

        $viewsCount = BlogView::where('blog_id', $blog->id)->count();

        return response()->json([
            'views_count' => $viewsCount,
        ]);
    }

    /**
     * Toggle like for a blog post (requires auth).
     */
    public function toggleLike(Request $request, string $slug): JsonResponse
    {
        $blog = Blog::where('slug', $slug)->firstOrFail();
        $userId = Auth::id();

        $like = BlogLike::where('blog_id', $blog->id)
            ->where('user_id', $userId)
            ->first();

        if ($like) {
            $like->delete();
            $liked = false;
        } else {
            BlogLike::create([
                'blog_id' => $blog->id,
                'user_id' => $userId,
            ]);
            $liked = true;
        }

        $likesCount = BlogLike::where('blog_id', $blog->id)->count();

        return response()->json([
            'liked'       => $liked,
            'likes_count' => $likesCount,
        ]);
    }

    /**
     * Get approved comments for a blog post.
     */
    public function getComments(string $slug): JsonResponse
    {
        $blog = Blog::where('slug', $slug)->firstOrFail();

        $comments = BlogComment::with(['user:id,name'])
            ->where('blog_id', $blog->id)
            ->where('is_approved', true)
            ->latest()
            ->paginate(15);

        return response()->json($comments);
    }

    /**
     * Store a new comment (requires auth).
     */
    public function storeComment(Request $request, string $slug): JsonResponse
    {
        $blog = Blog::where('slug', $slug)->firstOrFail();

        $validated = $request->validate([
            'content' => ['required', 'string', 'min:3', 'max:1500'],
        ]);

        $comment = BlogComment::create([
            'blog_id'     => $blog->id,
            'user_id'     => Auth::id(),
            'content'     => trim($validated['content']),
            'is_approved' => true,
        ]);

        $comment->load('user:id,name');

        $totalComments = BlogComment::where('blog_id', $blog->id)->where('is_approved', true)->count();

        return response()->json([
            'message'        => 'Comment posted successfully.',
            'comment'        => $comment,
            'comments_count' => $totalComments,
        ], 201);
    }
}
