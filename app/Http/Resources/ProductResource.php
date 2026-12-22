<?php

namespace App\Http\Resources;

use App\Models\ProductImage;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Collection;

/**
 * @mixin \App\Models\Product
 */
class ProductResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        /** @var Collection<int, ProductImage> $images */
        $images = $this->whenLoaded('images', fn () => $this->images, fn () => collect());

        $imageUrls = $images instanceof Collection
            ? $images->map(fn (ProductImage $img): string => $img->url)
                ->filter(fn (string $url): bool => $url !== '')
                ->values()
                ->all()
            : [];

        $primaryImage = $images instanceof Collection
            ? ($images->firstWhere('is_primary', true)?->url ?? ($imageUrls[0] ?? ''))
            : '';

        return [
            'id' => $this->id,
            'slug' => $this->slug,
            'model' => $this->model_code,
            'name' => $this->name,
            'category' => $this->whenLoaded('category', fn () => $this->category?->name ?? ''),
            'category_slug' => $this->whenLoaded('category', fn () => $this->category?->slug ?? ''),
            'category_detail' => new CategoryResource($this->whenLoaded('category')),
            'brand' => $this->brand,
            'business_scale' => $this->business_scale,
            'short_description' => $this->short_description,
            'description' => $this->description ?? '',
            'specifications' => (object) ($this->specifications ?? []),
            'image' => $primaryImage,
            'images' => $imageUrls,
            'image_items' => $this->whenLoaded('images', function () use ($images): array {
                if (! $images instanceof Collection) {
                    return [];
                }

                return $images->map(fn (ProductImage $img): array => [
                    'id' => $img->id,
                    'file_path' => $img->file_path,
                    'url' => $img->url,
                    'alt_text' => $img->alt_text ?? $this->name,
                    'is_primary' => (bool) $img->is_primary,
                    'sort_order' => (int) $img->sort_order,
                ])->values()->all();
            }),
            'aliases' => $this->whenLoaded('aliases', fn () => $this->aliases->pluck('slug')->values()->all()),
            'is_featured' => (bool) $this->is_featured,
            'status' => $this->status,
            'created_at' => $this->created_at?->toISOString(),
            'updated_at' => $this->updated_at?->toISOString(),
        ];
    }
}