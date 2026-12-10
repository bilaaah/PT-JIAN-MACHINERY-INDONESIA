# PT-JIAN-MACHINERY-INDONESIA

Website Company Profile & Katalog Mesin Kayu CNC **PT JIAN MACHINERY INDONESIA** berbasis **Laravel + Inertia.js + React + Tailwind CSS**.

Repository ini disusun menggunakan struktur standar Laravel Inertia (`resources/js/`, `resources/css/`, `public/images/`) sehingga tim Frontend dapat mengembangkan & mem-preview UI secara mandiri dengan Vite, lalu tim Backend dapat langsung menggabungkannya ke repository/branch Laravel tanpa mengubah komponen React.

---

## Pembagian Tugas Tim (FE & BE)

| Tim / PIC | Ruang Lingkup | Route | Status |
| :--- | :--- | :--- | :--- |
| **Frontend 1** | Beranda (Hero, Nilai Utama 01–05, Produk Unggulan, Skala Usaha, Alur Kerja, Testimoni, Tentang Kami, FAQ, Form CTA WhatsApp), Halaman Layanan, Halaman Tentang Kami, Arsitektur Folder, Dokumentasi | `/`, `/layanan`, `/tentang-kami` | Selesai (siap integrasi BE) |
| **Frontend 2 (Alisya)** | Katalog Produk + Filter & Pencarian, Detail Produk, Galeri, Halaman Kontak, UI Panel Admin (Tambah/Edit/Hapus Produk) | `/produk`, `/produk/{slug}`, `/galeri`, `/kontak`, `/admin` | Route diarahkan sementara ke placeholder putih ([ModulePlaceholder.jsx](resources/js/Pages/ModulePlaceholder.jsx)) |
| **Backend (Laravel)** | Setup Laravel + Inertia (`app.blade.php`, `HandleInertiaRequests`), Controller, Database/Model, pengiriman props ke halaman React | Seluruh route web & admin | Panduan lengkap di [docs/BACKEND_HANDOFF.md](docs/BACKEND_HANDOFF.md) |

---

## Menjalankan Preview Frontend di Lokal

Prasyarat: **Node.js >= 20** dan **npm**.

```bash
# 1. Clone dan masuk ke branch dev
git clone https://github.com/bilaaah/PT-JIAN-MACHINERY-INDONESIA.git
cd PT-JIAN-MACHINERY-INDONESIA
git checkout dev

# 2. Install dependencies
npm install

# 3. Jalankan dev server (dengan Inertia dev bridge bawaan)
npm run dev
```

Buka URL lokal yang muncul (default `http://localhost:5173`).

Untuk verifikasi build produksi:

```bash
npm run build
```

---

## Alur Kerja Git (Branch `main`, `dev`, dan Pull Request)

- **`main`**: Branch produksi/stabil. **Jangan push langsung ke `main`** — perubahan masuk ke `main` melalui **Pull Request (PR)** dari `dev`.
- **`dev`**: Branch integrasi aktif tim FE & BE. Seluruh pengerjaan fitur baru dibuat dari `dev` (`feat/...`), lalu di-merge ke `dev` via Pull Request.

Detail aturan branching, konvensi commit, dan cara membuat PR ada di [docs/GIT_WORKFLOW.md](docs/GIT_WORKFLOW.md).

---

## Daftar Dokumentasi

- [Arsitektur Folder & Komponen](docs/ARCHITECTURE.md)
- [Panduan Integrasi & Kontrak Props Backend Laravel](docs/BACKEND_HANDOFF.md)
- [Alur Kerja Git & Pull Request (FE & BE)](docs/GIT_WORKFLOW.md)
- [Standar Keamanan & Efisiensi Performa](docs/SECURITY_AND_PERFORMANCE.md)
