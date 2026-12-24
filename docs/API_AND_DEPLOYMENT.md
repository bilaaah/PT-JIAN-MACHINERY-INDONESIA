# Dokumentasi Backend API, Keamanan, Testing & Deployment

Backend **PT JIAN MACHINERY INDONESIA** dibangun menggunakan **Laravel 12 + Inertia.js v2 + Laravel Sanctum v4**. Panel Admin hanya mengelola **CRUD Produk** (`categories`, `products`, `product_images`, `product_slug_aliases`); halaman company profile lainnya tetap menggunakan konten statis frontend.

---

## 1. Setup Lokal (MySQL / Laragon)

```bash
# 1. Install dependensi PHP & JS
composer install
npm install

# 2. Konfigurasi environment (sesuaikan DB_DATABASE, DB_USERNAME, DB_PASSWORD, ADMIN_PASSWORD)
cp .env.example .env
php artisan key:generate

# 3. Buat database MySQL bernama `pt_jian_machinery`, lalu migrasi & seed
php artisan migrate --seed

# 4. Buat symlink storage untuk foto produk hasil upload admin
php artisan storage:link

# 5. Jalankan server pengembangan (terminal terpisah)
php artisan serve
npm run dev
```

> **Catatan PHP Laragon (Windows):** jika ekstensi `zip` belum aktif di `php.ini`, jalankan Composer dengan `php -d extension=zip composer.phar install`.

### Akun Admin Awal

Atur melalui `.env` sebelum menjalankan `php artisan db:seed` (wajib diganti di produksi):

```env
ADMIN_NAME="Admin JIAN"
ADMIN_EMAIL="admin@jianmachinery.co.id"
ADMIN_PASSWORD="GantiDenganPasswordKuat!"
```

---

## 2. Arsitektur Autentikasi, Otorisasi & Keamanan

| Lapisan | Mekanisme | Detail |
| :--- | :--- | :--- |
| **Web Admin (Inertia)** | Session Cookie (`auth` + `admin`) | Login di `/admin/login`, regenerasi session ID saat login, invalidate + regenerate CSRF token saat logout. |
| **REST API** | Laravel Sanctum (`auth:sanctum` + `admin`) | Mendukung **Bearer Token** (`jian_...`, kadaluarsa via `SANCTUM_TOKEN_EXPIRATION`) dan **SPA Cookie** (`statefulApi()`). |
| **Otorisasi** | Role & Policy (`ProductPolicy`) | Hanya user dengan `role = 'admin'` dan `is_active = true` yang diizinkan mengelola produk atau login ke panel admin. |
| **Rate Limiting** | Throttle + `LoginRequest` | Maks. **5 percobaan gagal/menit** per `email\|ip` (mengembalikan HTTP `429`), dan `throttle:10,1` pada route login, `throttle:60,1` pada API. |
| **Validasi Input** | `StoreProductRequest` & `UpdateProductRequest` | Validasi server-side `model`, `slug` (unik & tidak bentrok alias), `name`, `category`, `specs` (JSON objek/array tervalidasi), `image` (JPG/PNG/WebP maks. 8 MB, nama file UUID). |
| **Keamanan HTTP** | `SecurityHeaders` & `config/cors.php` | `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy`, `Permissions-Policy`, HSTS di produksi HTTPS, dan CORS whitelist via `CORS_ALLOWED_ORIGINS`. |
| **Penanganan Error** | `bootstrap/app.php` | JSON konsisten (`success`, `message`, `errors`) untuk `/api/*`; halaman Inertia `Error.jsx` (`403`, `404`, `500`, `503`) untuk web. Stack trace disembunyikan saat `APP_DEBUG=false`. |

---

## 3. Daftar Route Web (Inertia.js)

| Method | URL | Akses | Controller / Halaman |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Publik | `HomeController@index` (`featuredProducts` dari DB) |
| `GET` | `/layanan`, `/tentang-kami`, `/galeri`, `/kontak` | Publik | Konten statis company profile |
| `GET` | `/produk` | Publik | `ProductController@index` (SSR awal + integrasi `/api/v1/products`) |
| `GET` | `/produk/{slug}` | Publik | `ProductController@show` (mendukung alias lama, mis. `ht7-t8`) |
| `GET` / `POST` | `/admin/login` | Guest | `Admin\AuthController` (`Admin/Login`) |
| `POST` | `/admin/logout` | Auth + Admin | `Admin\AuthController@destroy` |
| `GET` | `/admin` | Auth + Admin | Redirect ke `/admin/produk` |
| `GET` | `/admin/produk` | Auth + Admin | `Admin\ProductController@index` |
| `GET` | `/admin/produk/tambah` | Auth + Admin | `Admin\ProductController@create` |
| `POST` | `/admin/produk` | Auth + Admin | `Admin\ProductController@store` |
| `GET` | `/admin/produk/{slug}/edit` | Auth + Admin | `Admin\ProductController@edit` |
| `PUT` / `PATCH` | `/admin/produk/{slug}` | Auth + Admin | `Admin\ProductController@update` (mendukung `POST` + `_method=put`) |
| `DELETE` | `/admin/produk/{slug}` | Auth + Admin | `Admin\ProductController@destroy` |

