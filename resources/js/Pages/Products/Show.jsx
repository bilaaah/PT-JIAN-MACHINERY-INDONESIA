import { Head, Link, usePage } from '@inertiajs/react';
import MainLayout from '../../Layouts/MainLayout';
import { findProduct } from '../../data/catalog';
import { loadProducts } from '../../data/productStore';
import { buildQuickWhatsAppUrl } from '../../utils/whatsapp';

export default function Show({ product }) {
    const slug = usePage().url.split('?')[0].split('/').pop();
    const p = product ?? findProduct(loadProducts(), slug);

    return (
        <MainLayout>
            <Head title={p ? `${p.model} — ${p.name}` : 'Produk tidak ditemukan'} />
            <section className="mx-auto max-w-6xl px-5 pt-36 pb-20">
                <nav aria-label="Breadcrumb" className="font-heading text-sm font-bold">
                    <Link href="/">Home</Link> &gt; <Link href="/produk">Produk</Link> &gt; {p?.model}
                </nav>
                {!p ? <h1 className="mt-6 text-2xl">Produk tidak ditemukan.</h1> : (
                    <>
                        <div className="mt-4 grid gap-10 md:grid-cols-2">
                            <img src={p.image} alt={p.name} className="aspect-[4/3] w-full rounded-xl bg-white object-contain" />
                            <div>
                                <h1 className="border-b-2 border-brand-orange pb-2 font-heading text-4xl font-extrabold">{p.model}</h1>
                                <p className="mt-3">{p.name}</p>
                                <a href={buildQuickWhatsAppUrl(`Halo PT JIAN, saya ingin penawaran ${p.model} (${p.name}).`)} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block rounded-md bg-gradient-to-r from-brand-orange to-brand-orange-mid px-5 py-2 font-heading font-bold text-white">Hubungi Kami</a>
                                {[['Detail Produk', p.desc || `${p.name}, kategori ${p.category}.`], ['Paket Pembelian', 'Hubungi kami untuk isi paket dan opsi tambahan.']].map(([t, body]) => (
                                    <details key={t} className="mt-4 border-b border-brand-orange pb-3"><summary className="cursor-pointer font-heading font-bold">{t}</summary><p className="mt-2">{body}</p></details>
                                ))}
                            </div>
                        </div>
                        <h2 className="mt-14 text-center font-heading text-3xl font-extrabold">Spesifikasi</h2>
                        {Object.keys(p.specs).length === 0 ? <p className="mt-4 text-center">Spesifikasi belum tersedia. Silakan hubungi kami.</p> : (
                            <table className="mt-6 w-full overflow-hidden rounded-xl text-left shadow-md">
                                <thead className="bg-gradient-to-r from-brand-orange to-brand-orange-mid font-heading text-white"><tr><th className="p-4">Parameter</th><th className="p-4">Nilai</th></tr></thead>
                                <tbody>{Object.entries(p.specs).map(([k, v]) => <tr key={k} className="odd:bg-white even:bg-orange-50"><td className="p-3">{k}</td><td className="p-3">{v}</td></tr>)}</tbody>
                            </table>
                        )}
                    </>
                )}
            </section>
        </MainLayout>
    );
}
