<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ProductSlugAlias extends Model
{
    use HasFactory;

    protected $table = 'product_slug_aliases';

    protected $fillable = [
        'product_id',
        'slug',
    ];

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }

    public function scopeForSlug(Builder $query, string $slug): Builder
    {
        return $query->where('slug', trim($slug));
    }
}