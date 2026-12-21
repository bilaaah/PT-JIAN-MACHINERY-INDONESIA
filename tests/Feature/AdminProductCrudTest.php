<?php

namespace Tests\Feature;

use App\Models\Product;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class AdminProductCrudTest extends TestCase
{
    use RefreshDatabase;

    public function test_guest_and_viewer_cannot_mutate_products(): void
    {
        $product = Product::factory()->create();

        $this->post('/admin/produk', [])->assertRedirect('/admin/login');
        $this->put("/admin/produk/{$product->slug}", [])->assertRedirect('/admin/login');
        $this->delete("/admin/produk/{$product->slug}")->assertRedirect('/admin/login');

        $viewer = User::factory()->create(['role' => User::ROLE_VIEWER]);

        $this->actingAs($viewer)->post('/admin/produk', [])->assertForbidden();
        $this->actingAs($viewer)->put("/admin/produk/{$product->slug}", [])->assertForbidden();
        $this->actingAs($viewer)->delete("/admin/produk/{$product->slug}")->assertForbidden();
    }

    public function test_admin_can_create_update_and_delete_product_with_image(): void
    {
        Storage::fake('public');
        $admin = User::factory()->admin()->create();

        $this->actingAs($admin)
            ->get('/admin/produk')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Admin/Products/Index')
                ->where('backend', true)
            );

        $file = UploadedFile::fake()->image('mesin-cnc.jpg', 800, 600);

        $this->actingAs($admin)
            ->post('/admin/produk', [
                'model' => 'HT9-PRO',
                'slug' => 'ht9-pro',
                'name' => 'CNC Nesting Pro',
                'category' => 'Pemotongan Panel',
                'desc' => 'Mesin CNC nesting presisi tinggi.',
                'specs' => json_encode(['Power' => '15 kW', 'Weight' => '2400 kg']),
                'image' => $file,
            ])
            ->assertRedirect('/admin/produk')
            ->assertSessionHas('success');

        $product = Product::query()->where('slug', 'ht9-pro')->firstOrFail();
        $this->assertSame('HT9-PRO', $product->model_code);
        $this->assertSame(['Power' => '15 kW', 'Weight' => '2400 kg'], $product->specifications);
        $this->assertStringStartsWith('/storage/products/', $product->primary_image_path);

        $oldRelative = ltrim(str_replace('/storage/', '', $product->primary_image_path), '/');
        Storage::disk('public')->assertExists($oldRelative);

        // Update via POST + _method=put (matching Inertia Form.jsx multipart submission)
        $newFile = UploadedFile::fake()->image('mesin-cnc-v2.webp', 800, 600);
        $this->actingAs($admin)
            ->post('/admin/produk/ht9-pro', [
                '_method' => 'put',
                'model' => 'HT9-PRO-V2',
                'slug' => 'ht9-pro',
                'name' => 'CNC Nesting Pro V2',
                'category' => 'Pemotongan Panel',
                'desc' => 'Versi terbaru.',
                'specs' => json_encode(['Power' => '18 kW']),
                'image' => $newFile,
            ])
            ->assertRedirect('/admin/produk')
            ->assertSessionHas('success');

        $product->refresh();
        $this->assertSame('HT9-PRO-V2', $product->model_code);
        Storage::disk('public')->assertMissing($oldRelative);

        $newRelative = ltrim(str_replace('/storage/', '', $product->primary_image_path), '/');
        Storage::disk('public')->assertExists($newRelative);

        // Delete removes DB record and uploaded file
        $this->actingAs($admin)
            ->delete('/admin/produk/ht9-pro')
            ->assertRedirect('/admin/produk')
            ->assertSessionHas('success');

        $this->assertDatabaseMissing('products', ['slug' => 'ht9-pro']);
        Storage::disk('public')->assertMissing($newRelative);
    }

    public function test_admin_product_validation_rejects_invalid_payload(): void
    {
        $admin = User::factory()->admin()->create();
        Product::factory()->create(['slug' => 'duplikat-slug']);

        $this->actingAs($admin)
            ->post('/admin/produk', [
                'model' => '',
                'slug' => 'duplikat-slug',
                'name' => '',
                'category' => '',
                'specs' => 'bukan-json-valid',
                'image' => '../../etc/passwd',
            ])
            ->assertSessionHasErrors(['model', 'slug', 'name', 'category', 'specs', 'image']);
    }
}
