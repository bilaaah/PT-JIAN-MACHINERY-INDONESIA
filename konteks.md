# Konteks proyek (per 12 Des 2026)
Web company profile PT JIAN MACHINERY INDONESIA (jual mesin kayu CNC, Semarang). React 18 + Inertia + Tailwind 4 + Vite; backend Laravel. Oranye #e15616; font Anton/Figtree/Spectral.
User berperan sebagai Alisya (FE). Nabila: Home, Layanan, Tentang. Raja & Syuja: backend.

## Tugas Alisya
- [x] Katalog /produk + cari & filter (Pages/Products/Index.jsx)
- [x] Detail produk + tombol WA (Pages/Products/Show.jsx)
- [x] Kontak + Galeri satu halaman (Pages/Contact.jsx), sesuai Figma node 58-44
- [ ] UI admin + form tambah/edit/hapus produk
- [ ] Cek responsif semua halaman

## Catatan
- data/products.js: 156 produk (154 dari spreadsheet Drive + 2 foto tambahan). Nama & spesifikasi masih bahasa Inggris. Buat ulang data: jangan edit manual kalau sumbernya berubah.
- Kategori diturunkan dari nomor halaman katalog; perlu dicek.
- "Produk lainnya.pdf" (24 hlm) belum diolah.
- Figma: node 106-923 (Produk), 145-601 (Detail), 244-2825 (Kontak+Galeri); sudah disamakan. Belum: carousel foto detail.
- Nomor WA resmi, jam operasional, isi paket: tunggu klien.
- Route mock di vite.config.js.
- PENTING: banyak foto Drive berupa potongan halaman katalog yang kasar (ikut teks/tabel/mesin sebelah, sebagian terpotong). Perlu dipotong ulang sebelum terbit.
