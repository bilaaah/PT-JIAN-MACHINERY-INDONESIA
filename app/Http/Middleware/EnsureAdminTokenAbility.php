<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Laravel\Sanctum\TransientToken;
use Symfony\Component\HttpFoundation\Response;

/**
 * Memastikan Bearer Personal Access Token memiliki ability yang diwajibkan
 * untuk endpoint API Admin (session web SPA/TransientToken tetap diizinkan).
 */
class EnsureAdminTokenAbility
{
    public function handle(Request $request, Closure $next, string $ability = 'products:manage'): Response
    {
        $user = $request->user();
        $token = $user?->currentAccessToken();

        if ($token && ! ($token instanceof TransientToken) && ! $user->tokenCan($ability)) {
            return response()->json([
                'success' => false,
                'message' => 'Token API tidak memiliki izin untuk tindakan ini.',
            ], 403);
        }

        return $next($request);
    }
}
