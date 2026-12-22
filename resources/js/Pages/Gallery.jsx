import { useState } from 'react';
import { Head } from '@inertiajs/react';
import { Camera } from 'lucide-react';
import MainLayout from '../Layouts/MainLayout';
import { useLang } from '../i18n/LanguageContext';
import { buildQuickWhatsAppUrl } from '../utils/whatsapp';

// Foto asli dari client belum ada (17-18 Des 2026). Kategori yang kosong menampilkan keterangan "belum tersedia".
// Isi `photos` dengan { file: 'nama-file-tanpa-ekstensi', caption: 'kunci i18n' } saat foto sudah ada di public/images.
const TABS = [
    { id: 'install', label: 'gallery.tab.install', thumb: 'factory-jian', photos: [{ file: 'factory-jian', caption: 'gallery.caption.factory' }, { file: 'hero-workshop', caption: 'gallery.caption.workshop' }] },
    { id: 'cuts', label: 'gallery.tab.cuts', thumb: 'cnc-machine', photos: [] },
    { id: 'training', label: 'gallery.tab.training', thumb: 'hero-workshop', photos: [] },
];
const DOWNLOADS = ['catalog', 'profile'];

export default function Gallery() {
    const { t } = useLang();
    const [tab, setTab] = useState(TABS[0].id);
    const current = TABS.find((x) => x.id === tab);

    return (
        <MainLayout>
            <Head title={`${t('gallery.title')} — PT JIAN MACHINERY INDONESIA`} />
            <section className="mx-auto max-w-[1348px] px-3 pt-36 sm:px-6 pb-16">
                <div className="flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-neutral-200 p-5">
                    <h1 className="font-heading text-4xl font-extrabold sm:text-5xl">{t('gallery.title')}</h1>
                    <div role="group" className="grid w-full grid-cols-3 gap-3 sm:w-auto">
                        {TABS.map((x) => (
                            <button key={x.id} type="button" onClick={() => setTab(x.id)} aria-pressed={tab === x.id} className={`flex flex-col gap-2 rounded-xl p-3 text-left font-heading text-sm font-bold shadow sm:w-36 sm:text-base ${tab === x.id ? 'jian-btn-gradient text-white' : 'bg-white'}`}>
                                <span>{t(x.label)}</span>
                                <img src={`/images/${x.thumb}.jpg`} alt="" aria-hidden="true" loading="lazy" className="hidden aspect-[3/2] w-full rounded-md object-cover sm:block" />
                            </button>
                        ))}
                    </div>
                </div>

                {current.photos.length === 0 ? (
                    <div className="mt-8 flex flex-col items-center gap-3 rounded-2xl bg-white/70 p-10 text-center shadow">
                        <Camera className="size-10 text-brand-placeholder" aria-hidden="true" />
                        <p>{t('gallery.empty')}</p>
                    </div>
                ) : (
                    <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {current.photos.map(({ file, caption }) => (
                            <figure key={file} className="jian-glass-card overflow-hidden rounded-[20px]">
                                <img src={`/images/${file}.jpg`} alt={t(caption)} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                                <figcaption className="p-3 font-heading font-bold">{t(caption)}</figcaption>
                            </figure>
                        ))}
                    </div>
                )}

                <h2 className="mt-14 text-center font-heading text-3xl font-extrabold">{t('gallery.downloads')}</h2>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    {DOWNLOADS.map((d) => (
                        <div key={d} className="jian-glass-card rounded-[20px] p-5">
                            <h3 className="font-heading text-lg font-bold">{t(`gallery.${d}`)}</h3>
                            <p className="mt-1 text-sm">{t(`gallery.${d}.desc`)}</p>
                            <a href={buildQuickWhatsAppUrl(t(`gallery.${d}.wa`))} target="_blank" rel="noopener noreferrer" className="jian-btn-gradient mt-4 inline-block rounded-[10px] px-6 py-2 font-heading font-bold text-white">{t(`gallery.${d}.btn`)}</a>
                        </div>
                    ))}
                </div>
            </section>
        </MainLayout>
    );
}
