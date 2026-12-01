<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Blog extends Model
{
    protected $fillable = [
        'title',
        'slug',
        'category',
        'excerpt',
        'content',
        'featured_image',
        'status',
        'published_at',
        'scheduled_at',
    ];

    protected $appends = [
        'featured_image_url',
    ];

    protected function casts(): array
    {
        return [
            'published_at' => 'datetime',
            'scheduled_at' => 'datetime',
        ];
    }

    /**
     * Generate the correct featured image URL.
     */
    public function getFeaturedImageUrlAttribute(): ?string
    {
        if (! $this->featured_image) {
            return null;
        }

        $image = trim($this->featured_image);

        // Support CDN and external image URLs.
        if (filter_var($image, FILTER_VALIDATE_URL)) {
            return $image;
        }

        // Remove leading slash.
        $image = ltrim($image, '/');

        // Remove public directory prefix.
        if (str_starts_with($image, 'public/')) {
            $image = substr($image, 7);
        }

        // Remove old storage prefix.
        if (str_starts_with($image, 'storage/')) {
            $image = substr($image, 8);
        }

        // Add blogs directory if only filename is stored.
        if (! str_starts_with($image, 'blogs/')) {
            $image = 'blogs/'.$image;
        }

        return asset('storage/'.$image);
    }

    /**
     * Blog views.
     */
    public function views(): HasMany
    {
        return $this->hasMany(BlogView::class);
    }

    /**
     * Blog likes.
     */
    public function likes(): HasMany
    {
        return $this->hasMany(BlogLike::class);
    }

    /**
     * Blog comments.
     */
    public function comments(): HasMany
    {
        return $this->hasMany(BlogComment::class);
    }
}
