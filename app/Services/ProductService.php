<?php

namespace App\Services;

use App\Models\Category;
use App\Models\Product;
use App\Models\ProductImage;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class ProductService
{
    /**
     * @param  array<string, mixed>  $data
     */
    public function create(array $data, UploadedFile|string|null $image = null, ?array $specs = null, ?array $i18n = null): Product
    {
        return DB::transaction(function () use ($data, $image, $specs, $i18n): Product {
            $category = $this->resolveCategory((string) $data['category']);
            $imagePath = $this->resolveImagePath($image);

            $product = Product::query()->create([
                'category_id' => $category->id,
                'slug' => (string) $data['slug'],
                'model_code' => (string) $data['model'],
                'name' => (string) $data['name'],
                'brand' => $this->nullableString($data['brand'] ?? null),
                'business_scale' => $this->nullableString($data['business_scale'] ?? null),
                'short_description' => $this->nullableString($data['short_description'] ?? null),
                'description' => $this->nullableString($data['desc'] ?? null),
                'specifications' => $specs ?? [],
                'i18n' => $i18n,
                'primary_image_path' => $imagePath,
                'is_featured' => (bool) ($data['is_featured'] ?? false),
                'status' => (string) ($data['status'] ?? Product::STATUS_PUBLISHED),
                'sort_order' => (int) ($data['sort_order'] ?? ((Product::query()->max('sort_order') ?? 0) + 1)),
            ]);

            if ($imagePath) {
                $this->syncPrimaryImage($product, $imagePath);
            }

            return $product->load(['category', 'images']);
        });
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function update(Product $product, array $data, UploadedFile|string|null $image = null, ?array $specs = null, ?array $i18n = null): Product
    {
        return DB::transaction(function () use ($product, $data, $image, $specs, $i18n): Product {
            $category = $this->resolveCategory((string) $data['category']);
            $oldImagePath = $product->primary_image_path;
            $newImagePath = $image !== null && $image !== ''
                ? $this->resolveImagePath($image)
                : $oldImagePath;

            $product->update([
                'category_id' => $category->id,
                'slug' => (string) $data['slug'],
                'model_code' => (string) $data['model'],
                'name' => (string) $data['name'],
                'brand' => array_key_exists('brand', $data) ? $this->nullableString($data['brand']) : $product->brand,
                'business_scale' => array_key_exists('business_scale', $data) ? $this->nullableString($data['business_scale']) : $product->business_scale,
                'short_description' => array_key_exists('short_description', $data) ? $this->nullableString($data['short_description']) : $product->short_description,
                'description' => array_key_exists('desc', $data) ? $this->nullableString($data['desc']) : $product->description,
                'specifications' => $specs !== null ? $specs : $product->specifications,
                'i18n' => array_key_exists('i18n', $data) ? $i18n : $product->i18n,
                'primary_image_path' => $newImagePath,
                'is_featured' => array_key_exists('is_featured', $data) ? (bool) $data['is_featured'] : $product->is_featured,
                'status' => array_key_exists('status', $data) && $data['status'] ? (string) $data['status'] : $product->status,
                'sort_order' => array_key_exists('sort_order', $data) && $data['sort_order'] !== null ? (int) $data['sort_order'] : $product->sort_order,
            ]);

            if ($newImagePath && $newImagePath !== $oldImagePath) {
                $this->syncPrimaryImage($product, $newImagePath);
                $this->deleteManagedFile($oldImagePath);
            }

            return $product->fresh(['category', 'images']);
        });
    }

    public function delete(Product $product): void
    {
        $paths = $product->images()->pluck('file_path')->all();
        if ($product->primary_image_path) {
            $paths[] = $product->primary_image_path;
        }

        DB::transaction(function () use ($product): void {
            $product->delete();
        });

        foreach (array_unique($paths) as $path) {
            $this->deleteManagedFile($path);
        }
    }

    private function resolveCategory(string $categoryInput): Category
    {
        $name = trim($categoryInput);
        $slug = Str::slug($name);

        $existing = Category::query()
            ->where('slug', $slug)
            ->orWhereRaw('LOWER(name) = ?', [mb_strtolower($name)])
            ->first();

        if ($existing) {
            return $existing;
        }

        return Category::query()->create([
            'name' => $name,
            'slug' => $slug,
            'sort_order' => (Category::query()->max('sort_order') ?? 0) + 1,
            'is_active' => true,
        ]);
    }

    private function resolveImagePath(UploadedFile|string|null $image): ?string
    {
        if ($image instanceof UploadedFile) {
            $ext = strtolower($image->getClientOriginalExtension());
            if (! in_array($ext, ['jpg', 'jpeg', 'png', 'webp'], true)) {
                $ext = 'jpg';
            }
            $filename = Str::uuid()->toString().'.'.$ext;
            $stored = $image->storeAs('products', $filename, 'public');

            return '/storage/'.$stored;
        }

        if (is_string($image) && trim($image) !== '') {
            return trim($image);
        }

        return null;
    }

    private function syncPrimaryImage(Product $product, string $path): void
    {
        $product->images()->where('is_primary', true)->update(['is_primary' => false]);

        ProductImage::query()->updateOrCreate(
            [
                'product_id' => $product->id,
                'file_path' => $path,
            ],
            [
                'alt_text' => trim($product->model_code.' '.$product->name),
                'is_primary' => true,
                'sort_order' => 0,
            ]
        );
    }

    /**
     * Hanya hapus file hasil upload di `/storage/products/` — tidak pernah menyentuh aset bawaan `/images/produk/`.
     */
    private function deleteManagedFile(?string $publicPath): void
    {
        if (! $publicPath || ! str_starts_with($publicPath, '/storage/products/')) {
            return;
        }

        $relative = Str::after($publicPath, '/storage/');
        if (str_contains($relative, '..')) {
            return;
        }

        Storage::disk('public')->delete($relative);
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
