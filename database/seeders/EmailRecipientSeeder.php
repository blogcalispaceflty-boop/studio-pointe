<?php

namespace Database\Seeders;

use App\Models\EmailRecipient;
use Illuminate\Database\Seeder;

class EmailRecipientSeeder extends Seeder
{
    public function run(): void
    {
        if (EmailRecipient::count() === 0) {
            EmailRecipient::create([
                'name'                  => 'Studio Pointe Leasing Office',
                'email'                 => 'leasing@studiopointe.com',
                'role'                  => 'Leasing',
                'is_active'             => true,
                'receive_all_inquiries' => true,
                'notes'                 => 'Primary recipient for resident inquiries and tour scheduling.',
            ]);

            EmailRecipient::create([
                'name'                  => 'General Administration',
                'email'                 => 'admin@studiopointe.com',
                'role'                  => 'Management',
                'is_active'             => true,
                'receive_all_inquiries' => true,
                'notes'                 => 'Receives carbon copy of all inbound contact messages.',
            ]);
        }
    }
}
