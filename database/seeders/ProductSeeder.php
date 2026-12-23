<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Product;
use App\Models\ProductImage;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use RuntimeException;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            [
                'name' => 'Peralatan Kayu Solid',
                'slug' => 'peralatan-kayu-solid',
                'description' => 'Pemotongan, penggilingan, milling, dan penyambungan kayu solid',
                'sort_order' => 1,
                'is_active' => true,
            ],
            [
                'name' => 'Peralatan Panel',
                'slug' => 'peralatan-panel',
                'description' => 'Pemotongan & penggergajian, pengikat tepi, pengeboran, dan group overlay panel',
                'sort_order' => 2,
                'is_active' => true,
            ],
            [
                'name' => 'Peralatan Umum',
                'slug' => 'peralatan-umum',
                'description' => 'Pengamplasan datar, berbentuk, lainnya, serta proses pengecatan',
                'sort_order' => 3,
                'is_active' => true,
            ],
            [
                'name' => 'Suku Cadang Mesin',
                'slug' => 'suku-cadang-mesin',
                'description' => 'Peralatan penggilingan, pengumpanan, pengelompokkan, serta aksesoris & bahan habis pakai',
                'sort_order' => 4,
                'is_active' => true,
            ],
        ];

        $categoryMap = [];
        foreach ($categories as $item) {
            $category = Category::updateOrCreate(
                ['slug' => $item['slug']],
                $item
            );
            $categoryMap[$category->slug] = $category->id;
        }

        $jsonPath = database_path('data/products.json');
        if (! is_file($jsonPath)) {
            return;
        }

        $decoded = json_decode((string) file_get_contents($jsonPath), true);
        if (! is_array($decoded)) {
            throw new RuntimeException('Format database/data/products.json tidak valid.');
        }

        $items = $decoded['products'] ?? $decoded;

        DB::transaction(function () use ($items, &$categoryMap) {
            foreach ($items as $row) {
                $categoryName = trim((string) ($row['category'] ?? ''));
                $categorySlug = $row['category_slug']
                    ?? ($categoryName !== '' ? Str::slug($categoryName) : 'peralatan-kayu-solid');

                if (! isset($categoryMap[$categorySlug])) {
                    $category = Category::firstOrCreate(
                        ['slug' => $categorySlug],
                        [
                            'name' => $categoryName !== '' ? $categoryName : Str::title(str_replace('-', ' ', $categorySlug)),
                            'description' => '',
                            'sort_order' => count($categoryMap) + 1,
                            'is_active' => true,
                        ]
                    );
                    $categoryMap[$categorySlug] = $category->id;
                }

                $categoryId = $categoryMap[$categorySlug] ?? reset($categoryMap);
                if (! $categoryId) {
                    continue;
                }

                $modelCode = $row['model_code'] ?? $row['model'] ?? null;
                $description = $row['description'] ?? $row['desc'] ?? null;
                $specifications = $row['specifications'] ?? $row['specs'] ?? null;
                $shortDescription = $row['short_description']
                    ?? ($description ? Str::limit(trim((string) $description), 160) : null);

                $slug = $row['slug'] ?? Str::slug(($row['name'] ?? 'produk') . '-' . ($modelCode ?? ''));

                $product = Product::updateOrCreate(
                    ['slug' => $slug],
                    [
                        'category_id' => $categoryId,
                        'name' => $row['name'],
                        'model_code' => $modelCode,
                        'brand' => $row['brand'] ?? null,
                        'business_scale' => $row['business_scale'] ?? null,
                        'short_description' => $shortDescription,
                        'description' => $description,
                        'specifications' => $specifications,
                        'is_featured' => (bool) ($row['is_featured'] ?? false),
                        'status' => $row['status'] ?? 'published',
                    ]
                );

                // Dukung format `images` (array) maupun `image` (string tunggal di products.json)
                $imageList = [];
                if (! empty($row['images']) && is_array($row['images'])) {
                    $imageList = $row['images'];
                } elseif (! empty($row['image']) && is_string($row['image'])) {
                    $imageList = [$row['image']];
                }

                foreach ($imageList as $index => $img) {
                    $filePath = is_string($img) ? $img : ($img['file_path'] ?? null);
                    if (! $filePath) {
                        continue;
                    }

                    ProductImage::updateOrCreate(
                        [
                            'product_id' => $product->id,
                            'file_path' => $filePath,
                        ],
                        [
                            'alt_text' => is_array($img) ? ($img['alt_text'] ?? $product->name) : $product->name,
                            'is_primary' => is_array($img) ? (bool) ($img['is_primary'] ?? $index === 0) : ($index === 0),
                            'sort_order' => is_array($img) ? (int) ($img['sort_order'] ?? $index) : $index,
                        ]
                    );
                }
            }
        });
    }
}