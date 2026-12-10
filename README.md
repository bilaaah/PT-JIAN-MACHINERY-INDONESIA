# PT-JIAN-MACHINERY-INDONESIA

Website Company Profile & Katalog Mesin Kayu CNC **PT JIAN MACHINERY INDONESIA** berbasis **Laravel + Inertia.js + React + Tailwind CSS**.

Repository ini disusun menggunakan struktur standar Laravel Inertia (`resources/js/`, `resources/css/`, `public/images/`) sehingga pengembangan UI dapat berjalan mandiri dengan Vite, dan mudah diintegrasikan ke backend Laravel tanpa mengubah komponen React.

---

## Halaman & Fitur Utama

- **Beranda (`/`):** Hero Section, Nilai Utama (`01`–`05`), Produk Unggulan, Pilihan Mesin Berdasarkan Skala Usaha, Alur Kerja, Bukti & Testimoni, Ringkasan Tentang Kami (Visi & Misi), FAQ Accordion, dan Form Konsultasi langsung ke WhatsApp.
- **Layanan (`/layanan`):** 3 Pilar Komitmen Layanan dan 6 cakupan layanan teknis & purna jual.
- **Tentang Kami (`/tentang-kami`):** Profil perusahaan, tonggak sejarah (2006 Tiongkok & 2023 Semarang), Visi & Misi, 4 kategori peralatan (`A`–`D`), mitra produsen, serta jaringan cabang.
- **Route Placeholder (`/produk`, `/galeri`, `/kontak`, `/admin`):** Disiapkan menggunakan layar putih sementara ([ModulePlaceholder.jsx](resources/js/Pages/ModulePlaceholder.jsx)).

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

- **`main`**: Branch produksi/stabil. Perubahan masuk ke `main` melalui **Pull Request (PR)** dari `dev`.
- **`dev`**: Branch integrasi aktif untuk pengembangan **Frontend (FE)** dan **Backend (BE)**.
- **Branch Fitur (`feat/*`, `fix/*`, `docs/*`)**: Dibuat dari `dev`, lalu digabung kembali ke `dev` melalui **Pull Request (PR)**.

Detail aturan branching, konvensi commit, dan cara membuat PR tersedia di [docs/GIT_WORKFLOW.md](docs/GIT_WORKFLOW.md).

---

## Daftar Dokumentasi

- [Arsitektur Folder & Komponen](docs/ARCHITECTURE.md)
- [Panduan Integrasi & Kontrak Props Backend Laravel](docs/BACKEND_HANDOFF.md)
- [Alur Kerja Git & Pull Request (FE & BE)](docs/GIT_WORKFLOW.md)
- [Standar Keamanan & Efisiensi Performa](docs/SECURITY_AND_PERFORMANCE.md)
