<?php

namespace App\Services;

use App\Models\Category;
use App\Models\Product;
use App\Models\ProductImage;
use App\Models\ProductSlugAlias;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class ProductService
{
    /**
     * @param  array<string, mixed>  $data
     */
    public function create(array $data): Product
    {
        return DB::transaction(function () use ($data): Product {
            $categoryId = $this->resolveCategoryId($data);
            $slug = $this->generateUniqueSlug(
                (string) ($data['slug'] ?? ''),
                (string) ($data['name'] ?? 'produk'),
                (string) ($data['model_code'] ?? '')
            );

            $product = Product::create([
                'category_id' => $categoryId,
                'name' => (string) $data['name'],
                'model_code' => $this->nullableString($data['model_code'] ?? null),
                'slug' => $slug,
                'brand' => $this->nullableString($data['brand'] ?? null),
                'business_scale' => $this->nullableString($data['business_scale'] ?? null),
                'short_description' => $this->nullableString($data['short_description'] ?? null),
                'description' => $this->nullableString($data['description'] ?? null),
                'specifications' => $this->normalizeSpecifications($data['specifications'] ?? null),
                'is_featured' => (bool) ($data['is_featured'] ?? false),
                'status' => $this->normalizeStatus($data['status'] ?? Product::STATUS_DRAFT),
            ]);

            $this->syncImages($product, $data);

            return $product->load(['category', 'images', 'aliases']);
        });
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function update(Product $product, array $data): Product
    {
        return DB::transaction(function () use ($product, $data): Product {
            $oldSlug = (string) $product->slug;

            $payload = [];

            if (array_key_exists('category_id', $data) || array_key_exists('category_slug', $data)) {
                $payload['category_id'] = $this->resolveCategoryId($data, $product->category_id);
            }

            if (array_key_exists('name', $data)) {
                $payload['name'] = (string) $data['name'];
            }

            if (array_key_exists('model_code', $data)) {
                $payload['model_code'] = $this->nullableString($data['model_code']);
            }

            if (array_key_exists('brand', $data)) {
                $payload['brand'] = $this->nullableString($data['brand']);
            }

            if (array_key_exists('business_scale', $data)) {
                $payload['business_scale'] = $this->nullableString($data['business_scale']);
            }

            if (array_key_exists('short_description', $data)) {
                $payload['short_description'] = $this->nullableString($data['short_description']);
            }

            if (array_key_exists('description', $data)) {
                $payload['description'] = $this->nullableString($data['description']);
            }

            if (array_key_exists('specifications', $data)) {
                $payload['specifications'] = $this->normalizeSpecifications($data['specifications']);
            }

            if (array_key_exists('is_featured', $data)) {
                $payload['is_featured'] = (bool) $data['is_featured'];
            }

            if (array_key_exists('status', $data)) {
                $payload['status'] = $this->normalizeStatus($data['status']);
            }

            if (array_key_exists('slug', $data) && filled($data['slug'])) {
                $candidateSlug = Str::slug((string) $data['slug']);
                if ($candidateSlug !== '' && $candidateSlug !== $oldSlug) {
                    $payload['slug'] = $this->generateUniqueSlug($candidateSlug, $product->name, (string) $product->model_code, $product->id);
                }
            }

            if ($payload !== []) {
                $product->update($payload);
            }

            if ($product->slug !== $oldSlug && $oldSlug !== '') {
                ProductSlugAlias::query()->firstOrCreate(
                    ['slug' => $oldSlug],
                    ['product_id' => $product->id]
                );
                // Hapus alias jika slug baru pernah tercatat sebagai alias milik produk lain/sendiri
                ProductSlugAlias::query()->where('slug', $product->slug)->delete();
            }

            $this->syncImages($product, $data);

            return $product->fresh(['category', 'images', 'aliases']) ?? $product;
        });
    }

    public function delete(Product $product): void
    {
        DB::transaction(function () use ($product): void {
            $paths = $product->images()->pluck('file_path')->all();

            $product->delete();

            foreach ($paths as $path) {
                $this->deletePublicFileIfLocal((string) $path);
            }
        });
    }

    /**
     * @param  array<string, mixed>  $data
     */
    private function resolveCategoryId(array $data, ?int $fallbackId = null): int
    {
        if (! empty($data['category_id'])) {
            return (int) $data['category_id'];
        }

        if (! empty($data['category_slug'])) {
            $categoryId = Category::query()
                ->where('slug', (string) $data['category_slug'])
                ->value('id');

            if ($categoryId) {
                return (int) $categoryId;
            }
        }

        if ($fallbackId !== null) {
            return $fallbackId;
        }

        $firstId = Category::query()->ordered()->value('id');
        if (! $firstId) {
            throw new \RuntimeException('Kategori produk belum tersedia.');
        }

        return (int) $firstId;
    }

    private function generateUniqueSlug(string $preferred, string $name, string $modelCode = '', ?int $ignoreId = null): string
    {
        $base = Str::slug($preferred !== '' ? $preferred : trim($name . ' ' . $modelCode));
        if ($base === '') {
            $base = 'produk';
        }

        $slug = $base;
        $counter = 2;

        while ($this->slugExists($slug, $ignoreId)) {
            $slug = $base . '-' . $counter;
            $counter++;
        }

        return $slug;
    }

    private function slugExists(string $slug, ?int $ignoreId = null): bool
    {
        $productQuery = Product::query()->where('slug', $slug);
        if ($ignoreId !== null) {
            $productQuery->where('id', '!=', $ignoreId);
        }

        if ($productQuery->exists()) {
            return true;
        }

        $aliasQuery = ProductSlugAlias::query()->where('slug', $slug);
        if ($ignoreId !== null) {
            $aliasQuery->where('product_id', '!=', $ignoreId);
        }

        return $aliasQuery->exists();
    }

    /**
     * @param  array<string, mixed>  $data
     */
    private function syncImages(Product $product, array $data): void
    {
        $deleteIds = array_values(array_filter(array_map(
            static fn ($id): int => (int) $id,
            (array) ($data['delete_image_ids'] ?? [])
        )));

        if ($deleteIds !== []) {
            $imagesToDelete = $product->images()->whereIn('id', $deleteIds)->get();
            foreach ($imagesToDelete as $img) {
                $this->deletePublicFileIfLocal((string) $img->file_path);
                $img->delete();
            }
        }

        $uploadedFiles = $data['images'] ?? [];
        if (is_array($uploadedFiles)) {
            $nextSort = ((int) $product->images()->max('sort_order')) + 1;
            $altDefault = (string) $product->name;

            foreach ($uploadedFiles as $file) {
                if (! $file instanceof UploadedFile) {
                    continue;
                }

                $storedPath = $file->store('products/' . $product->id, 'public');

                ProductImage::create([
                    'product_id' => $product->id,
                    'file_path' => $storedPath,
                    'alt_text' => $altDefault,
                    'is_primary' => false,
                    'sort_order' => $nextSort++,
                ]);
            }
        }

        if (array_key_exists('primary_image_id', $data) && filled($data['primary_image_id'])) {
            $primaryId = (int) $data['primary_image_id'];
            $product->images()->update(['is_primary' => false]);
            $product->images()->where('id', $primaryId)->update(['is_primary' => true]);
        } elseif (! $product->images()->where('is_primary', true)->exists()) {
            $firstImage = $product->images()->ordered()->first();
            if ($firstImage) {
                $firstImage->update(['is_primary' => true]);
            }
        }
    }

    private function deletePublicFileIfLocal(string $path): void
    {
        $clean = trim($path);
        if ($clean === '' || Str::startsWith($clean, ['http://', 'https://'])) {
            return;
        }

        $normalized = ltrim(Str::after($clean, '/storage/'), '/');
        if ($normalized === '') {
            $normalized = ltrim($clean, '/');
        }

        if (Storage::disk('public')->exists($normalized)) {
            Storage::disk('public')->delete($normalized);
        }
    }

    /**
     * @return array<string, mixed>|null
     */
    private function normalizeSpecifications(mixed $specs): ?array
    {
        if ($specs === null || $specs === '') {
            return null;
        }

        if (is_string($specs)) {
            $decoded = json_decode($specs, true);

            return is_array($decoded) ? $decoded : null;
        }

        return is_array($specs) ? $specs : null;
    }

    private function normalizeStatus(mixed $status): string
    {
        $val = (string) $status;
        $allowed = [
            Product::STATUS_PUBLISHED,
            Product::STATUS_DRAFT,
            Product::STATUS_ARCHIVED,
        ];

        return in_array($val, $allowed, true) ? $val : Product::STATUS_DRAFT;
    }

    private function nullableString(mixed $value): ?string
    {
        if ($value === null) {
            return null;
        }

        $trimmed = trim((string) $value);

        return $trimmed === '' ? null : $trimmed;
    }
}