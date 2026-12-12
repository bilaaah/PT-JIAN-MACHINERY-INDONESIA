# Konteks proyek (per 12 Des 2026, setelah alisya-progres5)
Web company profile PT JIAN MACHINERY INDONESIA (jual mesin kayu CNC, Semarang). React 18 + Inertia + Tailwind 4 + Vite; backend Laravel. Oranye #e15616; font Anton/Figtree/Spectral.
User berperan sebagai Alisya (FE). Nabila: Home, Layanan, Tentang. Raja & Syuja: backend.

## Tugas Alisya
- [x] Katalog /produk + cari & filter (Pages/Products/Index.jsx)
- [x] Detail produk + tombol WA (Pages/Products/Show.jsx)
- [x] Kontak + Galeri satu halaman (Pages/Contact.jsx), sesuai Figma node 58-44
- [x] UI admin + form tambah/edit/hapus produk (Pages/Admin/Products/Index.jsx & Form.jsx, Layouts/AdminLayout.jsx)
- [x] Cek responsif semua halaman: tidak ada overflow horizontal di 375/768/1280 px (Beranda, Produk, Detail, Layanan, Tentang, Kontak, Admin)

## Catatan
- data/products.js: 156 produk (154 dari spreadsheet Drive + 2 foto tambahan). Nama & spesifikasi masih bahasa Inggris. Buat ulang data: jangan edit manual kalau sumbernya berubah.
- Kategori diturunkan dari nomor halaman katalog; perlu dicek.
- "Produk lainnya.pdf" (24 hlm) belum diolah.
- Figma: node 106-923 (Produk), 145-601 (Detail), 244-2825 (Kontak+Galeri); sudah disamakan. Belum: carousel foto detail.
- Nomor WA resmi, jam operasional, isi paket: tunggu klien.
- Route mock di vite.config.js.
- PENTING: banyak foto Drive berupa potongan halaman katalog yang kasar (ikut teks/tabel/mesin sebelah, sebagian terpotong). Perlu dipotong ulang sebelum terbit.

## Perubahan progres5 (12 Des 2026)
- BUG diperbaiki: kartu Produk Unggulan di Beranda menaut ke slug yang tidak ada (mh3248-120t dst) -> "Produk tidak ditemukan". Sekarang id Beranda = slug asli; slug lama tetap dikenali (SLUG_ALIASES di data/catalog.js).
- data/catalog.js = lapisan koreksi di atas products.js (jangan edit products.js manual). Koreksi vs katalog PDF: 069 sebenarnya HT7-T8 (di spreadsheet tertulis SP1328-6, duplikat); 077 sebenarnya KL-468J; asah-gergaji dinamai JN870D (ASUMSI, konfirmasi klien).
- KL-468 (non-J, 11,5 kW, katalog hlm. 16 kiri bawah) belum ada di data dan belum ada fotonya.
- Admin: mode preview (localStorage, data/productStore.js) dan mode backend (prop backend:true + endpoint di docs/BACKEND_HANDOFF.md bagian 6). Fitur: cari, filter, paginasi, tambah/edit/hapus (dialog konfirmasi), unggah foto (diperkecil 1200px), baris spesifikasi dinamis, validasi, ekspor JSON.
- /galeri kini otomatis gulir ke bagian Galeri (halaman sama dengan /kontak).
- Admin BELUM punya login; backend wajib memasang middleware auth.

## Repo & status terakhir
- Repo (private): https://github.com/bilaaah/PT-JIAN-MACHINERY-INDONESIA.git ; AI tidak bisa mengaksesnya, user mengirim zip.
- alisya-progres4 sudah di-push. alisya-progres5.zip = lanjutan; sudah diuji (build sukses, alur admin lolos di Chromium).
- Belum dikonfirmasi user: sudah diekstrak, dicek di browser, commit/push progres5.
- Langkah berikutnya: rapikan foto katalog (potong ulang), terjemahan nama/spesifikasi ke Indonesia, carousel foto detail, sambung backend admin (Raja & Syuja), tunggu data klien (WA resmi, jam operasional, isi paket).
