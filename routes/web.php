<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\BlogController;
use App\Http\Controllers\BlogInteractionController;
use App\Http\Controllers\PropertyController;
use App\Http\Controllers\InquiryController;
use App\Http\Controllers\Auth\UserAuthController;
use App\Http\Controllers\Admin\AuthController as AdminAuthController;
use App\Http\Controllers\Admin\BlogController as AdminBlogController;
use App\Http\Controllers\Admin\DashboardController as AdminDashboardController;
use App\Http\Controllers\Admin\EmailHistoryController;
use App\Http\Controllers\Admin\EmailRecipientController;

// =====================================================
// PUBLIC USER AUTH API ROUTES (/api/auth/...)
// =====================================================

Route::prefix('api/auth')->group(function () {
    Route::post('/register', [UserAuthController::class, 'register']);
    Route::post('/login', [UserAuthController::class, 'login']);
    Route::get('/me', [UserAuthController::class, 'me']);
    Route::post('/logout', [UserAuthController::class, 'logout'])->middleware('auth');
});

// =====================================================
// PUBLIC API ROUTES
// =====================================================

Route::prefix('api')->group(function () {
    Route::get('/properties', [PropertyController::class, 'index']);
    Route::get('/blogs', [BlogController::class, 'index']);
    Route::get('/blogs/{slug}', [BlogController::class, 'show']);

    // Blog Interactions
    Route::post('/blogs/{slug}/view', [BlogInteractionController::class, 'recordView']);
    Route::get('/blogs/{slug}/comments', [BlogInteractionController::class, 'getComments']);

    Route::middleware('auth')->group(function () {
        Route::post('/blogs/{slug}/like', [BlogInteractionController::class, 'toggleLike']);
        Route::post('/blogs/{slug}/comments', [BlogInteractionController::class, 'storeComment']);
    });

    Route::post('/inquiries', [InquiryController::class, 'store'])
        ->middleware('throttle:5,1')
        ->name('inquiries.store');
});

// =====================================================
// ADMIN API ROUTES (/api/admin/...)
// =====================================================

Route::prefix('api/admin')->group(function () {
    Route::post('/login', [AdminAuthController::class, 'login'])
        ->middleware('guest');

    Route::middleware(['auth', 'admin'])->group(function () {
        Route::get('/me', [AdminAuthController::class, 'me']);
        Route::post('/logout', [AdminAuthController::class, 'logout']);
        Route::post('/change-password', [AdminAuthController::class, 'changePassword']);

        // Dashboard stats & charts
        Route::get('/dashboard-stats', [AdminDashboardController::class, 'stats']);

        // Blog management API
        Route::get('/blogs', [AdminBlogController::class, 'index']);
        Route::post('/blogs', [AdminBlogController::class, 'store']);
        Route::get('/blogs/{blog}', [AdminBlogController::class, 'show']);
        Route::post('/blogs/{blog}', [AdminBlogController::class, 'update']);
        Route::delete('/blogs/{blog}', [AdminBlogController::class, 'destroy']);

        // Email history API
        Route::get('/email-history', [EmailHistoryController::class, 'index']);
        Route::patch('/email-history/{email}/read', [EmailHistoryController::class, 'markRead']);
        Route::post('/email-history/{email}/resend', [EmailHistoryController::class, 'resend']);

        // Email recipients management API
        Route::get('/email-recipients', [EmailRecipientController::class, 'index']);
        Route::post('/email-recipients', [EmailRecipientController::class, 'store']);
        Route::put('/email-recipients/{recipient}', [EmailRecipientController::class, 'update']);
        Route::patch('/email-recipients/{recipient}/toggle', [EmailRecipientController::class, 'toggle']);
        Route::delete('/email-recipients/{recipient}', [EmailRecipientController::class, 'destroy']);
    });
});

// =====================================================
// LEGACY / DIRECT ADMIN ROUTES (JSON ONLY IF EXPECTED)
// If refreshed in browser (text/html), serves SPA view('app')
// =====================================================

Route::prefix('admin')->group(function () {
    Route::post('/login', [AdminAuthController::class, 'login'])
        ->middleware('guest');

    Route::middleware(['auth', 'admin'])->group(function () {
        Route::get('/me', function (Request $request) {
            return $request->expectsJson()
                ? app(AdminAuthController::class)->me($request)
                : view('app');
        });

        Route::post('/logout', [AdminAuthController::class, 'logout']);
        Route::post('/change-password', [AdminAuthController::class, 'changePassword']);

        Route::get('/dashboard-stats', function (Request $request) {
            return $request->expectsJson()
                ? app(AdminDashboardController::class)->stats()
                : view('app');
        });

        Route::get('/blogs', function (Request $request) {
            return $request->expectsJson()
                ? app(AdminBlogController::class)->index()
                : view('app');
        });

        Route::post('/blogs', [AdminBlogController::class, 'store']);

        Route::get('/blogs/{blog}', function (Request $request, \App\Models\Blog $blog) {
            return $request->expectsJson()
                ? app(AdminBlogController::class)->show($blog)
                : view('app');
        });

        Route::post('/blogs/{blog}', [AdminBlogController::class, 'update']);
        Route::delete('/blogs/{blog}', [AdminBlogController::class, 'destroy']);

        Route::get('/email-history', function (Request $request) {
            return $request->expectsJson()
                ? app(EmailHistoryController::class)->index()
                : view('app');
        });

        Route::patch('/email-history/{email}/read', [EmailHistoryController::class, 'markRead']);
    });
});

// =====================================================
// REACT SPA FALLBACK
// =====================================================

Route::view('/', 'app');

Route::get('/{any}', function () {
    return view('app');
})->where('any', '^(?!api(?:/|$)).*');
