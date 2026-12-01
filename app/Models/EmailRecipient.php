<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class EmailRecipient extends Model
{
    protected $fillable = [
        'name',
        'email',
        'role',
        'is_active',
        'receive_all_inquiries',
        'notes',
    ];

    protected function casts(): array
    {
        return [
            'is_active'             => 'boolean',
            'receive_all_inquiries' => 'boolean',
        ];
    }
}