---

## 4. Daftar Endpoint REST API (`/api/v1`)

### A. Publik (Tanpa Token)

| Method | Endpoint | Deskripsi |
| :--- | :--- | :--- |
| `GET` | `/api/v1/health` | Cek status API (`status: ok`) |
| `GET` | `/api/v1/categories` | Kategori aktif + `products_count` (hanya produk `published`) |
| `GET` | `/api/v1/products` | Filter, pencarian, sort, & pagination produk terpublikasi |
| `GET` | `/api/v1/products/{slug}` | Detail produk (mendukung alias slug lama) |

**Query Parameters `GET /api/v1/products`:**
- `q` atau `search`: cari berdasarkan `model_code`, `name`, `slug`, `brand`, atau nama kategori.
- `category`: filter berdasarkan `slug` atau `name` kategori (abaikan/kosong atau `Semua` untuk semua).
- `brand`: filter berdasarkan merek.
- `business_scale`: filter skala usaha.
- `featured`: `true` / `false`.
- `sort`: `sort_order` (default), `newest`, `oldest`, `model_asc`, `model_desc`, `name_asc`, `name_desc`.
- `page`: halaman (min `1`).
- `per_page`: jumlah per halaman (`1`–`50`, default `12`).

**Contoh Request:**
```bash
curl "http://localhost:8000/api/v1/products?q=CNC&category=pemotongan-panel&sort=model_asc&page=1&per_page=12" \
  -H "Accept: application/json"
```

### B. Autentikasi API

| Method | Endpoint | Akses | Deskripsi |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/auth/login` | Publik (throttle 10/mnt) | Verifikasi admin aktif & terbitkan Bearer token Sanctum |
| `GET` | `/api/v1/auth/me` | `auth:sanctum` | Profil user terautentikasi |
| `POST` | `/api/v1/auth/logout` | `auth:sanctum` | Cabut token aktif & invalidate session |

**Contoh Login API:**
```bash
curl -X POST "http://localhost:8000/api/v1/auth/login" \
  -H "Accept: application/json" \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@jianmachinery.co.id","password":"GantiDenganPasswordKuat!","device_name":"postman"}'
```

### C. Admin Produk & Kategori API (Wajib `Authorization: Bearer <token>` + Ability `products:manage` + Role Admin Aktif)

| Method | Endpoint | Deskripsi |
| :--- | :--- | :--- |
| `GET` | `/api/v1/admin/categories` | Daftar semua kategori beserta jumlah produk |
| `POST` | `/api/v1/admin/categories` | Tambah kategori baru |
| `PUT` / `PATCH` | `/api/v1/admin/categories/{category}` | Perbarui data kategori |
| `DELETE` | `/api/v1/admin/categories/{category}` | Hapus kategori kosong (`409` jika masih dipakai produk) |
| `GET` | `/api/v1/admin/products` | Daftar semua produk (termasuk `draft` & `archived`), dukung filter `status`, `category`, `q`, `sort`, `per_page` |
| `GET` | `/api/v1/admin/products/{slug}` | Detail produk untuk edit |
| `POST` | `/api/v1/admin/products` | Tambah produk (`multipart/form-data` atau JSON, dukung `image` + `images[]`) |
| `PUT` / `PATCH` / `POST` | `/api/v1/admin/products/{slug}` | Perbarui produk (otomatis catat slug lama ke alias, dukung `images[]`, `delete_image_ids[]`, `primary_image_id`) |
| `DELETE` | `/api/v1/admin/products/{slug}` | Hapus produk beserta foto upload di `/storage/products/` |

**Format Error Standar API:**
```json
{
  "success": false,
  "message": "Data yang dikirim tidak valid.",
  "errors": {
    "slug": ["Slug sudah dipakai produk lain."]
  }
}
```

---

## 5. Testing API & Fitur

Suite pengujian otomatis menggunakan **PHPUnit** dengan database **SQLite in-memory** (dikonfigurasi di `phpunit.xml`):

```bash
php artisan test
```

Cakupan test (`tests/Feature/` — otomatis dijalankan juga via GitHub Actions [`.github/workflows/ci.yml`](../.github/workflows/ci.yml)):
- `AdminAuthTest.php`: redirect guest, login/logout session, credential salah, blokir viewer/nonaktif (`403`), rate limit 5x (`429`).
- `AdminProductCrudTest.php`: proteksi guest & viewer, CRUD lengkap dengan upload gambar & multi-upload galeri (`images[]`, `delete_image_ids[]`), auto-alias saat ubah slug, `_method=put`, status `archived`, penolakan MIME palsu, dan validasi field/JSON/path traversal.
- `ProductApiTest.php`: health check + security headers, filter/search/sort/pagination, alias slug, sembunyikan draft/archived, auth token Sanctum login/me/logout, penolakan token tanpa ability `products:manage` (`403`), CRUD API admin produk & kategori (`409` jika kategori terpakai), serta JSON `404`/`422`.
- `PublicPagesTest.php`: render seluruh halaman company profile, `/produk` & `/produk/{slug}` dari DB, Inertia `Error` `404`.
- `SeederTest.php`: idempotensi `DatabaseSeeder` (1 admin, 10 kategori, 156 produk, 4 unggulan, 6 alias).

---

## 6. Panduan Deployment Backend (Produksi)

### Checklist `.env` Produksi
```env
APP_ENV=production
APP_DEBUG=false
APP_URL=https://domain-resmi-anda.com

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=pt_jian_machinery
DB_USERNAME=jian_user
DB_PASSWORD=password_mysql_kuat

