# Panduan Integrasi ke Repository Laravel Backend

Dokumen ini ditujukan untuk tim Backend agar kode Frontend ini langsung berjalan di atas **Laravel + Inertia.js**.

---

## 1. Salin Aset & Source Code Frontend

Salin direktori dan file berikut ke repository Laravel:
- `resources/js/` -> ke `resources/js/` Laravel
- `resources/css/app.css` -> ke `resources/css/app.css` Laravel
- `public/images/` -> ke `public/images/` Laravel

Pastikan paket NPM berikut terpasang di `package.json` Laravel:
- `@inertiajs/react`
- `react`, `react-dom`
- `lucide-react`
- `tailwindcss`, `@tailwindcss/vite`, `@vitejs/plugin-react`

---

## 2. Konfigurasi `vite.config.js` di Laravel

Di repository Laravel, gunakan `laravel-vite-plugin` standar (tidak perlu menyalin plugin `inertiaDevMockPlugin` dari repo frontend standalone ini):

```js
import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    plugins: [
        laravel({
            input: ['resources/css/app.css', 'resources/js/app.jsx'],
            refresh: true,
        }),
        react(),
        tailwindcss(),
    ],
});
```

---

## 3. Root Blade Template (`resources/views/app.blade.php`)

```blade
<!DOCTYPE html>
<html lang="id">
    <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="icon" type="image/png" href="/images/logo-jian.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
        <link
            href="https://fonts.googleapis.com/css2?family=Anton&family=Figtree:wght@400;600;700;800&family=Spectral:wght@400;600;700&display=swap"
            rel="stylesheet"
        />
        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.jsx'])
        @inertiaHead
    </head>
    <body>
        @inertia
    </body>
</html>
```

---

## 4. Mapping Route & Controller Laravel

Tambahkan route berikut pada `routes/web.php`:

```php
use App\Http\Controllers\AboutController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\ServiceController;
use Illuminate\Support\Facades\Route;

Route::get('/', [HomeController::class, 'index'])->name('home');
Route::get('/layanan', [ServiceController::class, 'index'])->name('services');
Route::get('/tentang-kami', [AboutController::class, 'index'])->name('about');

// Route modul Frontend 2 (Alisya) — arahkan ke ModulePlaceholder sampai halaman final digabung:
Route::inertia('/produk', 'ModulePlaceholder', ['moduleTitle' => 'Katalog Produk'])->name('products.index');
Route::inertia('/produk/{slug}', 'ModulePlaceholder', ['moduleTitle' => 'Detail Produk'])->name('products.show');
Route::inertia('/galeri', 'ModulePlaceholder', ['moduleTitle' => 'Galeri'])->name('gallery');
Route::inertia('/kontak', 'ModulePlaceholder', ['moduleTitle' => 'Kontak'])->name('contact');
Route::inertia('/admin', 'ModulePlaceholder', ['moduleTitle' => 'Panel Admin'])->name('admin.index');
```

Contoh return dari Controller:

```php
return Inertia::render('Home', [
    'featuredProducts' => [
        'title' => 'Produk Unggulan',
        'accent' => 'Kami',
        'subtitle' => '...',
        'items' => $products, // Opsional; jika belum dikirim, frontend memakai fallback mockPages.js
    ],
]);
```

> **Catatan:** Formulir **"Kembangkan Usaha Anda Sekarang"** pada `ContactCtaSection.jsx` memvalidasi input di sisi klien lalu langsung membuka WhatsApp resmi perusahaan (`https://wa.me/6281252259862?text=...`) tanpa memerlukan endpoint `POST` di backend.

---

## 5. Kontrak Props Inertia untuk Backend (`mockPages.js`)

Seluruh halaman React menggunakan *default fallback* dari `resources/js/data/mockPages.js`, sehingga Backend dapat menyambungkan data dari database secara bertahap per section.

| Halaman | Props yang Diterima | Sumber Data Backend yang Disarankan |
| :--- | :--- | :--- |
| `Home` | `hero`, `coreValues`, `featuredProducts`, `businessScales`, `workflow`, `testimonials`, `aboutPreview`, `faqs`, `ctaBanner` | `featuredProducts.items` & `testimonials.items` dari tabel `products` / `testimonials`, `faqs.items` dari tabel `faqs` (opsional). |
| `Services` | `hero`, `pillars`, `services` | Bisa statis/CMS atau tabel `services`. |
| `About` | `hero`, `milestones`, `categories`, `partnerBrands`, `branches`, `slogans`, `vision`, `missions` | Data profil perusahaan (disarankan dari config/CMS). |
| `ModulePlaceholder` | `moduleTitle` | Akan digantikan oleh halaman final modul Alisya (`Products`, `Gallery`, `Contact`, `Admin`). |

Struktur item minimal untuk `featuredProducts.items` (di `Home.jsx`):

```php
[
    'id' => 'mh3248-120t',         // Digunakan sebagai slug link ke /produk/{id}
    'name' => 'MH3248×120T Hot Press',
    'description' => 'Deskripsi singkat produk...',
    'image' => '/images/product-hot-press.jpg',
    'ctaLabel' => 'Lihat Detail',
]
```
