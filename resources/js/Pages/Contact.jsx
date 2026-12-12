import { useEffect, useState } from 'react';
import { Head, usePage } from '@inertiajs/react';
import MainLayout from '../Layouts/MainLayout';
import { buildConsultationWhatsAppUrl, buildQuickWhatsAppUrl } from '../utils/whatsapp';

const PENDING = 'Menunggu konfirmasi.';
const ADDRESS = 'Jl. Raya Semarang–Demak KM 5,5 No. 569, Genuk, Kota Semarang';
const FIELDS = [['firstName', 'Nama lengkap'], ['phone', 'Nomor WhatsApp'], ['businessType', 'Jenis usaha'], ['topic', 'Topik kebutuhan']];
const GALLERY = { 'Foto Instalasi': [['factory-jian', 'Pabrik JIAN'], ['hero-workshop', 'Workshop']], 'Hasil Potongan': [], 'Kegiatan Pelatihan': [] };
const input = 'w-full rounded-lg border border-neutral-300 bg-white px-4 py-3';

export default function Contact() {
    const [form, setForm] = useState({});
    const [tab, setTab] = useState('Foto Instalasi');
    const url = usePage().url;
    // /galeri memakai halaman yang sama dengan /kontak: langsung gulir ke bagian Galeri.
    useEffect(() => {
        if (url.split('?')[0] === '/galeri') document.getElementById('galeri')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, [url]);
    const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });
    const submit = (e) => {
        e.preventDefault();
        window.open(buildConsultationWhatsAppUrl({ ...form, machineNeed: [form.topic, form.machineNeed].filter(Boolean).join(' - ') }), '_blank', 'noopener,noreferrer');
    };

    return (
        <MainLayout>
            <Head title="Kontak & Galeri — PT JIAN MACHINERY INDONESIA" />
            <section className="mx-auto grid max-w-6xl gap-8 px-5 pt-36 pb-16 md:grid-cols-[1fr_2fr]">
                <h1 className="font-heading text-5xl font-extrabold">Kontak</h1>
                <ol className="min-w-0 space-y-3 rounded-2xl bg-white/70 p-5 shadow-md">
                    {[
                        ['Formulir', (
                            <form onSubmit={submit} className="grid gap-3 sm:grid-cols-2">
                                {FIELDS.map(([k, label]) => <input key={k} required={k === 'firstName' || k === 'phone'} aria-label={label} placeholder={label} onChange={set(k)} className={input} />)}
                                <textarea rows="4" aria-label="Detail kebutuhan mesin" placeholder="Detail kebutuhan mesin / pertanyaan" onChange={set('machineNeed')} className={`${input} sm:col-span-2`} />
                                <button className="justify-self-end rounded-md bg-brand-orange px-10 py-2 font-bold text-white sm:col-span-2">Kirim</button>
                            </form>
                        )],
                        ['WhatsApp', '081252259862 / 08112917136'],
                        ['Email', 'jianmachine.trade23@gmail.com'],
                        ['Alamat Lengkap', ADDRESS],
                        ['Peta', <iframe title="Peta lokasi" loading="lazy" className="h-56 w-full border-0" src={`https://www.google.com/maps?q=${encodeURIComponent(ADDRESS)}&output=embed`} />],
                        ['Jam Operasional', PENDING],
                        ['Janji Waktu Tanggap', PENDING],
                    ].map(([title, body], i) => (
                        <li key={title}>
                            <details open={i === 0}>
                                <summary className="flex cursor-pointer list-none items-center gap-3 font-heading text-xl font-bold"><span className="grid size-8 place-items-center rounded-full bg-brand-orange text-sm text-white">{i + 1}</span>{title}</summary>
                                <div className="mt-3 break-words pl-11">{body}</div>
                            </details>
                        </li>
                    ))}
                </ol>
            </section>
            <section id="galeri" className="mx-auto max-w-6xl scroll-mt-32 px-5 pb-16">
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-neutral-200 p-5">
                    <h2 className="font-heading text-3xl font-extrabold">Galeri</h2>
                    <div className="flex flex-wrap gap-3">
                        {Object.keys(GALLERY).map((t) => <button key={t} onClick={() => setTab(t)} aria-pressed={tab === t} className={`rounded-xl px-4 py-3 font-heading font-bold shadow ${tab === t ? 'bg-gradient-to-r from-brand-orange to-brand-orange-mid text-white' : 'bg-white'}`}>{t}</button>)}
                    </div>
                </div>
                {GALLERY[tab].length === 0 && <p className="mt-6">Foto {tab.toLowerCase()} belum tersedia.</p>}
                <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {GALLERY[tab].map(([file, caption]) => (
                        <figure key={file} className="overflow-hidden rounded-xl bg-white shadow"><img src={`/images/${file}.jpg`} alt={caption} loading="lazy" className="aspect-[4/3] w-full object-cover" /><figcaption className="p-3 font-heading font-bold">{caption}</figcaption></figure>
                    ))}
                </div>
                <h2 className="mt-12 text-center font-heading text-3xl font-extrabold">Unduhan</h2>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    {['Katalog Produk', 'Company Profile'].map((doc) => (
                        <div key={doc} className="rounded-xl bg-white p-5 shadow"><h3 className="font-heading text-lg font-bold">{doc}</h3><a href={buildQuickWhatsAppUrl(`Halo PT JIAN, saya ingin meminta ${doc} (PDF).`)} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block rounded-md bg-brand-orange px-6 py-2 font-heading font-bold text-white">Minta {doc}</a></div>
                    ))}
                </div>
            </section>
        </MainLayout>
    );
}
