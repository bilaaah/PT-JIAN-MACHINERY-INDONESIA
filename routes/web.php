<?php

use App\Http\Controllers\Admin\AuthController as AdminAuthController;
use App\Http\Controllers\Admin\ProductController as AdminProductController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\ProductController;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Storage;

// Public Company Profile (konten statis, kecuali featuredProducts di Home dari DB)
Route::get('/', [HomeController::class, 'index'])->name('home');
Route::inertia('/layanan', 'Services')->name('services');
Route::inertia('/tentang-kami', 'About')->name('about');
Route::inertia('/galeri', 'Gallery')->name('gallery');
Route::inertia('/kontak', 'Contact')->name('contact');

// Public Product Catalog
Route::get('/produk', [ProductController::class, 'index'])->name('products.index');
Route::get('/produk/{slug}', [ProductController::class, 'show'])->name('products.show');

// Alias kompatibilitas URL login default Laravel
Route::redirect('/login', '/admin/login')->name('login');

// Fallback aman untuk gambar upload apabila shared hosting (Hostinger/Rumahweb) belum mengaktifkan symlink public/storage
Route::get('/storage/products/{filename}', function (string $filename) {
    $path = 'products/'.$filename;
    if (! Storage::disk('public')->exists($path)) {
        abort(404);
    }

    return response()->file(Storage::disk('public')->path($path), [
        'Cache-Control' => 'public, max-age=2592000',
    ]);
})->where('filename', '[A-Za-z0-9._-]+')->name('storage.products.fallback');

// Admin Authentication (Guest only)
Route::prefix('admin')->middleware('guest')->group(function (): void {
    Route::get('/login', [AdminAuthController::class, 'create'])->name('admin.login');
    Route::post('/login', [AdminAuthController::class, 'store'])
        ->middleware('throttle:10,1')
        ->name('admin.login.store');
});

// Admin Panel (khusus CRUD Produk — wajib auth + role admin aktif)
Route::prefix('admin')
    ->middleware(['auth', 'admin'])
    ->group(function (): void {
        Route::post('/logout', [AdminAuthController::class, 'destroy'])->name('admin.logout');

        Route::get('/', fn () => redirect()->route('admin.products.index'))->name('admin.index');
        Route::get('/produk', [AdminProductController::class, 'index'])->name('admin.products.index');
        Route::get('/produk/tambah', [AdminProductController::class, 'create'])->name('admin.products.create');
        Route::post('/produk', [AdminProductController::class, 'store'])->name('admin.products.store');
        Route::get('/produk/{slug}/edit', [AdminProductController::class, 'edit'])->name('admin.products.edit');
        Route::match(['put', 'patch'], '/produk/{slug}', [AdminProductController::class, 'update'])->name('admin.products.update');
        Route::delete('/produk/{slug}', [AdminProductController::class, 'destroy'])->name('admin.products.destroy');
    });
