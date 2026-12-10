# Alur Kerja Git & Pull Request (Tim FE & BE)

Repository ini menggunakan model percabangan **`main` + `dev` + branch fitur** agar pekerjaan tim Frontend dan Backend tidak saling menimpa.

---

## Struktur Branch

| Branch | Fungsi | Aturan |
| :--- | :--- | :--- |
| `main` | Kode stabil siap rilis / presentasi | Hanya diperbarui melalui **Pull Request** dari `dev` |
| `dev` | Branch kerja integrasi tim FE & BE | Tempat menggabungkan modul Frontend 1, Frontend 2 (Alisya), dan Backend Laravel |
| `feat/*` atau `fix/*` | Branch sementara per tugas/fitur | Dibuat dari `dev`, lalu di-PR kembali ke `dev` |

Contoh penamaan branch fitur:
- `feat/produk-katalog-alisya`
- `feat/galeri-kontak`
- `feat/admin-panel`
- `feat/backend-laravel-setup`

---

## Panduan Harian untuk Anggota Tim

### 1. Pertama Kali Mulai Kerja
```bash
git clone https://github.com/bilaaah/PT-JIAN-MACHINERY-INDONESIA.git
cd PT-JIAN-MACHINERY-INDONESIA
git checkout dev
git pull origin dev
```

### 2. Membuat Branch Fitur dari `dev`
```bash
git checkout -b feat/nama-fitur-anda
```

### 3. Commit Perubahan dengan Pesan Jelas
Gunakan awalan konvensi agar riwayat mudah dibaca seluruh tim:
- `feat(fe): ...` untuk fitur frontend baru
- `feat(be): ...` untuk fitur/endpoint backend Laravel
- `fix(...): ...` untuk perbaikan bug
- `docs: ...` untuk pembaruan dokumentasi

Contoh:
```bash
git add .
git commit -m "feat(fe): tambah halaman katalog produk dan filter"
git push -u origin feat/nama-fitur-anda
```

### 4. Membuat Pull Request (PR) ke `dev`
1. Buka repository di GitHub: `https://github.com/bilaaah/PT-JIAN-MACHINERY-INDONESIA`.
2. Klik **Compare & pull request** (atau tab **Pull requests -> New pull request**).
3. Pastikan arah merge adalah **`base: dev` <- `compare: feat/nama-fitur-anda`**.
4. Isi template PR (ringkasan perubahan & checklist build/keamanan), lalu klik **Create pull request**.
5. Setelah di-review/diuji bersama, lakukan **Merge pull request** ke `dev`.

### 5. Rilis dari `dev` ke `main`
Setelah modul FE + BE teruji berjalan baik di `dev`, buat PR dari **`base: main` <- `compare: dev`** untuk memperbarui branch utama.
