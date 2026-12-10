# Arsitektur Folder & Komponen

Struktur folder proyek ini mengikuti konvensi **Laravel + Inertia.js + React** agar pemindahan ke repository Laravel utama berjalan mulus tanpa refactor komponen.

```text
PT JIAN MACHINERY INDONESIA/
├── .github/
│   └── pull_request_template.md        # Template Pull Request standar tim FE & BE
├── .gitignore                          # Mengecualikan node_modules/, dist/, .env
├── index.html                          # Entry HTML khusus mode dev frontend standalone
├── vite.config.js                      # Konfigurasi Vite + Tailwind CSS + dev Inertia mock bridge
├── package.json                        # Dependencies minimal (React 18, Inertia v2, Lucide, Tailwind v4)
├── public/
│   └── images/
│       ├── logo-jian.png               # Logo resmi PT JIAN MACHINERY INDONESIA (transparan)
│       ├── factory-jian.jpg            # Foto gedung resmi PT JIAN
│       ├── hero-workshop.jpg           # Foto ilustrasi workshop kayu & CNC
│       ├── cnc-machine.jpg             # Foto mesin CNC pembuka / router
│       ├── edge-banding.jpg            # Foto mesin pita tepi otomatis
│       ├── product-hot-press.jpg       # Foto produk MH3248x120T Hot Press
│       └── product-saw-grinder.jpg     # Foto produk JN870D Saw Grinder
├── resources/
│   ├── css/
│   │   └── app.css                     # Token tema, font Anton/Figtree/Spectral & glassmorphism
│   └── js/
│       ├── app.jsx                     # Entry point Inertia (lazy-load per halaman)
│       ├── config/
│       │   └── company.js              # Data resmi perusahaan, Google Maps, WA, cabang & kategori
│       ├── data/
│       │   └── mockPages.js            # Data default terstruktur (fallback jika props backend kosong)
│       ├── utils/
│       │   ├── sanitize.js             # Sanitasi & validasi input form sisi klien
│       │   └── whatsapp.js             # Builder URL WhatsApp aman (encodeURIComponent + validasi nomor)
│       ├── Layouts/
│       │   └── MainLayout.jsx          # Wrapper global berisi Navbar + <main> + Footer
│       ├── Components/
│       │   ├── Common/
│       │   │   ├── BrandLogo.jsx       # Render logo resmi
│       │   │   ├── Navbar.jsx          # Navigasi glass desktop & mobile drawer
│       │   │   ├── Footer.jsx          # Footer informasi perusahaan, Google Maps & kontak
│       │   │   ├── QuickCtaStrip.jsx   # Strip CTA ringkas untuk subpage (Layanan & Tentang Kami)
│       │   │   ├── SectionHeading.jsx  # Tipografi judul section seragam
│       │   │   └── WhatsAppIcon.jsx    # Ikon vektor WhatsApp
│       │   └── Home/
│       │       ├── HeroSection.jsx
│       │       ├── CoreValuesSection.jsx
│       │       ├── FeaturedProductsSection.jsx
│       │       ├── BusinessScaleSection.jsx
│       │       ├── WorkflowSection.jsx
│       │       ├── TestimonialsSection.jsx
│       │       ├── AboutPreviewSection.jsx
│       │       ├── FaqSection.jsx
│       │       └── ContactCtaSection.jsx
│       └── Pages/
│           ├── Home.jsx                # Halaman Beranda (/)
│           ├── Services.jsx            # Halaman Layanan (/layanan)
│           ├── About.jsx               # Halaman Tentang Kami (/tentang-kami)
│           └── ModulePlaceholder.jsx   # Layar putih sementara (/produk, /galeri, /kontak, /admin)
└── docs/
    ├── ARCHITECTURE.md
    ├── BACKEND_HANDOFF.md
    ├── GIT_WORKFLOW.md
    └── SECURITY_AND_PERFORMANCE.md
```

## Prinsip Desain Komponen

1. **Prop-Driven dengan Fallback Aman**
   Setiap halaman (`Home.jsx`, `Services.jsx`, `About.jsx`) menerima props dari Controller Laravel (`Inertia::render(...)`), namun memiliki nilai default dari `resources/js/data/mockPages.js`. Jika suatu field belum dikirim backend, tampilan tetap utuh tanpa error.
2. **Pemisahan Tanggung Jawab (*Separation of Concerns*)**
   - `config/company.js`: sumber tunggal data identitas perusahaan agar tidak terjadi duplikasi hardcode nomor WA/alamat.
   - `utils/sanitize.js` & `utils/whatsapp.js`: logika validasi dan pembentukan URL WhatsApp dipisah dari komponen UI agar mudah diuji dan diaudit.
   - `Components/Common/` vs `Components/Home/`: komponen global dipisah dari section spesifik halaman.
3. **Navigasi Inertia Asli**
   Seluruh perpindahan halaman internal memakai `<Link>` dan `<Head>` dari `@inertiajs/react`, bukan tag `<a>` biasa, sehingga transisi di Laravel nantinya berjalan layaknya SPA tanpa reload penuh.
