# Alur Kerja Git & Pull Request (FE & BE)

Repository ini menggunakan model percabangan **`main` + `dev` + branch fitur** agar pekerjaan Frontend dan Backend tetap rapi dan terhindar dari konflik langsung.

---

## Struktur Branch

| Branch | Fungsi | Aturan |
| :--- | :--- | :--- |
| `main` | Kode stabil siap rilis | Hanya diperbarui melalui **Pull Request** dari `dev` |
| `dev` | Branch kerja integrasi FE & BE | Seluruh fitur/perbaikan digabung ke `dev` melalui **Pull Request** |
| `feat/*` / `fix/*` / `docs/*` | Branch sementara per perubahan | Dibuat dari `dev`, lalu di-PR kembali ke `dev` |

Contoh penamaan branch:
- `feat/katalog-produk`
- `feat/galeri-kontak`
- `feat/backend-laravel-setup`
- `fix/responsive-navbar`

---

## Panduan Harian (FE & BE)

### 1. Mulai dari Branch `dev` Terbaru
```bash
git clone https://github.com/bilaaah/PT-JIAN-MACHINERY-INDONESIA.git
cd PT-JIAN-MACHINERY-INDONESIA
git checkout dev
git pull origin dev
```

### 2. Buat Branch Baru dari `dev`
```bash
git checkout -b feat/nama-fitur
```

### 3. Commit dengan Konvensi Pesan yang Jelas
- `feat(fe): ...` untuk fitur frontend
- `feat(be): ...` untuk fitur/endpoint backend Laravel
- `fix(...): ...` untuk perbaikan bug
- `docs: ...` untuk pembaruan dokumentasi

```bash
git add .
git commit -m "feat(fe): deskripsi perubahan"
git push -u origin feat/nama-fitur
```

### 4. Buat Pull Request (PR) ke `dev`
1. Buka repository di GitHub: `https://github.com/bilaaah/PT-JIAN-MACHINERY-INDONESIA`.
2. Klik **Compare & pull request** (atau **Pull requests -> New pull request**).
3. Pastikan arah merge adalah **`base: dev` <- `compare: feat/nama-fitur`**.
4. Isi ringkasan & checklist pada template PR, lalu klik **Create pull request**.
5. Setelah di-review/diuji, lakukan **Merge pull request** ke `dev`.

### 5. Rilis ke `main`
Setelah fitur FE + BE terintegrasi dan stabil di `dev`, buat PR dari **`base: main` <- `compare: dev`**.
