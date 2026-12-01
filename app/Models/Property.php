<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Property extends Model
{
    protected $fillable = [
        'name',
        'slug',
        'type',
        'bedrooms',
        'bathrooms',
        'square_feet',
        'description',
        'rent',
        'is_available',
        'featured_image',
    ];

    protected function casts(): array
    {
        return [
            'is_available' => 'boolean',
            'rent' => 'decimal:2',
        ];
    }
}
