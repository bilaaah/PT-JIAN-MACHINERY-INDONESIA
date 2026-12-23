import { useMemo, useRef, useState } from 'react';
import { Link, router, usePage } from '@inertiajs/react';
import { ImagePlus, Plus, X } from 'lucide-react';
import AdminLayout from '../../../Layouts/AdminLayout';
import { categoriesOf, findProduct } from '../../../data/catalog';
import { BUSINESS_SCALES } from '../../../data/businessScales';
import { loadProducts, saveProducts } from '../../../data/productStore';
import { resizeImage } from '../../../utils/imageResize';
import { emptyForm, slugify, toForm, toProduct, validate } from '../../../utils/productForm';

const field = 'w-full rounded-lg border border-neutral-300 bg-white px-4 py-2.5 focus:border-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange/30';
const Err = ({ id, msg }) => (msg ? <p id={id} role="alert" className="mt-1 text-sm font-semibold text-red-600">{msg}</p> : null);
const Label = ({ htmlFor, children, hint }) => (
    <label htmlFor={htmlFor} className="mb-1 block font-heading text-sm font-bold">{children}{hint && <span className="ml-2 font-normal text-brand-muted">{hint}</span>}</label>
);

export default function Form(props) {
    const page = usePage();
    const backend = page.props.backend === true;
    const editSlug = page.url.split('?')[0].match(/^\/admin\/produk\/([^/]+)\/edit$/)?.[1];
    const isEdit = Boolean(editSlug);

    const all = useMemo(() => (backend ? props.products ?? [] : loadProducts()), [backend, props.products]);
    const existing = isEdit ? props.product ?? findProduct(all, editSlug) : null;
    const originalSlug = existing?.slug;

    const [form, setForm] = useState(() => (existing ? toForm(existing) : emptyForm()));
    const [slug, setSlug] = useState(existing?.slug ?? '');
    const [slugTouched, setSlugTouched] = useState(isEdit);
    const [file, setFile] = useState(null);
    const [extraFiles, setExtraFiles] = useState([]);
    const [deleteImageIds, setDeleteImageIds] = useState([]);
    const [errors, setErrors] = useState({});
    const [imgError, setImgError] = useState('');
    const [saving, setSaving] = useState(false);
    const fileRef = useRef(null);
    const galleryRef = useRef(null);

    const galleryItems = useMemo(
        () => (existing?.image_items ?? []).filter((img) => !img.is_primary && !deleteImageIds.includes(img.id)),
        [existing, deleteImageIds]
    );

    const categories = categoriesOf(all).slice(1);
    const set = (k) => (e) => {
        const v = e.target.value;
        setForm((f) => ({ ...f, [k]: v }));
        if (k === 'model' && !slugTouched) setSlug(slugify(v));
    };
    const setSpec = (i, k) => (e) => setForm((f) => ({ ...f, specs: f.specs.map((s, j) => (j === i ? { ...s, [k]: e.target.value } : s)) }));
    const addSpec = () => setForm((f) => ({ ...f, specs: [...f.specs, { key: '', value: '' }] }));
    const delSpec = (i) => setForm((f) => ({ ...f, specs: f.specs.length > 1 ? f.specs.filter((_, j) => j !== i) : [{ key: '', value: '' }] }));

    const pickImage = async (e) => {
        const f = e.target.files?.[0];
        if (!f) return;
        setImgError('');
        try {
            const url = await resizeImage(f);
            setForm((cur) => ({ ...cur, image: url }));
            setFile(f);
        } catch (err) {
            setImgError(err.message);
        }
        e.target.value = '';
    };

    const pickGalleryImages = (e) => {
        const picked = Array.from(e.target.files || []);
        if (picked.length > 0) {
            setExtraFiles((prev) => [...prev, ...picked].slice(0, 10));
        }
        e.target.value = '';
    };

    if (isEdit && !existing) {
        return (
            <AdminLayout title="Produk tidak ditemukan">
                <p>Produk tidak ditemukan. <Link href="/admin/produk" className="font-bold text-brand-orange">Kembali ke daftar</Link></p>
            </AdminLayout>
        );
    }

    const submit = (e) => {
        e.preventDefault();
        const others = all.filter((p) => p.slug !== originalSlug);
        const errs = validate(form, slug, others);
        setErrors(errs);
        if (Object.keys(errs).length) {
            document.getElementById(`f-${Object.keys(errs)[0]}`)?.focus();
            return;
        }
        const product = toProduct(form, slug);
        setSaving(true);

        if (backend) {
            const body = {
                ...product,
                is_featured: product.is_featured ? 1 : 0,
                specs: JSON.stringify(product.specs),
                image: file ?? product.image,
                ...(extraFiles.length ? { images: extraFiles } : {}),
                ...(deleteImageIds.length ? { delete_image_ids: deleteImageIds } : {}),
            };
            const opts = { forceFormData: true, onError: (er) => setErrors(er), onFinish: () => setSaving(false) };
            if (isEdit) router.post(`/admin/produk/${originalSlug}`, { ...body, _method: 'put' }, opts);
            else router.post('/admin/produk', body, opts);
            return;
        }

        const next = isEdit ? all.map((p) => (p.slug === originalSlug ? product : p)) : [product, ...all];
        const res = saveProducts(next);
        if (!res.ok) { setSaving(false); setImgError(res.error); return; }
        try { sessionStorage.setItem('jian.flash', `Produk ${product.model} berhasil ${isEdit ? 'diperbarui' : 'ditambahkan'}.`); } catch { /* abaikan */ }
        router.visit('/admin/produk');
    };

    return (
        <AdminLayout title={isEdit ? `Edit ${existing.model}` : 'Tambah Produk'}>
            <nav aria-label="Breadcrumb" className="font-heading text-sm font-bold"><Link href="/admin/produk">Produk</Link> &gt; {isEdit ? 'Edit' : 'Tambah'}</nav>
            <h1 className="mt-2 font-heading text-3xl font-extrabold">{isEdit ? `Edit ${existing.model}` : 'Tambah Produk'}</h1>

            <form onSubmit={submit} noValidate className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
                <div className="space-y-5 rounded-2xl bg-white p-5 shadow sm:p-6">
                    <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                            <Label htmlFor="f-model">Model</Label>
                            <input id="f-model" value={form.model} onChange={set('model')} aria-invalid={!!errors.model} aria-describedby="e-model" className={field} placeholder="mis. HT7-T8" />
                            <Err id="e-model" msg={errors.model} />
                        </div>
                        <div>
                            <Label htmlFor="f-slug" hint="(alamat halaman)">Slug</Label>
                            <input id="f-slug" value={slug} onChange={(e) => { setSlugTouched(true); setSlug(slugify(e.target.value)); }} aria-invalid={!!errors.slug} aria-describedby="e-slug" className={field} />
                            <Err id="e-slug" msg={errors.slug} />
                            {slug && <p className="mt-1 text-xs text-brand-muted">/produk/{slug}</p>}
                        </div>
                    </div>
                    <div>
                        <Label htmlFor="f-name">Nama produk</Label>
                        <input id="f-name" value={form.name} onChange={set('name')} aria-invalid={!!errors.name} aria-describedby="e-name" className={field} placeholder="mis. CNC Nesting Machine" />
                        <Err id="e-name" msg={errors.name} />
                    </div>
                    <div>
                        <Label htmlFor="f-category" hint="(pilih yang ada atau ketik kategori baru)">Kategori</Label>
                        <input id="f-category" list="kategori-list" value={form.category} onChange={set('category')} aria-invalid={!!errors.category} aria-describedby="e-category" className={field} />
                        <datalist id="kategori-list">{categories.map((c) => <option key={c} value={c} />)}</datalist>
                        <Err id="e-category" msg={errors.category} />
                    </div>
                    <div>
                        <Label htmlFor="f-business_scale" hint="(opsional)">Skala usaha</Label>
                        <select id="f-business_scale" value={form.business_scale} onChange={set('business_scale')} className={field}>
                            <option value="">Belum ditentukan</option>
                            {BUSINESS_SCALES.map((s) => <option key={s.value} value={s.value}>{s.id}</option>)}
                        </select>
                        <Err msg={errors.business_scale} />
                    </div>
                    <div>
                        <Label htmlFor="f-desc" hint="(opsional)">Deskripsi</Label>
                        <textarea id="f-desc" rows="4" value={form.desc} onChange={set('desc')} className={field} />
                    </div>

                    <fieldset>
                        <legend className="mb-1 font-heading text-sm font-bold">Spesifikasi <span className="font-normal text-brand-muted">(parameter dan nilai)</span></legend>
                        <div id="f-specs" tabIndex={-1} className="space-y-2">
                            {form.specs.map((s, i) => (
                                <div key={i} className="grid grid-cols-[1fr_1fr_auto] gap-2">
                                    <input aria-label={`Parameter ${i + 1}`} value={s.key} onChange={setSpec(i, 'key')} placeholder="Spindle power" className={field} />
                                    <input aria-label={`Nilai ${i + 1}`} value={s.value} onChange={setSpec(i, 'value')} placeholder="15 kW" className={field} />
                                    <button type="button" onClick={() => delSpec(i)} aria-label={`Hapus baris ${i + 1}`} className="rounded-lg bg-neutral-100 px-3 hover:bg-red-50"><X className="h-4 w-4" /></button>
                                </div>
                            ))}
                        </div>
                        <Err msg={errors.specs} />
                        <button type="button" onClick={addSpec} className="mt-3 inline-flex items-center gap-2 font-heading text-sm font-bold text-brand-orange"><Plus className="h-4 w-4" /> Tambah baris</button>
                    </fieldset>
                </div>

                <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
                    <div className="rounded-2xl bg-white p-5 shadow space-y-4">
                        <Label htmlFor="f-image">Foto produk utama</Label>
                        <div className="grid aspect-[4/3] place-items-center overflow-hidden rounded-xl bg-neutral-50">
                            {form.image ? <img src={form.image} alt="Pratinjau foto produk" className="h-full w-full object-contain" /> : <ImagePlus className="h-10 w-10 text-neutral-300" aria-hidden="true" />}
                        </div>
                        <input ref={fileRef} id="f-image" type="file" accept="image/jpeg,image/png,image/webp" onChange={pickImage} aria-describedby="e-image" className="sr-only" />
                        <button type="button" onClick={() => fileRef.current?.click()} className="w-full rounded-lg bg-neutral-100 px-4 py-2 font-heading text-sm font-bold hover:bg-brand-orange/10">{form.image ? 'Ganti foto utama' : 'Unggah foto utama'}</button>
                        <p className="text-xs text-brand-muted">JPG/PNG/WebP, maks. 8 MB. Pakai foto mesin yang bersih, jangan potongan halaman katalog.</p>
                        <Err id="e-image" msg={errors.image || imgError} />

                        {backend && (
                            <div className="border-t border-neutral-100 pt-4">
                                <Label htmlFor="f-gallery" hint="(opsional, maks. 10 foto)">Foto tambahan</Label>
                                <input ref={galleryRef} id="f-gallery" type="file" multiple accept="image/jpeg,image/png,image/webp" onChange={pickGalleryImages} className="sr-only" />
                                <button type="button" onClick={() => galleryRef.current?.click()} className="w-full rounded-lg bg-neutral-100 px-3 py-2 font-heading text-xs font-bold hover:bg-brand-orange/10">Tambah foto galeri</button>
                                {(galleryItems.length > 0 || extraFiles.length > 0) && (
                                    <div className="mt-3 grid grid-cols-3 gap-2">
                                        {galleryItems.map((img) => (
                                            <div key={img.id} className="relative overflow-hidden rounded-lg bg-neutral-50 aspect-square">
                                                <img src={img.url} alt="" className="h-full w-full object-cover" />
                                                <button type="button" onClick={() => setDeleteImageIds((prev) => [...prev, img.id])} aria-label="Hapus foto galeri" className="absolute right-1 top-1 rounded-full bg-black/70 p-0.5 text-white"><X className="h-3 w-3" /></button>
                                            </div>
                                        ))}
                                        {extraFiles.map((ef, idx) => (
                                            <div key={`${ef.name}-${idx}`} className="relative flex items-center justify-center rounded-lg border border-dashed border-brand-orange/50 bg-orange-50/50 p-1 text-center text-[10px] font-heading aspect-square">
                                                <span className="line-clamp-2 break-all">{ef.name}</span>
                                                <button type="button" onClick={() => setExtraFiles((prev) => prev.filter((_, j) => j !== idx))} aria-label="Batalkan foto" className="absolute right-1 top-1 rounded-full bg-black/70 p-0.5 text-white"><X className="h-3 w-3" /></button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                                <Err msg={errors.images || errors['images.0']} />
                            </div>
                        )}
                    </div>

                    {backend && (
                        <div className="rounded-2xl bg-white p-5 shadow space-y-4">
                            <div>
                                <Label htmlFor="f-status">Status publikasi</Label>
                                <select id="f-status" value={form.status} onChange={set('status')} className={field}>
                                    <option value="published">Dipublikasikan</option>
                                    <option value="draft">Draft (sembunyikan)</option>
                                    <option value="archived">Diarsipkan</option>
                                </select>
                                <Err msg={errors.status} />
                            </div>
                            <label className="flex items-center gap-2.5 font-heading text-sm font-bold cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={Boolean(form.is_featured)}
                                    onChange={(e) => setForm((f) => ({ ...f, is_featured: e.target.checked }))}
                                    className="h-4 w-4 rounded border-neutral-300 accent-brand-orange"
                                />
                                <span>Tampilkan di Produk Unggulan Beranda</span>
                            </label>
                        </div>
                    )}
                    <div className="flex gap-3">
                        <button disabled={saving} className="jian-btn-gradient flex-1 rounded-lg px-5 py-3 font-heading font-bold text-white disabled:opacity-60">{saving ? 'Menyimpan...' : 'Simpan'}</button>
                        <Link href="/admin/produk" className="rounded-lg bg-white px-5 py-3 font-heading font-bold shadow">Batal</Link>
                    </div>
                </aside>
            </form>
        </AdminLayout>
    );
}
