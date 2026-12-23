<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

class Product extends Model
{
    use HasFactory;

    public const STATUS_PUBLISHED = 'published';
    public const STATUS_DRAFT = 'draft';
    public const STATUS_ARCHIVED = 'archived';

    protected $fillable = [
        'category_id',
        'name',
        'model_code',
        'slug',
        'brand',
        'business_scale',
        'short_description',
        'description',
        'specifications',
        'is_featured',
        'status',
    ];

    protected function casts(): array
    {
        return [
            'specifications' => 'array',
            'is_featured' => 'boolean',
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
        return $this->hasMany(ProductImage::class)
            ->orderByDesc('is_primary')
            ->orderBy('sort_order')
            ->orderBy('id');
    }

    public function primaryImage(): HasOne
    {
        return $this->hasOne(ProductImage::class)
            ->orderByDesc('is_primary')
            ->orderBy('sort_order')
            ->orderBy('id');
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
     * @param  array<string, mixed>  $filters
     */
    public function scopeFilter(Builder $query, array $filters): Builder
    {
        $search = trim((string) ($filters['q'] ?? $filters['search'] ?? ''));
        if ($search !== '') {
            $like = '%' . addcslashes(mb_strtolower($search), '%_\\') . '%';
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

        $allowedStatuses = [self::STATUS_PUBLISHED, self::STATUS_DRAFT, self::STATUS_ARCHIVED];
        if (! empty($filters['status']) && in_array($filters['status'], $allowedStatuses, true)) {
            $query->where('status', $filters['status']);
        }

        $sortMap = [
            'newest' => ['created_at', 'desc'],
            'oldest' => ['created_at', 'asc'],
            'model_asc' => ['model_code', 'asc'],
            'model_desc' => ['model_code', 'desc'],
            'name_asc' => ['name', 'asc'],
            'name_desc' => ['name', 'desc'],
            'featured' => ['is_featured', 'desc'],
        ];

        $sortKey = (string) ($filters['sort'] ?? 'newest');
        [$column, $direction] = $sortMap[$sortKey] ?? $sortMap['newest'];

        return $query->orderBy($column, $direction)->orderBy('id', 'asc');
    }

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

        $alias = ProductSlugAlias::query()->where('slug', $slug)->first();
        if (! $alias) {
            return null;
        }

        return (clone $query)->whereKey($alias->product_id)->first();
    }

    /**
     * @return array<string, mixed>
     */
    public function toFrontendArray(): array
    {
        $imagesCollection = $this->relationLoaded('images') ? $this->images : collect();
        $imageUrls = $imagesCollection->pluck('file_path')->filter()->values()->all();
        $primaryImage = $imagesCollection->firstWhere('is_primary', true)?->file_path
            ?? ($imageUrls[0] ?? '');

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
            'is_featured' => (bool) $this->is_featured,
            'status' => $this->status,
            'created_at' => $this->created_at?->toISOString(),
            'updated_at' => $this->updated_at?->toISOString(),
        ];
    }
}