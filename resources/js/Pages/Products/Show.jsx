import { useEffect, useMemo, useState } from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import MainLayout from '../../Layouts/MainLayout';
import ProductImage from '../../Components/Common/ProductImage';
import WhatsAppIcon from '../../Components/Common/WhatsAppIcon';
import { findProduct } from '../../data/catalog';
import { loadProducts } from '../../data/productStore';
import { buildQuickWhatsAppUrl } from '../../utils/whatsapp';
import { useLang } from '../../i18n/LanguageContext';
import { localizeProduct } from '../../i18n/productText';

export default function Show({ product }) {
    const { lang, t } = useLang();
    const slug = usePage().url.split('?')[0].split('/').pop();
    const base = product ?? findProduct(loadProducts(), slug);
    const p = useMemo(() => localizeProduct(base, lang), [base, lang]);

    // Carousel: memakai `images` bila ada (beberapa foto), kalau tidak satu `image`.
    const images = base?.images?.length ? base.images : [base?.image];
    const [idx, setIdx] = useState(0);
    useEffect(() => setIdx(0), [slug]);
    const multi = images.length > 1;
    const go = (d) => setIdx((i) => (i + d + images.length) % images.length);

    const specs = Object.entries(p?.specs ?? {});

    return (
        <MainLayout>
            <Head title={p ? `${p.model} — ${p.name}` : t('show.notFound')} />
            <section className="mx-auto max-w-[1348px] px-3 pt-36 sm:px-6 pb-20">
                <Link href="/produk" aria-label={t('show.back')} className="inline-flex rounded-full p-1 hover:text-brand-orange"><ArrowLeft className="size-6" /></Link>
                <nav aria-label={t('show.breadcrumb')} className="mt-1 font-heading text-sm font-bold">
                    <Link href="/">{t('show.home')}</Link> &gt; <Link href="/produk">{t('products.title')}</Link> &gt; {p?.model}
                </nav>
                {!p ? <h1 className="mt-6 text-2xl">{t('show.notFound')}</h1> : (
                    <>
                        <div className="mt-4 grid gap-10 md:grid-cols-2">
                            <div>
                                <div className="relative">
                                    <ProductImage key={images[idx]} src={images[idx]} alt={`${p.model} ${p.name}`} loading="eager" className="aspect-[4/3] w-full rounded-xl bg-white object-contain" />
                                    {multi && (
                                        <>
                                            <button type="button" onClick={() => go(-1)} aria-label={t('show.prevPhoto')} className="absolute left-2 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-white/90 shadow"><ChevronLeft className="size-5" /></button>
                                            <button type="button" onClick={() => go(1)} aria-label={t('show.nextPhoto')} className="absolute right-2 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-white/90 shadow"><ChevronRight className="size-5" /></button>
                                        </>
                                    )}
                                </div>
                                {multi && (
                                    <div className="mt-3 flex gap-2 overflow-x-auto">
                                        {images.map((src, i) => (
                                            <button key={src} type="button" onClick={() => setIdx(i)} aria-label={t('show.photo', { n: i + 1 })} aria-current={i === idx} className={`size-16 shrink-0 overflow-hidden rounded-lg bg-white ring-2 ${i === idx ? 'ring-brand-orange' : 'ring-transparent'}`}>
                                                <img src={src} alt="" loading="lazy" className="size-full object-cover" />
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                            <div>
                                <h1 className="border-b-2 border-brand-orange pb-2 font-heading text-4xl font-extrabold">{p.model}</h1>
                                <p className="mt-3">{p.name}</p>
                                <a href={buildQuickWhatsAppUrl(t('show.wa', { model: p.model, name: p.name }))} target="_blank" rel="noopener noreferrer" className="jian-btn-gradient mt-4 inline-flex items-center gap-2 rounded-[10px] px-5 py-2 font-heading font-bold text-white">
                                    <WhatsAppIcon className="size-4" />{t('show.cta')}
                                </a>
                                <details open className="mt-4 border-b border-brand-orange pb-3">
                                    <summary className="cursor-pointer font-heading font-bold">{t('show.details')}</summary>
                                    <p className="mt-2">{p.desc || t('show.descFallback', { name: p.name, category: p.category })}</p>
                                </details>
                            </div>
                        </div>
                        <h2 className="mt-14 text-center font-heading text-3xl font-extrabold">{t('show.specs')}</h2>
                        {specs.length === 0 ? <p className="mt-4 text-center">{t('show.specsNone')}</p> : (
                            <div className="mt-6 overflow-x-auto rounded-xl shadow-md">
                                <table className="w-full text-left">
                                    <thead className="bg-gradient-to-r from-brand-orange to-brand-orange-mid font-heading text-white"><tr><th className="p-4">{t('show.param')}</th><th className="p-4">{t('show.value')}</th></tr></thead>
                                    <tbody>{specs.map(([k, v]) => <tr key={k} className="odd:bg-white even:bg-orange-50"><td className="p-3">{k}</td><td className="p-3">{v}</td></tr>)}</tbody>
                                </table>
                            </div>
                        )}
                    </>
                )}
            </section>
        </MainLayout>
    );
}
