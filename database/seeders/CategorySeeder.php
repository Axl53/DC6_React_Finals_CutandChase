<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            ['name' => 'Discs', 'slug' => 'discs', 'description' => 'Match and training discs built for consistent flight.', 'sort_order' => 1, 'is_featured' => true],
            ['name' => 'Jerseys', 'slug' => 'jerseys', 'description' => 'Lightweight tops for hot, high-intensity points.', 'sort_order' => 2, 'is_featured' => true],
            ['name' => 'Cleats', 'slug' => 'cleats', 'description' => 'Footwear that supports explosive cuts and pivots.', 'sort_order' => 3, 'is_featured' => true],
            ['name' => 'Accessories', 'slug' => 'accessories', 'description' => 'Bags, gloves, cones, and field-day essentials.', 'sort_order' => 4, 'is_featured' => true],
        ];

        foreach ($categories as $category) {
            Category::updateOrCreate(['slug' => $category['slug']], $category);
        }
    }
}
