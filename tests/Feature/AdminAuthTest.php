<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\Client\Request as HttpClientRequest;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\RateLimiter;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class AdminAuthTest extends TestCase
{
    use RefreshDatabase;

    public function test_guest_is_redirected_to_admin_login(): void
    {
        $this->get('/admin')->assertRedirect('/admin/login');
        $this->get('/admin/produk')->assertRedirect('/admin/login');
        $this->get('/admin/produk/tambah')->assertRedirect('/admin/login');
    }

    public function test_login_page_renders_inertia_component(): void
    {
        $this->get('/admin/login')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Admin/Login')
                ->where('backend', true)
            );
    }

    public function test_admin_can_login_and_logout(): void
    {
        $admin = User::factory()->admin()->create([
            'email' => 'admin@jianmachinery.co.id',
            'password' => 'Secret123!',
        ]);

        $this->post('/admin/login', [
            'email' => 'admin@jianmachinery.co.id',
            'password' => 'Secret123!',
        ])->assertRedirect('/admin/produk');

        $this->assertAuthenticatedAs($admin);

        $this->post('/admin/logout')
            ->assertRedirect('/admin/login')
            ->assertSessionHas('success');

        $this->assertGuest();
    }

    public function test_invalid_credentials_return_validation_error(): void
    {
        User::factory()->admin()->create([
            'email' => 'admin@jianmachinery.co.id',
            'password' => 'Secret123!',
        ]);

        $this->from('/admin/login')
            ->post('/admin/login', [
                'email' => 'admin@jianmachinery.co.id',
                'password' => 'wrong-password',
            ])
            ->assertRedirect('/admin/login')
            ->assertSessionHasErrors('email');

        $this->assertGuest();
    }

    public function test_non_admin_and_inactive_user_cannot_login_or_access_admin(): void
    {
        $viewer = User::factory()->create([
            'email' => 'viewer@jianmachinery.co.id',
            'password' => 'Secret123!',
            'role' => User::ROLE_VIEWER,
        ]);

        $this->post('/admin/login', [
            'email' => $viewer->email,
            'password' => 'Secret123!',
        ])->assertSessionHasErrors('email');
        $this->assertGuest();

        $inactiveAdmin = User::factory()->admin()->inactive()->create([
            'email' => 'inactive@jianmachinery.co.id',
            'password' => 'Secret123!',
        ]);

        $this->post('/admin/login', [
            'email' => $inactiveAdmin->email,
            'password' => 'Secret123!',
        ])->assertSessionHasErrors('email');
        $this->assertGuest();

        // Authenticated non-admin hits protected admin route -> 403
        $this->actingAs($viewer)
            ->get('/admin/produk')
            ->assertForbidden()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Error')
                ->where('status', 403)
            );
    }

    public function test_login_is_rate_limited_after_five_failed_attempts(): void
    {
        $email = 'bruteforce@jianmachinery.co.id';
        User::factory()->admin()->create([
            'email' => $email,
            'password' => 'Secret123!',
        ]);

        RateLimiter::clear(strtolower($email).'|127.0.0.1');

        for ($i = 0; $i < 5; $i++) {
            $this->post('/admin/login', [
                'email' => $email,
                'password' => 'wrong-pass',
            ])->assertSessionHasErrors('email');
        }

        $response = $this->from('/admin/login')
            ->post('/admin/login', [
                'email' => $email,
                'password' => 'wrong-pass',
            ])
            ->assertRedirect('/admin/login')
            ->assertSessionHasErrors('email');

        $this->assertStringContainsString(
            'Terlalu banyak percobaan login',
            session('errors')->first('email')
        );

        // API endpoint returns JSON 429 on throttle
        $this->postJson('/api/v1/auth/login', [
            'email' => $email,
            'password' => 'wrong-pass',
        ])->assertStatus(429)
            ->assertJsonPath('success', false);
    }

    public function test_login_page_shares_turnstile_config_when_enabled(): void
    {
        config([
            'services.turnstile.enabled' => true,
            'services.turnstile.site_key' => '1x00000000000000000000AA',
        ]);

        $this->get('/admin/login')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Admin/Login')
                ->where('turnstile.enabled', true)
                ->where('turnstile.siteKey', '1x00000000000000000000AA')
            );
    }

    public function test_login_requires_valid_turnstile_token_when_enabled(): void
    {
        config([
            'services.turnstile.enabled' => true,
            'services.turnstile.site_key' => '1x00000000000000000000AA',
            'services.turnstile.secret_key' => '1x0000000000000000000000000000000AA',
            'services.turnstile.verify_url' => 'https://challenges.cloudflare.com/turnstile/v0/siteverify',
        ]);

        User::factory()->admin()->create([
            'email' => 'admin@jianmachinery.co.id',
            'password' => 'Secret123!',
        ]);

        // Missing token
        $this->from('/admin/login')
            ->post('/admin/login', [
                'email' => 'admin@jianmachinery.co.id',
                'password' => 'Secret123!',
            ])
            ->assertRedirect('/admin/login')
            ->assertSessionHasErrors('cf_turnstile_response');
        $this->assertGuest();

        // Rejected token
        Http::fake([
            'challenges.cloudflare.com/*' => Http::response(['success' => false], 200),
        ]);

        $this->from('/admin/login')
            ->post('/admin/login', [
                'email' => 'admin@jianmachinery.co.id',
                'password' => 'Secret123!',
                'cf_turnstile_response' => 'invalid-token',
            ])
            ->assertRedirect('/admin/login')
            ->assertSessionHasErrors('cf_turnstile_response');
        $this->assertGuest();
    }

    public function test_admin_can_login_with_valid_turnstile_token(): void
    {
        config([
            'services.turnstile.enabled' => true,
            'services.turnstile.site_key' => '1x00000000000000000000AA',
            'services.turnstile.secret_key' => '1x0000000000000000000000000000000AA',
            'services.turnstile.verify_url' => 'https://challenges.cloudflare.com/turnstile/v0/siteverify',
        ]);

        Http::fake([
            'challenges.cloudflare.com/*' => Http::response(['success' => true], 200),
        ]);

        $admin = User::factory()->admin()->create([
            'email' => 'admin@jianmachinery.co.id',
            'password' => 'Secret123!',
        ]);

        $this->post('/admin/login', [
            'email' => 'admin@jianmachinery.co.id',
            'password' => 'Secret123!',
            'cf_turnstile_response' => 'valid-turnstile-token',
        ])->assertRedirect('/admin/produk');

        $this->assertAuthenticatedAs($admin);

        Http::assertSent(fn (HttpClientRequest $request) => $request->url() === 'https://challenges.cloudflare.com/turnstile/v0/siteverify'
            && $request['secret'] === '1x0000000000000000000000000000000AA'
            && $request['response'] === 'valid-turnstile-token'
        );
    }

    public function test_login_fails_closed_when_turnstile_secret_missing_or_service_unreachable(): void
    {
        config([
            'services.turnstile.enabled' => true,
            'services.turnstile.site_key' => '1x00000000000000000000AA',
            'services.turnstile.secret_key' => '',
            'services.turnstile.verify_url' => 'https://challenges.cloudflare.com/turnstile/v0/siteverify',
        ]);

        User::factory()->admin()->create([
            'email' => 'admin@jianmachinery.co.id',
            'password' => 'Secret123!',
        ]);

        $this->from('/admin/login')
            ->post('/admin/login', [
                'email' => 'admin@jianmachinery.co.id',
                'password' => 'Secret123!',
                'cf-turnstile-response' => 'any-token',
            ])
            ->assertRedirect('/admin/login')
            ->assertSessionHasErrors('cf_turnstile_response');
        $this->assertGuest();

        config(['services.turnstile.secret_key' => '1x0000000000000000000000000000000AA']);
        Http::fake([
            'challenges.cloudflare.com/*' => Http::response([], 500),
        ]);

        $this->from('/admin/login')
            ->post('/admin/login', [
                'email' => 'admin@jianmachinery.co.id',
                'password' => 'Secret123!',
                'cf_turnstile_response' => 'any-token',
            ])
            ->assertRedirect('/admin/login')
            ->assertSessionHasErrors('cf_turnstile_response');
        $this->assertGuest();
    }
}
