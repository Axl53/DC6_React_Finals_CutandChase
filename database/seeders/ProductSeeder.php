<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $products = [
            ['category' => 'discs', 'name' => 'Official Match Disc', 'slug' => 'official-match-disc', 'short_description' => 'Competition-ready 175g disc.', 'description' => 'Built for accurate release, stable edge control, and long tournament days.', 'price' => 950, 'stock' => 24, 'status' => 'active', 'featured' => true],
            ['category' => 'discs', 'name' => 'Training Disc Pack', 'slug' => 'training-disc-pack', 'short_description' => 'Multi-pack for drills and warmups.', 'description' => 'A durable set of training discs ideal for reps, stacks, and team sessions.', 'price' => 1890, 'stock' => 14, 'status' => 'active', 'featured' => true],
            ['category' => 'jerseys', 'name' => 'Velocity Jersey', 'slug' => 'velocity-jersey', 'short_description' => 'Breathable fit for all-weather play.', 'description' => 'Moisture-wicking fabric with a relaxed cut for handler and cutter movement.', 'price' => 1300, 'stock' => 18, 'status' => 'active', 'featured' => true],
            ['category' => 'jerseys', 'name' => 'Club Lite Jersey', 'slug' => 'club-lite-jersey', 'short_description' => 'Quick-dry mesh for league nights.', 'description' => 'Lightweight jersey designed for comfort, airflow, and repeated wash cycles.', 'price' => 1280, 'stock' => 16, 'status' => 'active', 'featured' => false],
            ['category' => 'cleats', 'name' => 'Pivot Cleats', 'slug' => 'pivot-cleats', 'short_description' => 'Explosive grip for sharp directional changes.', 'description' => 'Supportive sole and traction pattern tuned for quick cuts and stable landings.', 'price' => 3490, 'stock' => 6, 'status' => 'active', 'featured' => true],
            ['category' => 'cleats', 'name' => 'Rapid Cut Cleats', 'slug' => 'rapid-cut-cleats', 'short_description' => 'High-traction sole for wet or dry fields.', 'description' => 'Built for aggressive acceleration with secure heel support and toe flex.', 'price' => 3490, 'stock' => 8, 'status' => 'active', 'featured' => false],
            ['category' => 'accessories', 'name' => 'Grip Gloves', 'slug' => 'grip-gloves', 'short_description' => 'Weather-ready hold for rainy points.', 'description' => 'Flexible gloves that improve confidence on damp throws and layouts.', 'price' => 760, 'stock' => 8, 'status' => 'active', 'featured' => false],
            ['category' => 'accessories', 'name' => 'Carry Disc Bag', 'slug' => 'carry-disc-bag', 'short_description' => 'Holds up to 6 discs with side storage.', 'description' => 'Compact sideline bag with space for discs, tape, and a light jacket.', 'price' => 1190, 'stock' => 4, 'status' => 'active', 'featured' => true],
        ];

        foreach ($products as $product) {
            $category = Category::where('slug', $product['category'])->firstOrFail();

            Product::updateOrCreate(
                ['slug' => $product['slug']],
                [
                    'category_id' => $category->id,
                    'name' => $product['name'],
                    'short_description' => $product['short_description'],
                    'description' => $product['description'],
                    'price' => $product['price'],
                    'stock' => $product['stock'],
                    'status' => $product['status'],
                    'featured' => $product['featured'],
                ],
            );
        }
    }
}
