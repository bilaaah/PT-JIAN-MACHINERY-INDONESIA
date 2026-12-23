import { useMemo, useState } from 'react';
import { Link, router, usePage } from '@inertiajs/react';
import { Download, Pencil, Plus, RotateCcw, Trash2 } from 'lucide-react';
import AdminLayout from '../../../Layouts/AdminLayout';
import ConfirmDialog from '../../../Components/Admin/ConfirmDialog';
import { categoriesOf } from '../../../data/catalog';
import { isCustomised, loadProducts, resetProducts, saveProducts } from '../../../data/productStore';

const PER_PAGE = 15;
const btn = 'inline-flex items-center gap-2 rounded-lg px-4 py-2 font-heading text-sm font-bold';

export default function Index(props) {
    const pageProps = usePage().props;
    const backend = pageProps.backend === true;
    const flash = pageProps.flash || {};
    const [local, setLocal] = useState(() => (backend ? [] : loadProducts()));
    const products = backend ? props.products ?? [] : local;
    const [query, setQuery] = useState('');
    const [category, setCategory] = useState('Semua');
    const [page, setPage] = useState(1);
    const [toDelete, setToDelete] = useState(null);
    const [busy, setBusy] = useState(false);
    const [notice, setNotice] = useState(() => {
        try { const f = sessionStorage.getItem('jian.flash'); sessionStorage.removeItem('jian.flash'); return f; } catch { return null; }
    });
    const activeNotice = flash.success || notice;
    const activeError = flash.error || null;

    const cats = useMemo(() => categoriesOf(products), [products]);
    const q = query.trim().toLowerCase();
    const list = products.filter((p) => (category === 'Semua' || p.category === category) && `${p.model} ${p.name} ${p.slug}`.toLowerCase().includes(q));
    const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
    const current = Math.min(page, pages);

    const remove = () => {
        setBusy(true);
        if (backend) {
            router.delete(`/admin/produk/${toDelete.slug}`, { preserveScroll: true, onFinish: () => { setBusy(false); setToDelete(null); } });
            return;
        }
        const next = local.filter((p) => p.slug !== toDelete.slug);
        const res = saveProducts(next);
        if (res.ok) { setLocal(next); setNotice(`Produk ${toDelete.model} dihapus.`); }
        else setNotice(res.error);
        setBusy(false);
        setToDelete(null);
    };

    const exportJson = () => {
        const url = URL.createObjectURL(new Blob([JSON.stringify(products, null, 2)], { type: 'application/json' }));
        const a = Object.assign(document.createElement('a'), { href: url, download: 'produk-jian.json' });
        a.click();
        URL.revokeObjectURL(url);
    };

    return (
        <AdminLayout title="Produk">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h1 className="font-heading text-3xl font-extrabold">Produk</h1>
                    <p className="text-sm text-brand-muted">{products.length} produk terdaftar</p>
                </div>
                <div className="flex flex-wrap gap-2">
                    <button type="button" onClick={exportJson} className={`${btn} bg-white shadow`}><Download className="h-4 w-4" /> Ekspor JSON</button>
                    {!backend && isCustomised() && (
                        <button type="button" onClick={() => { setLocal(resetProducts()); setNotice('Data dikembalikan ke katalog bawaan.'); }} className={`${btn} bg-white shadow`}><RotateCcw className="h-4 w-4" /> Reset data demo</button>
                    )}
                    <Link href="/admin/produk/tambah" className={`${btn} jian-btn-gradient text-white`}><Plus className="h-4 w-4" /> Tambah Produk</Link>
                </div>
            </div>

            {activeNotice && <p role="status" className="mt-4 rounded-lg bg-emerald-50 px-4 py-3 font-heading text-sm font-bold text-emerald-800">{activeNotice}</p>}
            {activeError && <p role="alert" className="mt-4 rounded-lg bg-red-50 px-4 py-3 font-heading text-sm font-bold text-red-700">{activeError}</p>}

            <div className="mt-5 flex flex-wrap gap-3">
                <input type="search" value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} aria-label="Cari produk" placeholder="Cari model / nama / slug..." className="w-full rounded-lg border border-neutral-300 bg-white px-4 py-2.5 sm:w-80" />
                <select value={category} onChange={(e) => { setCategory(e.target.value); setPage(1); }} aria-label="Filter kategori" className="w-full rounded-lg border border-neutral-300 bg-white px-4 py-2.5 sm:w-64">
                    {cats.map((c) => <option key={c}>{c}</option>)}
                </select>
            </div>

            <div className="mt-5 overflow-x-auto rounded-2xl bg-white shadow">
                <table className="w-full text-left">
                    <thead className="bg-neutral-100 font-heading text-sm">
                        <tr><th className="p-3"><span className="sr-only">Foto</span></th><th className="p-3">Model</th><th className="hidden p-3 md:table-cell">Nama</th><th className="hidden p-3 sm:table-cell">Kategori</th>{backend && <th className="hidden p-3 lg:table-cell">Status</th>}<th className="p-3 text-right">Aksi</th></tr>
                    </thead>
                    <tbody>
                        {list.slice((current - 1) * PER_PAGE, current * PER_PAGE).map((p) => (
                            <tr key={p.slug} className="border-t border-neutral-100">
                                <td className="p-3"><img src={p.image} alt="" loading="lazy" className="h-12 w-16 rounded bg-neutral-50 object-contain" /></td>
                                <td className="break-words p-3 font-heading font-bold">{p.model}</td>
                                <td className="hidden p-3 text-sm md:table-cell">{p.name}</td>
                                <td className="hidden p-3 text-sm sm:table-cell">{p.category}</td>
                                {backend && (
                                    <td className="hidden p-3 text-xs lg:table-cell">
                                        <span className={`inline-block rounded-full px-2.5 py-0.5 font-heading font-bold ${
                                            p.status === 'published'
                                                ? 'bg-emerald-100 text-emerald-800'
                                                : p.status === 'archived'
                                                    ? 'bg-neutral-200 text-neutral-700'
                                                    : 'bg-amber-100 text-amber-800'
                                        }`}>
                                            {p.status || 'published'}
                                        </span>
                                        {p.is_featured && (
                                            <span className="ml-1.5 inline-block rounded-full bg-orange-100 px-2 py-0.5 font-heading font-bold text-[#E15616]">
                                                Unggulan
                                            </span>
                                        )}
                                    </td>
                                )}
                                <td className="p-3">
                                    <div className="flex justify-end gap-2">
                                        <Link href={`/admin/produk/${p.slug}/edit`} aria-label={`Edit ${p.model}`} className="rounded-lg bg-neutral-100 p-2 hover:bg-brand-orange/10"><Pencil className="h-4 w-4" /></Link>
                                        <button type="button" onClick={() => setToDelete(p)} aria-label={`Hapus ${p.model}`} className="rounded-lg bg-neutral-100 p-2 text-red-600 hover:bg-red-50"><Trash2 className="h-4 w-4" /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {list.length === 0 && <tr><td colSpan={backend ? 6 : 5} className="p-8 text-center">Tidak ada produk yang cocok.</td></tr>}
                    </tbody>
                </table>
            </div>

            {pages > 1 && (
                <nav aria-label="Halaman" className="mt-6 flex items-center justify-center gap-4 font-heading font-bold">
                    <button onClick={() => setPage(current - 1)} disabled={current === 1} className={`${btn} bg-white shadow disabled:opacity-40`}>Sebelumnya</button>
                    <span>{current} / {pages}</span>
                    <button onClick={() => setPage(current + 1)} disabled={current === pages} className={`${btn} bg-white shadow disabled:opacity-40`}>Berikutnya</button>
                </nav>
            )}

            {toDelete && (
                <ConfirmDialog title="Hapus produk ini?" onCancel={() => setToDelete(null)} onConfirm={remove} busy={busy}>
                    <p><strong>{toDelete.model}</strong> ({toDelete.name}) akan dihapus dari katalog. Tindakan ini tidak bisa dibatalkan.</p>
                </ConfirmDialog>
            )}
        </AdminLayout>
    );
}
