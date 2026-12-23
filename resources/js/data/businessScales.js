// Skala usaha sesuai dokumen perusahaan. `value` = isi kolom business_scale di database.
// Ubah ke true setelah data skala per produk sudah diisi.
// Saat diaktifkan, kembalikan juga validasi & filter `business_scale` di app/Http/Controllers/ProductController.php.
export const SHOW_SCALE_FILTER = false;

export const BUSINESS_SCALES = [
    { value: 'UMKM', id: 'UMKM', en: 'SMEs (UMKM)' },
    { value: 'Usaha Menengah', id: 'Usaha Menengah', en: 'Medium Enterprise' },
    { value: 'Manufaktur', id: 'Manufaktur', en: 'Manufacturing' },
];