SESSION_SECURE_COOKIE=true
SESSION_HTTP_ONLY=true
SESSION_SAME_SITE=lax
SANCTUM_STATEFUL_DOMAINS=domain-resmi-anda.com
CORS_ALLOWED_ORIGINS=https://domain-resmi-anda.com

ADMIN_EMAIL=admin@domain-resmi-anda.com
ADMIN_PASSWORD=password_admin_sangat_kuat

TURNSTILE_ENABLED=true
TURNSTILE_SITE_KEY=site_key_cloudflare_turnstile_domain_anda
TURNSTILE_SECRET_KEY=secret_key_cloudflare_turnstile_domain_anda
```

### Langkah Deploy (VPS Linux + Nginx + PHP 8.3 FPM)
```bash
git pull origin main
composer install --no-dev --optimize-autoloader
npm ci && npm run build

php artisan migrate --force
php artisan db:seed --class=AdminUserSeeder --force
php artisan db:seed --class=ProductSeeder --force
php artisan storage:link

php artisan config:cache
php artisan route:cache
php artisan view:cache
php artisan event:cache

# Permission writable untuk web server
chown -R www-data:www-data storage bootstrap/cache
chmod -R 775 storage bootstrap/cache
```

### Contoh Nginx Server Block
```nginx
server {
    listen 443 ssl http2;
    server_name domain-resmi-anda.com;
    root /var/www/pt-jian-machinery/public;
    index index.php;

    client_max_body_size 10M;

    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }

    location ~ \.php$ {
        fastcgi_pass unix:/run/php/php8.3-fpm.sock;
        fastcgi_param SCRIPT_FILENAME $realpath_root$fastcgi_script_name;
        include fastcgi_params;
    }

    location ~ /\.(?!well-known).* {
        deny all;
    }
}
```

### Panduan Deploy ke Shared Hosting (Hostinger / Rumahweb)
1. **Build aset produksi terlebih dahulu di lokal** (`npm run build`), lalu pastikan **tidak ada file `public/hot`** yang ikut ter-upload agar Laravel selalu memakai hasil build `public/build/`.
2. **Database MySQL:** buat database + user di hPanel / cPanel, isi `DB_*` serta `APP_URL=https://domain-anda.com`, `APP_ENV=production`, `APP_DEBUG=false`, `SESSION_SECURE_COOKIE=true`, `SANCTUM_STATEFUL_DOMAINS`, `CORS_ALLOWED_ORIGINS`, dan `ADMIN_EMAIL`/`ADMIN_PASSWORD` di `.env`.
3. **Document Root ke folder `public/`:** di Hostinger (hPanel) atau Rumahweb (Addon/Subdomain), arahkan **Document Root** domain ke folder `public` proyek Laravel, atau letakkan file Laravel di folder terpisah (mis. `laravel_app/`) di luar `public_html` dan salin isi `public/` ke `public_html/` dengan menyesuaikan path di `public_html/index.php`.
4. **Migrasi, Seeder, & Storage Link (via Terminal SSH cPanel/hPanel):**
   ```bash
   composer install --no-dev --optimize-autoloader
   php artisan key:generate --force
   php artisan migrate --seed --force
   php artisan storage:link
   php artisan optimize
   ```
   *(Jika hosting menonaktifkan fungsi `symlink()`, route fallback `/storage/products/{filename}` sudah disiapkan di `routes/web.php` sehingga gambar produk unggahan tetap dapat tampil.)*
