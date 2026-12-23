# PT-JIAN-MACHINERY-INDONESIA

Website Company Profile & Katalog Mesin Kayu CNC **PT JIAN MACHINERY INDONESIA** berbasis **Laravel 12 + Inertia.js + React + Tailwind CSS**.

Seluruh halaman utama publik, katalog produk dinamis berbasis database MySQL, fitur bilingual (`ID | EN`), serta panel admin terautentikasi (**Laravel Sanctum**) sudah terintegrasi penuh dalam satu repository.

---

## Halaman & Fitur Terimplementasi

- **Beranda (`/`):** Hero Section responsif (`ID | EN`), Nilai Utama (`01`–`05`), Produk Unggulan terhubung ke database, Pilihan Mesin Berdasarkan Skala Usaha (*UMKM*, *Usaha Menengah*, *Manufaktur*), Ringkasan Tentang Kami (Sejarah `2006` & `2023`, Visi & Misi), serta Form Konsultasi langsung ke WhatsApp resmi.
- **Katalog & Detail Produk (`/produk`, `/produk/{slug}`):** Pencarian produk, filter kategori, paginasi, spesifikasi mesin lengkap, serta tombol konsultasi WhatsApp per unit mesin.
- **Layanan (`/layanan`):** 4 pilar layanan resmi (*Layanan Purna Jual*, *Suku Cadang*, *Pelatihan*, *Kustomisasi*) lengkap dengan tombol konsultasi WhatsApp sesuai jam operasional.
- **Tentang Kami (`/tentang-kami`):** Profil perusahaan, *Siapakah Kami?*, Sejarah Perusahaan (`2006` China & `2023` Semarang), Visi & Misi, Struktur Organisasi, serta Alamat Kantor & Jam Operasional.
- **Galeri (`/galeri`):** Dokumentasi aktivitas & mesin perusahaan dengan tampilan responsif (`ID | EN`).
- **Kontak (`/kontak`):** Informasi kontak resmi, jam operasional, formulir konsultasi WhatsApp, serta peta lokasi Google Maps di Footer.
- **Panel Admin (`/admin/login`, `/admin/produk`, `/admin/produk/create`, `/admin/produk/{id}/edit`):** Autentikasi admin via sesi web & Laravel Sanctum API (`/api/v1/admin/*`), serta fitur CRUD produk beserta unggah gambar.
- **Halaman Error (`404`, dll.):** Halaman penanganan route tidak ditemukan ([Error.jsx](resources/js/Pages/Error.jsx)) beserta tombol navigasi kembali dan konsultasi WhatsApp.

---

## Menjalankan Proyek di Lokal

Prasyarat: **PHP >= 8.2** (`gd`, `pdo_mysql`), **Composer**, **MySQL**, **Node.js >= 20**, dan **npm**.

```bash
# 1. Clone dan masuk ke branch dev
git clone https://github.com/bilaaah/PT-JIAN-MACHINERY-INDONESIA.git
cd PT-JIAN-MACHINERY-INDONESIA
git checkout dev

# 2. Install dependency backend & frontend
composer install
npm install

# 3. Konfigurasi environment & database MySQL
cp .env.example .env
php artisan key:generate
# Sesuaikan DB_DATABASE, DB_USERNAME, DB_PASSWORD pada .env, lalu jalankan:
php artisan migrate --seed
php artisan storage:link

# 4. Build aset frontend dan jalankan server Laravel
npm run build
php artisan serve
```

Buka `http://127.0.0.1:8000` di browser. Untuk pengembangan UI live-reload, jalankan `npm run dev` secara paralel dengan `php artisan serve`.

Untuk menjalankan suite pengujian backend:

```bash
php artisan test
# atau
php -d extension=gd vendor/phpunit/phpunit/phpunit
```

---

## Alur Kerja Git (Branch `main`, `dev`, dan Pull Request)

- **`main`**: Branch produksi/stabil. Perubahan masuk ke `main` melalui **Pull Request (PR)** dari `dev`.
- **`dev`**: Branch integrasi aktif untuk pengembangan **Frontend (FE)** dan **Backend (BE)**.
- **Branch Fitur (`feat/*`, `fix/*`, `docs/*`)**: Dibuat dari `dev`, lalu digabung kembali ke `dev` melalui **Pull Request (PR)**.

Detail aturan branching, konvensi commit, dan cara membuat PR tersedia di [docs/GIT_WORKFLOW.md](docs/GIT_WORKFLOW.md).

---

## Daftar Dokumentasi

- [Arsitektur Folder & Komponen](docs/ARCHITECTURE.md)
- [Panduan Integrasi & Kontrak Props Backend Laravel](docs/BACKEND_HANDOFF.md)
- [Panduan Internasionalisasi (`ID | EN`)](docs/I18N.md)
- [Alur Kerja Git & Pull Request (FE & BE)](docs/GIT_WORKFLOW.md)
- [Standar Keamanan & Efisiensi Performa](docs/SECURITY_AND_PERFORMANCE.md)
