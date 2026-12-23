import { useEffect, useMemo, useRef, useState } from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import MainLayout from '../../Layouts/MainLayout';
import ProductImage from '../../Components/Common/ProductImage';
import { categoriesOf } from '../../data/catalog';
import { loadProducts } from '../../data/productStore';
import { useLang } from '../../i18n/LanguageContext';
import { localizeCategory, localizeProduct } from '../../i18n/productText';

const PER_PAGE = 12;
const ALL = 'Semua'; // nilai internal "semua kategori" (sama dengan categoriesOf)

export default function Index({
    products: provided,
    categories: serverCategories,
    meta: initialMeta,
    filters: initialFilters,
}) {
    const { lang, t } = useLang();
    const backend = usePage()?.props?.backend === true;

    const [query, setQuery] = useState(initialFilters?.q ?? '');
    const [category, setCategory] = useState(initialFilters?.category || ALL);
    const [sort, setSort] = useState(initialFilters?.sort || 'sort_order');
    const [page, setPage] = useState(initialMeta?.current_page ?? 1);

    // State khusus integrasi REST API (/api/v1/products) saat terhubung backend
    const [apiProducts, setApiProducts] = useState(provided ?? []);
    const [apiMeta, setApiMeta] = useState(
        initialMeta ?? { current_page: 1, last_page: 1, total: provided?.length ?? 0, per_page: PER_PAGE }
    );
    const [loading, setLoading] = useState(false);
    const [apiError, setApiError] = useState('');
    const isFirstRender = useRef(true);

    useEffect(() => {
        if (!backend) return undefined;
        // Render pertama sudah membawa data SSR/Inertia dari backend.
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return undefined;
        }

        const controller = new AbortController();
        const timer = setTimeout(async () => {
            setLoading(true);
            setApiError('');
            try {
                const params = new URLSearchParams();
                if (query.trim()) params.set('q', query.trim());
                if (category && category !== ALL) params.set('category', category);
                if (sort && sort !== 'sort_order') params.set('sort', sort);
                params.set('page', String(page));
                params.set('per_page', String(PER_PAGE));

                const res = await fetch(`/api/v1/products?${params.toString()}`, {
                    headers: { Accept: 'application/json' },
                    signal: controller.signal,
                });
                if (!res.ok) {
                    throw new Error('Gagal memuat katalog produk dari server.');
                }
                const json = await res.json();
                setApiProducts(Array.isArray(json.data) ? json.data : []);
                if (json.meta) {
                    setApiMeta(json.meta);
                }

                // Sinkronkan URL query agar mudah dibagikan / di-refresh
                const urlParams = new URLSearchParams();
                if (query.trim()) urlParams.set('q', query.trim());
                if (category && category !== ALL) urlParams.set('category', category);
                if (sort && sort !== 'sort_order') urlParams.set('sort', sort);
                if (page > 1) urlParams.set('page', String(page));
                const nextUrl = urlParams.toString() ? `/produk?${urlParams.toString()}` : '/produk';
                window.history.replaceState({}, '', nextUrl);
            } catch (err) {
                if (err.name !== 'AbortError') {
                    setApiError(err.message || 'Terjadi kesalahan saat memuat produk.');
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }, 250);

        return () => {
            clearTimeout(timer);
            controller.abort();
        };
    }, [backend, query, category, sort, page]);

    const raw = useMemo(() => (backend ? apiProducts : (provided ?? loadProducts())), [backend, apiProducts, provided]);
    const products = useMemo(() => raw.map((p) => localizeProduct(p, lang)), [raw, lang]);
    const categories = useMemo(() => {
        if (Array.isArray(serverCategories) && serverCategories.length > 0) {
            const names = serverCategories
                .map((c) => (typeof c === 'string' ? c : c?.name ?? ''))
                .filter(Boolean);
            return [ALL, ...names];
        }
        return categoriesOf(raw);
    }, [serverCategories, raw]);

    // Filter client-side hanya dipakai pada mode preview standalone (tanpa backend).
    const q = query.trim().toLowerCase();
    const list = backend
        ? products
        : products.filter((p, i) => (category === ALL || raw[i].category === category) && `${p.model} ${p.name}`.toLowerCase().includes(q));
    const visibleItems = backend ? list : list.slice((page - 1) * PER_PAGE, page * PER_PAGE);
    const pages = backend ? (apiMeta?.last_page ?? 1) : Math.ceil(list.length / PER_PAGE);
    const currentPage = backend ? (apiMeta?.current_page ?? page) : page;
    const pill = (on) => `rounded-full px-4 py-2 font-heading text-sm font-bold shadow ${on ? 'jian-btn-gradient text-white' : 'bg-white'}`;

    return (
        <MainLayout>
            <Head title={`${t('products.title')} — PT JIAN MACHINERY INDONESIA`} />
            <section className="mx-auto max-w-[1348px] px-3 pt-36 sm:px-6 pb-20">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <h1 className="font-heading text-5xl font-extrabold">{t('products.title')}</h1>
                    <div className="flex w-full flex-wrap items-center gap-3 sm:w-auto">
                        <input type="search" value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} aria-label={t('products.searchLabel')} placeholder={t('products.searchPlaceholder')} className="w-full rounded-full bg-white px-5 py-3 shadow sm:w-72" />
                        {backend && (
                            <select
                                value={sort}
                                onChange={(e) => { setSort(e.target.value); setPage(1); }}
                                aria-label={lang === 'en' ? 'Sort products' : 'Urutkan produk'}
                                className="rounded-full bg-white px-4 py-3 font-heading text-sm font-bold shadow focus:outline-none focus:ring-2 focus:ring-[#E15616]/30"
                            >
                                <option value="sort_order">{lang === 'en' ? 'Default Order' : 'Urutan Default'}</option>
                                <option value="newest">{lang === 'en' ? 'Newest' : 'Terbaru'}</option>
                                <option value="model_asc">{lang === 'en' ? 'Model A–Z' : 'Model A–Z'}</option>
                                <option value="name_asc">{lang === 'en' ? 'Name A–Z' : 'Nama A–Z'}</option>
                            </select>
                        )}
                    </div>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                    {categories.map((c) => (
                        <button key={c} onClick={() => { setCategory(c); setPage(1); }} aria-pressed={category === c} className={pill(category === c)}>
                            {c === ALL ? t('products.all') : localizeCategory(c, lang)}
                        </button>
                    ))}
                </div>
                {apiError && <p role="alert" className="mt-6 rounded-lg bg-red-50 px-4 py-3 font-heading text-sm font-bold text-red-700">{apiError}</p>}
                {!loading && visibleItems.length === 0 && !apiError && <p className="mt-10">{t('products.none')}</p>}
                <div className={`mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 transition-opacity ${loading ? 'opacity-60' : 'opacity-100'}`}>
                    {visibleItems.map((p) => (
                        <article key={p.slug} className="flex flex-col jian-glass-card rounded-[30px] p-4">
                            <ProductImage src={p.image} alt={`${p.model} ${p.name}`} className="aspect-[4/3] w-full rounded-lg bg-white object-contain" />
                            <h2 className="mt-3 font-heading text-lg font-bold">{p.model}</h2>
                            <div className="flex-1 text-sm">
                                {p.name !== p.model && <p>{p.name}</p>}
                                {p.desc && <p className="mt-1 line-clamp-3 text-brand-muted">{p.desc}</p>}
                            </div>
                            <Link href={`/produk/${p.slug}`} className="jian-btn-gradient mt-4 self-end rounded-[10px] px-4 py-2 font-heading text-sm font-bold text-white">{t('products.viewDetail')}</Link>
                        </article>
                    ))}
                </div>
                {pages > 1 && (
                    <nav aria-label={t('products.pagination')} className="mt-8 flex items-center justify-center gap-4">
                        <button onClick={() => setPage(Math.max(1, currentPage - 1))} disabled={currentPage <= 1 || loading} aria-label={t('products.prev')} className={`${pill(false)} disabled:opacity-40`}>&lt;</button>
                        <span className="font-heading font-bold">{currentPage} / {pages}</span>
                        <button onClick={() => setPage(Math.min(pages, currentPage + 1))} disabled={currentPage >= pages || loading} aria-label={t('products.next')} className={`${pill(false)} disabled:opacity-40`}>&gt;</button>
                    </nav>
                )}
            </section>
        </MainLayout>
    );
}
