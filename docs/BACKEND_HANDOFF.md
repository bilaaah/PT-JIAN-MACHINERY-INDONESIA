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

// Route placeholder sementara sampai halaman final tersedia:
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
| `ModulePlaceholder` | `moduleTitle` | Layar putih sementara untuk route yang belum diisi (`Produk`, `Galeri`, `Kontak`, `Admin`). |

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


---

## 6. Produk & Panel Admin (modul Alisya)

Route frontend (semua dirender Inertia):

| URL | Komponen | Catatan |
| :--- | :--- | :--- |
| `/produk` | `Products/Index` | Props opsional `products` (array). Tanpa props, memakai `data/catalog.js`. |
| `/produk/{slug}` | `Products/Show` | Props opsional `product`. Slug lama (mis. `ht7-t8`) dikenali lewat `SLUG_ALIASES`. |
| `/admin`, `/admin/produk` | `Admin/Products/Index` | Wajib diberi middleware auth + admin. |
| `/admin/produk/tambah` | `Admin/Products/Form` | Mode tambah. |
| `/admin/produk/{slug}/edit` | `Admin/Products/Form` | Props `product` (opsional jika `products` dikirim). |

**Mode backend**: kirim prop `backend: true` (share lewat `HandleInertiaRequests`) dan `products` ke halaman admin. Tanpa itu, admin berjalan mode preview (data di localStorage browser).

Bentuk produk: `{ slug, model, name, category, desc, specs: { "Parameter": "Nilai" }, image }`.

Endpoint yang dipanggil frontend (Inertia `router`, multipart):

| Aksi | Request | Field |
| :--- | :--- | :--- |
| Tambah | `POST /admin/produk` | `slug, model, name, category, desc, specs` (JSON string), `image` (file) |
| Ubah | `POST /admin/produk/{slug}` + `_method=put` | sama; `image` boleh string path lama jika foto tidak diganti |
| Hapus | `DELETE /admin/produk/{slug}` | - |

Validasi di server (jangan hanya andalkan frontend): `model`, `name`, `category` wajib; `slug` unik; `image` jpg/png/webp maks. 8 MB; `specs` valid JSON objek string. Error dikembalikan sebagai `errors` Inertia dengan kunci sama seperti nama field; form menampilkannya di bawah kolom terkait. Setelah sukses, redirect ke `/admin/produk` (frontend menampilkan flash dari backend sesuai kebutuhan tim).

---

## 7. Penanganan Halaman Error / 404 (`Error.jsx`)

Frontend sudah menyediakan halaman `resources/js/Pages/Error.jsx` yang mendukung status `404`, `403`, `500`, dan `503`. Di Laravel (`bootstrap/app.php`), arahkan respons error HTTP agar dirender oleh Inertia:

```php
use Illuminate\Http\Request;
use Inertia\Inertia;
use Symfony\Component\HttpFoundation\Response;

->withExceptions(function (Exceptions $exceptions) {
    $exceptions->respond(function (Response $response, Throwable $exception, Request $request) {
        if (in_array($response->getStatusCode(), [403, 404, 500, 503], true)) {
            return Inertia::render('Error', [
                'status' => $response->getStatusCode(),
            ])
                ->toResponse($request)
                ->setStatusCode($response->getStatusCode());
        }

        return $response;
    });
})
```
