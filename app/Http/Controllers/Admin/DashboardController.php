<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Blog;
use App\Models\BlogComment;
use App\Models\BlogLike;
use App\Models\BlogView;
use App\Models\EmailHistory;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Http\JsonResponse;

class DashboardController extends Controller
{
    public function stats(): JsonResponse
    {
        // Totals
        $totalBlogs = Blog::count();
        $publishedBlogs = Blog::where('status', 'published')->count();
        $scheduledBlogs = Blog::where('status', 'scheduled')->count();
        $draftBlogs = Blog::where('status', 'draft')->count();

        $totalViews = BlogView::count();
        $totalLikes = BlogLike::count();
        $totalComments = BlogComment::where('is_approved', true)->count();
        $totalEmails = EmailHistory::count();
        $unreadEmails = EmailHistory::where('is_read', false)->count();
        $totalUsers = User::where('is_admin', false)->count();

        // 7-day engagement trend (views, likes, comments)
        $engagementTrend = [];
        for ($i = 6; $i >= 0; $i--) {
            $day = Carbon::today()->subDays($i);
            $dateStr = $day->format('Y-m-d');
            $label = $day->format('M d');

            $views = BlogView::whereDate('created_at', $dateStr)->count();
            $likes = BlogLike::whereDate('created_at', $dateStr)->count();
            $comments = BlogComment::whereDate('created_at', $dateStr)->count();

            $engagementTrend[] = [
                'date'     => $label,
                'views'    => $views,
                'likes'    => $likes,
                'comments' => $comments,
            ];
        }

        // Category breakdown
        $categories = Blog::selectRaw('category, count(*) as count')
            ->groupBy('category')
            ->pluck('count', 'category')
            ->toArray();

        $categoryData = [];
        foreach ($categories as $cat => $count) {
            $categoryData[] = [
                'name'  => ucfirst($cat),
                'count' => $count,
            ];
        }

        // Status breakdown
        $statusData = [
            ['name' => 'Published', 'count' => $publishedBlogs],
            ['name' => 'Scheduled', 'count' => $scheduledBlogs],
            ['name' => 'Draft', 'count' => $draftBlogs],
        ];

        return response()->json([
            'totals' => [
                'blogs'          => $totalBlogs,
                'published'      => $publishedBlogs,
                'scheduled'      => $scheduledBlogs,
                'draft'          => $draftBlogs,
                'views'          => $totalViews,
                'likes'          => $totalLikes,
                'comments'       => $totalComments,
                'emails'         => $totalEmails,
                'unread_emails'  => $unreadEmails,
                'users'          => $totalUsers,
            ],
            'engagement_trend'      => $engagementTrend,
            'category_distribution' => $categoryData,
            'status_distribution'   => $statusData,
        ]);
    }
}
