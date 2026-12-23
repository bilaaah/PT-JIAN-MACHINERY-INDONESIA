<?php

use App\Http\Controllers\Api\V1\Admin\CategoryController as AdminCategoryApiController;
use App\Http\Controllers\Api\V1\Admin\ProductController as AdminProductApiController;
use App\Http\Controllers\Api\V1\AuthController;
use App\Http\Controllers\Api\V1\CategoryController;
use App\Http\Controllers\Api\V1\ProductController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function (): void {
    // Health check endpoint (tanpa data sensitif)
    Route::get('/health', fn () => response()->json([
        'success' => true,
        'status' => 'ok',
        'service' => 'PT JIAN MACHINERY INDONESIA API',
        'version' => 'v1',
        'timestamp' => now()->toISOString(),
    ]))->name('api.v1.health');

    // Public catalog endpoints (read-only, rate limited)
    Route::middleware('throttle:60,1')->group(function (): void {
        Route::get('/products', [ProductController::class, 'index'])->name('api.v1.products.index');
        Route::get('/products/{slug}', [ProductController::class, 'show'])->name('api.v1.products.show');
        Route::get('/categories', [CategoryController::class, 'index'])->name('api.v1.categories.index');
    });

    // Authentication endpoints
    Route::prefix('auth')->group(function (): void {
        Route::post('/login', [AuthController::class, 'login'])
            ->middleware('throttle:10,1')
            ->name('api.v1.auth.login');

        Route::middleware(['auth:sanctum', 'throttle:60,1'])->group(function (): void {
            Route::get('/me', [AuthController::class, 'me'])->name('api.v1.auth.me');
            Route::post('/logout', [AuthController::class, 'logout'])->name('api.v1.auth.logout');
        });
    });

    // Protected Admin CRUD API (wajib Bearer token/session Sanctum + role admin aktif + token ability)
    Route::prefix('admin')
        ->middleware(['auth:sanctum', 'admin', 'admin.ability:products:manage', 'throttle:60,1'])
        ->group(function (): void {
            Route::get('/categories', [AdminCategoryApiController::class, 'index'])->name('api.v1.admin.categories.index');
            Route::post('/categories', [AdminCategoryApiController::class, 'store'])->name('api.v1.admin.categories.store');
            Route::match(['put', 'patch'], '/categories/{category}', [AdminCategoryApiController::class, 'update'])->name('api.v1.admin.categories.update');
            Route::delete('/categories/{category}', [AdminCategoryApiController::class, 'destroy'])->name('api.v1.admin.categories.destroy');

            Route::get('/products', [AdminProductApiController::class, 'index'])->name('api.v1.admin.products.index');
            Route::get('/products/{slug}', [AdminProductApiController::class, 'show'])->name('api.v1.admin.products.show');
            Route::post('/products', [AdminProductApiController::class, 'store'])->name('api.v1.admin.products.store');
            Route::match(['put', 'patch'], '/products/{slug}', [AdminProductApiController::class, 'update'])->name('api.v1.admin.products.update');
            Route::post('/products/{slug}', [AdminProductApiController::class, 'update'])->name('api.v1.admin.products.update.post');
            Route::delete('/products/{slug}', [AdminProductApiController::class, 'destroy'])->name('api.v1.admin.products.destroy');
        });
});
