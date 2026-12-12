import { useMemo, useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import MainLayout from '../../Layouts/MainLayout';
import { categoriesOf } from '../../data/catalog';
import { loadProducts } from '../../data/productStore';

const PER_PAGE = 12;

export default function Index({ products: provided }) {
    const products = useMemo(() => provided ?? loadProducts(), [provided]);
    const CATEGORIES = useMemo(() => categoriesOf(products), [products]);
    const [query, setQuery] = useState('');
    const [category, setCategory] = useState('Semua');
    const [page, setPage] = useState(1);
    const q = query.trim().toLowerCase();
    const list = products.filter((p) => (category === 'Semua' || p.category === category) && `${p.model} ${p.name}`.toLowerCase().includes(q));
    const pages = Math.ceil(list.length / PER_PAGE);
    const pill = (on) => `rounded-full px-4 py-2 font-heading text-sm font-bold shadow ${on ? 'bg-gradient-to-r from-brand-orange to-brand-orange-mid text-white' : 'bg-white'}`;

    return (
        <MainLayout>
            <Head title="Produk — PT JIAN MACHINERY INDONESIA" />
            <section className="mx-auto max-w-6xl px-5 pt-36 pb-20">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <h1 className="font-heading text-5xl font-extrabold">Produk</h1>
                    <input type="search" value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} aria-label="Cari produk" placeholder="Cari Produk..." className="w-full rounded-full bg-white px-5 py-3 shadow sm:w-72" />
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                    {CATEGORIES.map((c) => <button key={c} onClick={() => { setCategory(c); setPage(1); }} aria-pressed={category === c} className={pill(category === c)}>{c}</button>)}
                </div>
                {list.length === 0 && <p className="mt-10">Produk tidak ditemukan. Coba kata lain atau pilih Semua.</p>}
                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {list.slice((page - 1) * PER_PAGE, page * PER_PAGE).map((p) => (
                        <article key={p.slug} className="flex flex-col rounded-2xl bg-white/60 p-3 shadow-md">
                            <img src={p.image} alt={p.name} loading="lazy" className="aspect-[4/3] w-full rounded-lg bg-white object-contain" />
                            <h2 className="mt-3 font-heading text-lg font-bold">{p.model}</h2>
                            <p className="flex-1 text-sm">{p.name !== p.model && p.name}</p>
                            <Link href={`/produk/${p.slug}`} className="mt-4 self-end rounded-md bg-gradient-to-r from-brand-orange to-brand-orange-mid px-4 py-2 font-heading text-sm font-bold text-white">Lihat Detail</Link>
                        </article>
                    ))}
                </div>
                {pages > 1 && (
                    <nav aria-label="Halaman" className="mt-8 flex items-center justify-center gap-4">
                        <button onClick={() => setPage(page - 1)} disabled={page === 1} aria-label="Sebelumnya" className={`${pill(false)} disabled:opacity-40`}>&lt;</button>
                        <span className="font-heading font-bold">{page} / {pages}</span>
                        <button onClick={() => setPage(page + 1)} disabled={page === pages} aria-label="Berikutnya" className={`${pill(false)} disabled:opacity-40`}>&gt;</button>
                    </nav>
                )}
            </section>
        </MainLayout>
    );
}
