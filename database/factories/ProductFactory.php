<?php

namespace Database\Factories;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Product>
 */
class ProductFactory extends Factory
{
    public function definition(): array
    {
        $model = strtoupper(fake()->bothify('JN-###?'));
        $slug = Str::slug($model.'-'.fake()->unique()->numberBetween(100, 9999));

        return [
            'category_id' => Category::factory(),
            'slug' => $slug,
            'model_code' => $model,
            'name' => 'CNC '.fake()->words(2, true).' Machine',
            'brand' => fake()->randomElement(['JIAN', 'SUNMAC', 'GOLDSUN', null]),
            'business_scale' => fake()->randomElement(['UMKM', 'Usaha Menengah', 'Manufaktur', null]),
            'description' => fake()->sentence(12),
            'specifications' => [
                'Power' => fake()->numberBetween(3, 45).' kW',
                'Weight' => fake()->numberBetween(500, 6000).' kg',
            ],
            'primary_image_path' => '/images/produk/001.jpg',
            'is_featured' => false,
            'status' => Product::STATUS_PUBLISHED,
            'sort_order' => fake()->numberBetween(1, 200),
        ];
    }

    public function featured(): static
    {
        return $this->state(fn () => ['is_featured' => true]);
    }

    public function draft(): static
    {
        return $this->state(fn () => ['status' => Product::STATUS_DRAFT]);
    }
}
