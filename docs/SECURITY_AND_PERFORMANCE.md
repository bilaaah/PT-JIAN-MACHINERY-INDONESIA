# Standar Keamanan & Efisiensi Performa

## 1. Keamanan Kode (Anti-XSS, Anti-Injection, & Aman)

1. **Zero Raw HTML Injection**
   - Tidak ada penggunaan `dangerouslySetInnerHTML`, `innerHTML`, `eval()`, maupun `new Function()` di seluruh codebase.
   - Seluruh teks dan data props dirender melalui JSX React yang otomatis melakukan *HTML escaping* terhadap karakter berbahaya.

2. **Sanitasi & Validasi Input Form WhatsApp (`resources/js/utils/sanitize.js`)**
   - Menghapus karakter kontrol (`\u0000-\u001F`, `\u007F`) serta karakter `<`, `>`, dan backtick sebelum diproses.
   - Nomor telepon disaring ketat hanya digit (`\D` dihapus) dengan panjang 9–15 digit.
   - Setiap field dibatasi panjang maksimalnya (`maxLength` di HTML + `.slice()` di JavaScript) untuk mencegah payload berlebih.

3. **Perlindungan URL Redirect & Parameter Injection (`resources/js/utils/whatsapp.js`)**
   - Nomor tujuan WhatsApp divalidasi hanya digit sebelum dirangkai menjadi URL `https://wa.me/{digits}`.
   - Seluruh isi pesan di-encode penuh menggunakan `encodeURIComponent()` sehingga karakter `&`, `?`, `#`, atau newline tidak dapat memanipulasi parameter URL.
   - Setiap link eksternal (`target="_blank"`) wajib menyertakan `rel="noopener noreferrer"` untuk mencegah serangan *reverse tabnabbing*.

4. **Bebas Script Inline & Ramah Content Security Policy (CSP)**
   - Tidak ada `<script>` inline di `index.html` maupun event handler HTML inline (`onclick="..."`).

5. **Audit Dependensi Minimal**
   - Hanya menggunakan 4 dependensi runtime terverifikasi (`react`, `react-dom`, `@inertiajs/react`, `lucide-react`) dengan hasil `npm audit` 0 vulnerabilities.

---

## 2. Ringan & Efisien

1. **Route-Level Code Splitting**
   - `resources/js/app.jsx` menggunakan `import.meta.glob('./Pages/**/*.jsx')` sehingga setiap halaman (`Home`, `Services`, `About`) dipecah menjadi chunk terpisah dan hanya diunduh saat diakses.
2. **Optimasi CSS Tailwind v4**
   - Tailwind CSS secara otomatis menghapus seluruh class utilitas yang tidak dipakai pada hasil build produksi.
3. **Lazy Loading Aset Gambar**
   - Gambar di bawah lipatan layar (*below-the-fold*) menggunakan `loading="lazy"` dan `decoding="async"`, sedangkan logo navbar dan gambar hero memakai `loading="eager"` agar *First Contentful Paint (FCP)* tetap cepat.
