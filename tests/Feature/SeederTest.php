<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Product;
use App\Models\ProductSlugAlias;
use App\Models\User;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class SeederTest extends TestCase
{
    use RefreshDatabase;

    public function test_database_seeder_imports_full_catalog_idempotently(): void
    {
        $this->seed(DatabaseSeeder::class);
        $this->seed(DatabaseSeeder::class);

        $this->assertSame(1, User::query()->where('role', User::ROLE_ADMIN)->count());
        $this->assertSame(10, Category::query()->count());
        $this->assertSame(156, Product::query()->count());
        $this->assertSame(154, Product::query()->published()->count());
        $this->assertSame(2, Product::query()->where('status', Product::STATUS_DRAFT)->count());
        $this->assertSame(Product::STATUS_DRAFT, Product::query()->where('slug', '020-mj9430m-mj9320')->value('status'));
        $this->assertSame(Product::STATUS_DRAFT, Product::query()->where('slug', '041-by836')->value('status'));
        $this->assertSame(4, Product::query()->where('is_featured', true)->count());
        $this->assertSame(6, ProductSlugAlias::query()->count());
    }
}
