<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Product;
use App\Models\ProductImage;
use App\Models\ProductSlugAlias;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;

class ProductSeeder extends Seeder
{
    /** @var list<string> */
    private const FEATURED_SLUGS = [
        'mh3248x120t',
        'asah-gergaji',
        '069-ht7-t8',
        '077-kl-468j',
    ];

    public function run(): void
    {
        $path = database_path('data/products.json');
        if (! File::exists($path)) {
            $this->command?->warn("Seed file not found: {$path}");

            return;
        }

        $payload = json_decode(File::get($path), true);
        $items = $payload['products'] ?? [];
        $aliases = $payload['aliases'] ?? [];

        $categoryCache = [];
        $catOrder = 1;
        $productBySlug = [];

        foreach ($items as $index => $item) {
            $categoryName = trim((string) ($item['category'] ?? 'Lainnya'));
            if (! isset($categoryCache[$categoryName])) {
                $cat = Category::query()->firstOrCreate(
                    ['slug' => Str::slug($categoryName)],
                    [
                        'name' => $categoryName,
                        'sort_order' => $catOrder++,
                        'is_active' => true,
                    ]
                );
                $categoryCache[$categoryName] = $cat;
            }

            $slug = trim((string) $item['slug']);
            $imagePath = isset($item['image']) ? trim((string) $item['image']) : null;

            $status = ($item['status'] ?? null) === Product::STATUS_DRAFT
                ? Product::STATUS_DRAFT
                : (($item['status'] ?? null) === Product::STATUS_ARCHIVED ? Product::STATUS_ARCHIVED : Product::STATUS_PUBLISHED);

            $product = Product::query()->updateOrCreate(
                ['slug' => $slug],
                [
                    'category_id' => $categoryCache[$categoryName]->id,
                    'model_code' => trim((string) ($item['model'] ?? $slug)),
                    'name' => trim((string) ($item['name'] ?? $item['model'] ?? $slug)),
                    'description' => isset($item['desc']) && trim((string) $item['desc']) !== '' ? trim((string) $item['desc']) : null,
                    'specifications' => is_array($item['specs'] ?? null) ? $item['specs'] : [],
                    'i18n' => is_array($item['i18n'] ?? null) ? $item['i18n'] : null,
                    'primary_image_path' => $imagePath ?: null,
                    'is_featured' => in_array($slug, self::FEATURED_SLUGS, true),
                    'status' => $status,
                    'sort_order' => $index + 1,
                ]
            );

            if ($imagePath) {
                ProductImage::query()->updateOrCreate(
                    [
                        'product_id' => $product->id,
                        'file_path' => $imagePath,
                    ],
                    [
                        'alt_text' => trim($product->model_code.' '.$product->name),
                        'is_primary' => true,
                        'sort_order' => 0,
                    ]
                );
            }

            $productBySlug[$slug] = $product;
        }

        foreach ($aliases as $alias => $targetSlug) {
            $target = $productBySlug[$targetSlug] ?? Product::query()->where('slug', $targetSlug)->first();
            if (! $target) {
                continue;
            }

            ProductSlugAlias::query()->updateOrCreate(
                ['alias' => $alias],
                ['product_id' => $target->id]
            );
        }
    }
}
