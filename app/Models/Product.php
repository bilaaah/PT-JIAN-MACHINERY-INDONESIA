<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Product extends Model
{
    use HasFactory;

    public const STATUS_PUBLISHED = 'published';
    public const STATUS_DRAFT = 'draft';
    public const STATUS_ARCHIVED = 'archived';

    protected $fillable = [
        'category_id',
        'slug',
        'model_code',
        'name',
        'brand',
        'business_scale',
        'short_description',
        'description',
        'specifications',
        'i18n',
        'primary_image_path',
        'is_featured',
        'status',
        'sort_order',
    ];

    protected function casts(): array
    {
        return [
            'specifications' => 'array',
            'i18n' => 'array',
            'is_featured' => 'boolean',
            'sort_order' => 'integer',
        ];
    }

    public function getRouteKeyName(): string
    {
        return 'slug';
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    public function images(): HasMany
    {
        return $this->hasMany(ProductImage::class)->orderByDesc('is_primary')->orderBy('sort_order')->orderBy('id');
    }

    public function aliases(): HasMany
    {
        return $this->hasMany(ProductSlugAlias::class);
    }

    public function scopePublished(Builder $query): Builder
    {
        return $query->where('status', self::STATUS_PUBLISHED);
    }

    public function scopeFeatured(Builder $query): Builder
    {
        return $query->where('is_featured', true);
    }

    /**
     * Filter produk secara aman (parameter binding, whitelist kolom sort).
     *
     * @param  array<string, mixed>  $filters
     */
    public function scopeFilter(Builder $query, array $filters): Builder
    {
        $search = trim((string) ($filters['q'] ?? $filters['search'] ?? ''));
        if ($search !== '') {
            $like = '%'.addcslashes(mb_strtolower($search), '%_\\').'%';
            $query->where(function (Builder $q) use ($like): void {
                $q->whereRaw('LOWER(model_code) LIKE ?', [$like])
                    ->orWhereRaw('LOWER(name) LIKE ?', [$like])
                    ->orWhereRaw('LOWER(slug) LIKE ?', [$like])
                    ->orWhereRaw('LOWER(COALESCE(brand, \'\')) LIKE ?', [$like])
                    ->orWhereHas('category', function (Builder $cat) use ($like): void {
                        $cat->whereRaw('LOWER(name) LIKE ?', [$like]);
                    });
            });
        }

        $category = trim((string) ($filters['category'] ?? ''));
        if ($category !== '' && mb_strtolower($category) !== 'semua' && mb_strtolower($category) !== 'all') {
            $query->whereHas('category', function (Builder $cat) use ($category): void {
                $cat->where('slug', $category)
                    ->orWhere('name', $category);
            });
        }

        if (isset($filters['featured']) && $filters['featured'] !== '' && $filters['featured'] !== null) {
            $featured = filter_var($filters['featured'], FILTER_VALIDATE_BOOLEAN, FILTER_NULL_ON_FAILURE);
            if ($featured !== null) {
                $query->where('is_featured', $featured);
            }
        }

        if (! empty($filters['brand'])) {
            $query->where('brand', trim((string) $filters['brand']));
        }

        if (! empty($filters['business_scale'])) {
            $query->where('business_scale', trim((string) $filters['business_scale']));
        }

        if (! empty($filters['status']) && in_array($filters['status'], [self::STATUS_PUBLISHED, self::STATUS_DRAFT, self::STATUS_ARCHIVED], true)) {
            $query->where('status', $filters['status']);
        }

        $sortMap = [
            'sort_order' => ['sort_order', 'asc'],
            'newest' => ['created_at', 'desc'],
            'oldest' => ['created_at', 'asc'],
            'model_asc' => ['model_code', 'asc'],
            'model_desc' => ['model_code', 'desc'],
            'name_asc' => ['name', 'asc'],
            'name_desc' => ['name', 'desc'],
            'featured' => ['is_featured', 'desc'],
        ];

        $sortKey = (string) ($filters['sort'] ?? 'sort_order');
        [$column, $direction] = $sortMap[$sortKey] ?? $sortMap['sort_order'];

        return $query->orderBy($column, $direction)->orderBy('id', 'asc');
    }

    /**
     * Resolusi produk berdasarkan slug aktif atau alias lama.
     */
    public static function resolveBySlugOrAlias(string $slug, bool $onlyPublished = false): ?self
    {
        $query = static::with(['category', 'images']);
        if ($onlyPublished) {
            $query->published();
        }

        $product = (clone $query)->where('slug', $slug)->first();
        if ($product) {
            return $product;
        }

        $alias = ProductSlugAlias::query()->where('alias', $slug)->first();
        if (! $alias) {
            return null;
        }

        return (clone $query)->whereKey($alias->product_id)->first();
    }

    /**
     * Bentuk array produk sesuai kontrak Frontend (BACKEND_HANDOFF.md).
     *
     * @return array<string, mixed>
     */
    public function toFrontendArray(): array
    {
        $imageUrls = $this->relationLoaded('images') && $this->images->isNotEmpty()
            ? $this->images->map(fn (ProductImage $img): string => $img->url)->filter()->values()->all()
            : ($this->primary_image_path ? [$this->primary_image_path] : []);

        $primaryImage = ($this->relationLoaded('images')
            ? $this->images->firstWhere('is_primary', true)?->url
            : null)
            ?: $this->primary_image_path
            ?: ($imageUrls[0] ?? '');

        return [
            'id' => $this->id,
            'slug' => $this->slug,
            'model' => $this->model_code,
            'name' => $this->name,
            'category' => $this->category?->name ?? '',
            'category_slug' => $this->category?->slug ?? '',
            'brand' => $this->brand,
            'business_scale' => $this->business_scale,
            'short_description' => $this->short_description,
            'desc' => $this->description ?? '',
            'specs' => (object) ($this->specifications ?? []),
            'image' => $primaryImage,
            'images' => $imageUrls,
            'image_items' => $this->relationLoaded('images')
                ? $this->images->map(fn (ProductImage $img): array => [
                    'id' => $img->id,
                    'url' => $img->url,
                    'is_primary' => (bool) $img->is_primary,
                    'sort_order' => (int) $img->sort_order,
                ])->values()->all()
                : [],
            'is_featured' => (bool) $this->is_featured,
            'status' => $this->status,
            'sort_order' => (int) $this->sort_order,
            'i18n' => $this->i18n,
            'created_at' => $this->created_at?->toISOString(),
            'updated_at' => $this->updated_at?->toISOString(),
        ];
    }
}
