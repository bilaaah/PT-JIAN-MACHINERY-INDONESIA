<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Product;
use App\Models\ProductSlugAlias;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class ProductApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_health_endpoint_and_security_headers(): void
    {
        $this->getJson('/api/v1/health')
            ->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonPath('status', 'ok')
            ->assertHeader('X-Content-Type-Options', 'nosniff')
            ->assertHeader('X-Frame-Options', 'SAMEORIGIN');
    }

    public function test_public_products_filter_search_and_pagination(): void
    {
        $catSolid = Category::factory()->create(['name' => 'Pemotongan Kayu Solid', 'slug' => 'pemotongan-kayu-solid']);
        $catPanel = Category::factory()->create(['name' => 'Pemotongan Panel', 'slug' => 'pemotongan-panel']);

        Product::factory()->create([
            'category_id' => $catSolid->id,
            'model_code' => 'JA-1210',
            'name' => 'Solid Wood Cutting Machine',
            'slug' => '001-ja-1210',
            'is_featured' => true,
        ]);

        Product::factory()->count(14)->create([
            'category_id' => $catPanel->id,
            'status' => Product::STATUS_PUBLISHED,
        ]);

        // Draft product must NOT appear in public API
        Product::factory()->draft()->create([
            'category_id' => $catSolid->id,
            'model_code' => 'DRAFT-999',
            'slug' => 'draft-999',
        ]);

        // Pagination check
        $this->getJson('/api/v1/products?per_page=10&page=1')
            ->assertOk()
            ->assertJsonCount(10, 'data')
            ->assertJsonPath('meta.total', 15)
            ->assertJsonPath('meta.last_page', 2);

        // Search check
        $this->getJson('/api/v1/products?q=JA-1210')
            ->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.model', 'JA-1210');

        // Category filter check
        $this->getJson('/api/v1/products?category=pemotongan-kayu-solid')
            ->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.slug', '001-ja-1210');

        // Featured filter check
        $this->getJson('/api/v1/products?featured=true')
            ->assertOk()
            ->assertJsonCount(1, 'data');

        // Invalid per_page validation (> 50)
        $this->getJson('/api/v1/products?per_page=999')
            ->assertStatus(422)
            ->assertJsonPath('success', false)
            ->assertJsonStructure(['errors' => ['per_page']]);
    }

    public function test_public_product_show_resolves_alias_and_hides_draft(): void
    {
        $product = Product::factory()->create(['slug' => '069-ht7-t8', 'model_code' => 'HT7-T8']);
        ProductSlugAlias::query()->create(['product_id' => $product->id, 'alias' => 'ht7-t8']);
        Product::factory()->draft()->create(['slug' => 'hidden-draft']);

        $this->getJson('/api/v1/products/ht7-t8')
            ->assertOk()
            ->assertJsonPath('data.slug', '069-ht7-t8')
            ->assertJsonPath('data.model', 'HT7-T8');

        $this->getJson('/api/v1/products/hidden-draft')
            ->assertNotFound()
            ->assertJsonPath('success', false);
    }

    public function test_categories_endpoint_returns_active_with_published_count(): void
    {
        $cat = Category::factory()->create(['name' => 'Press & Rangkai']);
        Category::factory()->create(['name' => 'Nonaktif', 'is_active' => false]);
        Product::factory()->count(2)->create(['category_id' => $cat->id]);
        Product::factory()->draft()->create(['category_id' => $cat->id]);

        $this->getJson('/api/v1/categories')
            ->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.name', 'Press & Rangkai')
            ->assertJsonPath('data.0.products_count', 2);
    }

    public function test_api_auth_login_me_logout_with_sanctum_token(): void
    {
        $admin = User::factory()->admin()->create([
            'email' => 'admin@jianmachinery.co.id',
            'password' => 'Secret123!',
        ]);
        $viewer = User::factory()->create([
            'email' => 'viewer@jianmachinery.co.id',
            'password' => 'Secret123!',
            'role' => User::ROLE_VIEWER,
        ]);

        // Viewer rejected
        $this->postJson('/api/v1/auth/login', [
            'email' => $viewer->email,
            'password' => 'Secret123!',
        ])->assertForbidden();

        // Wrong password rejected
        $this->postJson('/api/v1/auth/login', [
            'email' => $admin->email,
            'password' => 'wrong-pass',
        ])->assertStatus(422);

        // Admin receives Bearer token
        $login = $this->postJson('/api/v1/auth/login', [
            'email' => $admin->email,
            'password' => 'Secret123!',
            'device_name' => 'phpunit',
        ])->assertOk()
            ->assertJsonStructure(['data' => ['token', 'token_type', 'expires_at', 'user']]);

        $token = $login->json('data.token');

        $this->withToken($token)
            ->getJson('/api/v1/auth/me')
            ->assertOk()
            ->assertJsonPath('data.email', $admin->email)
            ->assertJsonPath('data.role', 'admin');

        $this->withToken($token)
            ->postJson('/api/v1/auth/logout')
            ->assertOk()
            ->assertJsonPath('success', true);

        $this->assertDatabaseCount('personal_access_tokens', 0);
    }

    public function test_protected_admin_api_requires_admin_auth_and_supports_crud(): void
    {
        Storage::fake('public');

        // Unauthenticated -> 401
        $this->getJson('/api/v1/admin/products')->assertUnauthorized();
        $this->postJson('/api/v1/admin/products', [])->assertUnauthorized();

        // Non-admin token -> 403
        $viewer = User::factory()->create(['role' => User::ROLE_VIEWER]);
        Sanctum::actingAs($viewer, ['*']);
        $this->getJson('/api/v1/admin/products')->assertForbidden();
        $this->postJson('/api/v1/admin/products', [])->assertForbidden();

        // Admin token -> full CRUD
        $admin = User::factory()->admin()->create();
        Sanctum::actingAs($admin, ['products:manage']);

        $create = $this->postJson('/api/v1/admin/products', [
            'model' => 'JN-API-01',
            'slug' => 'jn-api-01',
            'name' => 'API Test Router',
            'category' => 'Pemotongan Panel',
            'desc' => 'Created via REST API',
            'specs' => ['Power' => '9 kW'],
            'image' => UploadedFile::fake()->image('router.png', 400, 300),
            'status' => 'draft',
        ])->assertCreated()
            ->assertJsonPath('success', true)
            ->assertJsonPath('data.slug', 'jn-api-01')
            ->assertJsonPath('data.status', 'draft');

        $this->assertNotEmpty($create->json('data.image'));

        // Admin list includes draft
        $this->getJson('/api/v1/admin/products?status=draft')
            ->assertOk()
            ->assertJsonCount(1, 'data');

        // Update
        $this->putJson('/api/v1/admin/products/jn-api-01', [
            'model' => 'JN-API-01',
            'slug' => 'jn-api-01',
            'name' => 'API Test Router Updated',
            'category' => 'Pemotongan Panel',
            'status' => 'published',
        ])->assertOk()
            ->assertJsonPath('data.name', 'API Test Router Updated')
            ->assertJsonPath('data.status', 'published');

        // Delete
        $this->deleteJson('/api/v1/admin/products/jn-api-01')
            ->assertOk()
            ->assertJsonPath('success', true);

        $this->assertDatabaseMissing('products', ['slug' => 'jn-api-01']);

        // Unknown endpoint returns JSON 404
        $this->getJson('/api/v1/endpoint-tidak-ada')
            ->assertNotFound()
            ->assertJsonPath('success', false);
    }

    public function test_sanctum_token_without_products_manage_ability_is_forbidden(): void
    {
        $admin = User::factory()->admin()->create();
        $token = $admin->createToken('readonly', ['products:read'])->plainTextToken;

        $this->withToken($token)
            ->getJson('/api/v1/admin/products')
            ->assertForbidden()
            ->assertJsonPath('success', false);
    }

    public function test_admin_category_api_crud_and_conflict_guard(): void
    {
        $admin = User::factory()->admin()->create();
        Sanctum::actingAs($admin, ['products:manage']);

        $created = $this->postJson('/api/v1/admin/categories', [
            'name' => 'Mesin CNC 5 Sumbu',
            'description' => 'Kategori pengujian admin',
        ])->assertCreated()
            ->assertJsonPath('data.slug', 'mesin-cnc-5-sumbu');

        $categoryId = $created->json('data.id');

        $this->putJson('/api/v1/admin/categories/mesin-cnc-5-sumbu', [
            'name' => 'Mesin CNC 5 Axis',
        ])->assertOk()
            ->assertJsonPath('data.name', 'Mesin CNC 5 Axis');

        // Attach a product so deletion must return 409 Conflict
        Product::factory()->create(['category_id' => $categoryId]);

        $this->deleteJson('/api/v1/admin/categories/mesin-cnc-5-sumbu')
            ->assertStatus(409)
            ->assertJsonPath('success', false);

        Product::query()->where('category_id', $categoryId)->delete();

        $this->deleteJson('/api/v1/admin/categories/mesin-cnc-5-sumbu')
            ->assertOk()
            ->assertJsonPath('success', true);
    }
}
