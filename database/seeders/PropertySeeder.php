<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Property;

class PropertySeeder extends Seeder
{
    public function run(): void
    {
        $properties = [
            [
                'name' => 'One Bedroom Residence',
                'slug' => 'one-bedroom',
                'type' => 'Apartment',
                'bedrooms' => 1,
                'bathrooms' => 1,
                'square_feet' => 850,
                'description' => 'Spacious one-bedroom apartment with comfortable living areas.',
                'is_available' => false,
            ],
            [
                'name' => 'Two Bedroom Residence',
                'slug' => 'two-bedroom',
                'type' => 'Apartment',
                'bedrooms' => 2,
                'bathrooms' => 2,
                'square_feet' => 950,
                'description' => 'Comfortable two-bedroom apartment with two bathrooms.',
                'is_available' => false,
            ],
        ];

        foreach ($properties as $property) {
            Property::updateOrCreate(
                ['slug' => $property['slug']],
                $property
            );
        }
    }
}
