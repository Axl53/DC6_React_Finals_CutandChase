<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminUserSeeder extends Seeder
{
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => 'admin@cutandchase.test'],
            [
                'name' => 'Cut & Chase Admin',
                'phone' => '09175552201',
                'role' => 'admin',
                'password' => Hash::make('password'),
                'email_verified_at' => now(),
            ],
        );

        User::updateOrCreate(
            ['email' => 'customer@cutandchase.test'],
            [
                'name' => 'Axl Montuya',
                'phone' => '09175552201',
                'role' => 'customer',
                'password' => Hash::make('password'),
                'email_verified_at' => now(),
            ],
        );
    }
}
