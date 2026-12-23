export const slugify = (s = '') =>
    s.toLowerCase().normalize('NFKD').replace(/[^\w\s-]/g, '').trim().replace(/[\s_]+/g, '-').replace(/-+/g, '-').slice(0, 80);

export const emptyForm = () => ({
    model: '',
    name: '',
    category: '',
    business_scale: '',
    desc: '',
    image: '',
    status: 'published',
    is_featured: false,
    specs: [{ key: '', value: '' }],
});

export const toForm = (p) => ({
    model: p.model || '',
    name: p.name || '',
    category: p.category || '',
    business_scale: p.business_scale || '',
    desc: p.desc || '',
    image: p.image || '',
    status: p.status || 'published',
    is_featured: Boolean(p.is_featured),
    specs: Object.entries(p.specs || {}).map(([key, value]) => ({ key, value: String(value) })).concat({ key: '', value: '' }),
});

export const toProduct = (form, slug) => ({
    slug,
    model: form.model.trim(),
    name: form.name.trim(),
    category: form.category.trim(),
    business_scale: form.business_scale || '',
    status: form.status || 'published',
    is_featured: Boolean(form.is_featured),
    specs: Object.fromEntries(form.specs.filter((s) => s.key.trim() && s.value.trim()).map((s) => [s.key.trim(), s.value.trim()])),
    desc: form.desc.trim(),
    image: form.image,
});

export function validate(form, slug, others) {
    const e = {};
    if (!form.model.trim()) e.model = 'Model wajib diisi.';
    else if (form.model.length > 80) e.model = 'Maksimal 80 karakter.';
    if (!form.name.trim()) e.name = 'Nama produk wajib diisi.';
    if (!form.category.trim()) e.category = 'Pilih atau isi kategori.';
    if (!slug) e.slug = 'Slug tidak boleh kosong.';
    else if (others.some((p) => p.slug === slug)) e.slug = 'Slug sudah dipakai produk lain.';
    if (!form.image) e.image = 'Foto produk wajib diunggah.';
    const keys = form.specs.map((s) => s.key.trim().toLowerCase()).filter(Boolean);
    if (new Set(keys).size !== keys.length) e.specs = 'Ada parameter spesifikasi yang kembar.';
    if (form.specs.some((s) => (s.key.trim() && !s.value.trim()) || (!s.key.trim() && s.value.trim()))) e.specs = 'Setiap baris spesifikasi perlu parameter dan nilai.';
    return e;
}
