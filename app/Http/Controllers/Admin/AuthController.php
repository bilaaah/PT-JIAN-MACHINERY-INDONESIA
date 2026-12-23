<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use App\Models\User;
use App\Services\TurnstileService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class AuthController extends Controller
{
    public function create(Request $request, TurnstileService $turnstile): Response|RedirectResponse
    {
        if ($request->user()?->isAdmin()) {
            return redirect()->route('admin.products.index');
        }

        return Inertia::render('Admin/Login', [
            'turnstile' => [
                'enabled' => $turnstile->isEnabled(),
                'siteKey' => $turnstile->isEnabled() ? $turnstile->siteKey() : null,
            ],
        ]);
    }

    public function store(LoginRequest $request, TurnstileService $turnstile): RedirectResponse
    {
        $request->ensureIsNotRateLimited();

        if ($turnstile->isEnabled()) {
            $rawToken = $request->input('cf_turnstile_response') ?? $request->input('cf-turnstile-response');
            $token = is_string($rawToken) ? trim($rawToken) : '';

            if ($token === '') {
                throw ValidationException::withMessages([
                    'cf_turnstile_response' => 'Silakan selesaikan verifikasi keamanan Cloudflare terlebih dahulu.',
                ]);
            }

            if (! $turnstile->verify($token, $request->ip())) {
                throw ValidationException::withMessages([
                    'cf_turnstile_response' => 'Verifikasi keamanan Cloudflare gagal atau kedaluwarsa. Silakan coba lagi.',
                ]);
            }
        }

        $credentials = [
            'email' => strtolower((string) $request->input('email')),
            'password' => (string) $request->input('password'),
        ];

        $remember = $request->boolean('remember');

        if (! Auth::attempt($credentials, $remember)) {
            $request->hitRateLimiter();

            throw ValidationException::withMessages([
                'email' => 'Email atau kata sandi salah.',
            ]);
        }

        /** @var User|null $user */
        $user = Auth::user();

        if (! $user || ! $user->isAdmin()) {
            Auth::logout();
            $request->session()->invalidate();
            $request->session()->regenerateToken();
            $request->hitRateLimiter();

            throw ValidationException::withMessages([
                'email' => 'Akun ini tidak memiliki hak akses admin atau sedang dinonaktifkan.',
            ]);
        }

        $request->clearRateLimiter();
        $request->session()->regenerate();

        return redirect()->intended(route('admin.products.index'));
    }

    public function destroy(Request $request): RedirectResponse
    {
        Auth::guard('web')->logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('admin.login')->with('success', 'Anda telah keluar dari panel admin.');
    }
}
