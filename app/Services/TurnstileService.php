<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Throwable;

class TurnstileService
{
    public function isEnabled(): bool
    {
        return (bool) config('services.turnstile.enabled', false);
    }

    public function siteKey(): ?string
    {
        $siteKey = trim((string) config('services.turnstile.site_key', ''));

        return $siteKey !== '' ? $siteKey : null;
    }

    public function verify(?string $token, ?string $ip = null): bool
    {
        if (! $this->isEnabled()) {
            return true;
        }

        $token = trim((string) $token);
        if ($token === '') {
            return false;
        }

        $secretKey = trim((string) config('services.turnstile.secret_key', ''));
        if ($secretKey === '') {
            Log::warning('Cloudflare Turnstile aktif tetapi TURNSTILE_SECRET_KEY belum dikonfigurasi.');

            return false;
        }

        $verifyUrl = (string) config(
            'services.turnstile.verify_url',
            'https://challenges.cloudflare.com/turnstile/v0/siteverify'
        );

        try {
            $payload = [
                'secret' => $secretKey,
                'response' => $token,
            ];

            if ($ip) {
                $payload['remoteip'] = $ip;
            }

            $response = Http::asForm()
                ->timeout(5)
                ->post($verifyUrl, $payload);

            if (! $response->successful()) {
                Log::warning('Cloudflare Turnstile siteverify mengembalikan HTTP error.', [
                    'status' => $response->status(),
                ]);

                return false;
            }

            return (bool) $response->json('success', false);
        } catch (Throwable $e) {
            Log::warning('Gagal menghubungi layanan verifikasi Cloudflare Turnstile.', [
                'exception' => $e->getMessage(),
            ]);

            return false;
        }
    }
}
