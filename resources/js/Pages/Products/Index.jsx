import { useMemo, useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import MainLayout from '../../Layouts/MainLayout';
import ProductImage from '../../Components/Common/ProductImage';
import { categoriesOf } from '../../data/catalog';
import { loadProducts } from '../../data/productStore';
import { useLang } from '../../i18n/LanguageContext';
import { localizeCategory, localizeProduct } from '../../i18n/productText';

const PER_PAGE = 12;
const ALL = 'Semua'; // nilai internal "semua kategori" (sama dengan categoriesOf)

export default function Index({ products: provided }) {
    const { lang, t } = useLang();
    const raw = useMemo(() => provided ?? loadProducts(), [provided]);
    const products = useMemo(() => raw.map((p) => localizeProduct(p, lang)), [raw, lang]);
    const categories = useMemo(() => categoriesOf(raw), [raw]);
    const [query, setQuery] = useState('');
    const [category, setCategory] = useState(ALL);
    const [page, setPage] = useState(1);
    const q = query.trim().toLowerCase();
    // Filter memakai kategori asli (stabil saat bahasa berganti); tampilan memakai teks terjemahan.
    const list = products.filter((p, i) => (category === ALL || raw[i].category === category) && `${p.model} ${p.name}`.toLowerCase().includes(q));
    const pages = Math.ceil(list.length / PER_PAGE);
    const pill = (on) => `rounded-full px-4 py-2 font-heading text-sm font-bold shadow ${on ? 'jian-btn-gradient text-white' : 'bg-white'}`;

    return (
        <MainLayout>
            <Head title={`${t('products.title')} — PT JIAN MACHINERY INDONESIA`} />
            <section className="mx-auto max-w-6xl px-5 pt-36 pb-20">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <h1 className="font-heading text-5xl font-extrabold">{t('products.title')}</h1>
                    <input type="search" value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} aria-label={t('products.searchLabel')} placeholder={t('products.searchPlaceholder')} className="w-full rounded-full bg-white px-5 py-3 shadow sm:w-72" />
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                    {categories.map((c) => (
                        <button key={c} onClick={() => { setCategory(c); setPage(1); }} aria-pressed={category === c} className={pill(category === c)}>
                            {c === ALL ? t('products.all') : localizeCategory(c, lang)}
                        </button>
                    ))}
                </div>
                {list.length === 0 && <p className="mt-10">{t('products.none')}</p>}
                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {list.slice((page - 1) * PER_PAGE, page * PER_PAGE).map((p) => (
                        <article key={p.slug} className="flex flex-col rounded-2xl bg-white/60 p-3 shadow-md">
                            <ProductImage src={p.image} alt={`${p.model} ${p.name}`} className="aspect-[4/3] w-full rounded-lg bg-white object-contain" />
                            <h2 className="mt-3 font-heading text-lg font-bold">{p.model}</h2>
                            <p className="flex-1 text-sm">{p.name !== p.model && p.name}</p>
                            <Link href={`/produk/${p.slug}`} className="jian-btn-gradient mt-4 self-end rounded-md px-4 py-2 font-heading text-sm font-bold text-white">{t('products.viewDetail')}</Link>
                        </article>
                    ))}
                </div>
                {pages > 1 && (
                    <nav aria-label={t('products.pagination')} className="mt-8 flex items-center justify-center gap-4">
                        <button onClick={() => setPage(page - 1)} disabled={page === 1} aria-label={t('products.prev')} className={`${pill(false)} disabled:opacity-40`}>&lt;</button>
                        <span className="font-heading font-bold">{page} / {pages}</span>
                        <button onClick={() => setPage(page + 1)} disabled={page === pages} aria-label={t('products.next')} className={`${pill(false)} disabled:opacity-40`}>&gt;</button>
                    </nav>
                )}
            </section>
        </MainLayout>
    );
}
