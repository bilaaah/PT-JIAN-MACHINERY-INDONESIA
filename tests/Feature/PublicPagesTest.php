<?php

namespace Tests\Feature;

use App\Models\Product;
use App\Models\ProductSlugAlias;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class PublicPagesTest extends TestCase
{
    use RefreshDatabase;

    public function test_static_company_profile_pages_render(): void
    {
        $this->get('/')->assertOk()->assertInertia(fn (Assert $p) => $p->component('Home'));
        $this->get('/layanan')->assertOk()->assertInertia(fn (Assert $p) => $p->component('Services'));
        $this->get('/tentang-kami')->assertOk()->assertInertia(fn (Assert $p) => $p->component('About'));
        $this->get('/galeri')->assertOk()->assertInertia(fn (Assert $p) => $p->component('Gallery'));
        $this->get('/kontak')->assertOk()->assertInertia(fn (Assert $p) => $p->component('Contact'));
    }

    public function test_catalog_and_detail_pages_load_from_database_with_alias(): void
    {
        $product = Product::factory()->featured()->create([
            'slug' => 'mh3248x120t',
            'model_code' => 'MH3248x120T',
        ]);
        ProductSlugAlias::query()->create([
            'product_id' => $product->id,
            'alias' => 'mh3248-120t',
        ]);

        $this->get('/produk')
            ->assertOk()
            ->assertInertia(fn (Assert $p) => $p
                ->component('Products/Index')
                ->where('backend', true)
                ->has('products', 1)
                ->has('meta')
                ->has('categories', 1)
            );

        $this->get('/produk/mh3248-120t')
            ->assertOk()
            ->assertInertia(fn (Assert $p) => $p
                ->component('Products/Show')
                ->where('product.slug', 'mh3248x120t')
            );
    }

    public function test_unknown_route_renders_inertia_404_error_page(): void
    {
        $this->get('/halaman-yang-tidak-pernah-ada')
            ->assertNotFound()
            ->assertInertia(fn (Assert $p) => $p
                ->component('Error')
                ->where('status', 404)
            );
    }
}
