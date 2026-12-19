import { Head } from '@inertiajs/react';
import { Cog, GraduationCap, SlidersHorizontal, Wrench } from 'lucide-react';
import MainLayout from '../Layouts/MainLayout';
import SectionHeading from '../Components/Common/SectionHeading';
import WhatsAppIcon from '../Components/Common/WhatsAppIcon';
import { useLang } from '../i18n/LanguageContext';
import { SERVICES_MOCK_PROPS, SERVICES_MOCK_PROPS_EN } from '../data/mockPages';
import { buildQuickWhatsAppUrl } from '../utils/whatsapp';

const SERVICE_ICONS = {
    'layanan-purna-jual': Wrench,
    'suku-cadang': Cog,
    pelatihan: GraduationCap,
    kustomisasi: SlidersHorizontal,
};

/**
 * Blok layanan terperinci tanpa foto ilustrasi generik — menonjolkan informasi inti & tombol WA.
 */
function ServiceDetailSection({ section }) {
    const Icon = SERVICE_ICONS[section.id] || Wrench;

    return (
        <section id={section.id} className="scroll-mt-28 py-8 sm:py-12">
            <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-5">
                <SectionHeading title={section.title} />

                {/* Outer Glass Card */}
                <div className="jian-glass-card mt-8 rounded-[30px] p-6 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/8 pb-5">
                        <div className="flex items-center gap-3.5">
                            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#E15616]/12 text-[#E15616]">
                                <Icon className="h-5 w-5" />
                            </span>
                            <p className="font-figtree text-[16px] sm:text-[17px] font-bold text-[#3C3C3C]">
                                {section.caption}
                            </p>
                        </div>
                    </div>

                    {/* 3 Sub-Kartu Fitur Sejajar */}
                    <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
                        {section.subCards.map((sub) => (
                            <div
                                key={sub.title}
                                className="flex flex-col rounded-[22px] border border-white/70 bg-white/75 p-6 shadow-[0_8px_20px_rgba(60,60,60,0.06)]"
                            >
                                <h3 className="font-figtree text-lg sm:text-[20px] font-bold leading-snug text-[#3C3C3C]">
                                    {sub.title}
                                </h3>
                                <p className="font-spectral mt-2.5 text-[15px] sm:text-[15.5px] leading-[1.55] text-[#3C3C3C]/90">
                                    {sub.description}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Tombol CTA Full Width ke WhatsApp Utama */}
                    <a
                        href={buildQuickWhatsAppUrl(section.whatsappText)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="jian-btn-gradient mt-6 flex h-[53px] w-full items-center justify-center gap-2 rounded-[10px] px-6 font-figtree text-[16px] sm:text-[17px] font-bold leading-snug text-white transition-all"
                    >
                        <WhatsAppIcon className="h-4 w-4 text-white" />
                        <span>{section.ctaLabel}</span>
                    </a>
                </div>
            </div>
        </section>
    );
}

/**
 * Halaman Layanan Kami (/layanan) PT JIAN MACHINERY INDONESIA.
 */
export default function Services({
    pageTitle,
    quickCards,
    sections,
}) {
    const { lang } = useLang();
    const isEn = lang === 'en';
    const localized = isEn ? SERVICES_MOCK_PROPS_EN : SERVICES_MOCK_PROPS;

    const titleText = pageTitle || localized.pageTitle;
    const cardList = quickCards || localized.quickCards;
    const sectionList = sections || localized.sections;

    const scrollToSection = (id) => {
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    const words = String(titleText || 'LAYANAN KAMI').trim().split(/\s+/);
    const accentWord = words.length > 1 ? words.pop() : '';

    return (
        <MainLayout>
            <Head
                title={
                    isEn
                        ? 'Our Services — PT JIAN MACHINERY INDONESIA'
                        : 'Layanan Kami — PT JIAN MACHINERY INDONESIA'
                }
            />

            {/* Top Hero Title + 4 Kartu Navigasi Cepat Layanan */}
            <section className="relative overflow-hidden bg-[#F5F5F5] pt-36 pb-10 sm:pt-48 sm:pb-12">
                <div
                    aria-hidden="true"
                    className="jian-ambient-orb pointer-events-none absolute -right-40 -top-10 h-[620px] w-[620px] rounded-full"
                />

                <div className="relative mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-5">
                    <h1 className="font-anton text-[56px] sm:text-[96px] lg:text-[124px] xl:text-[140px] leading-none uppercase text-[#3C3C3C]">
                        {words.join(' ')}{' '}
                        {accentWord && <span className="text-[#E15616]">{accentWord}</span>}
                    </h1>

                    {/* 4 Kartu Navigasi Cepat Layanan (Ikon & Judul tanpa foto stok) */}
                    <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {cardList.map((card, idx) => {
                            const Icon = SERVICE_ICONS[card.id] || Wrench;
                            const stepNum = String(idx + 1).padStart(2, '0');

                            return (
                                <article
                                    key={card.id}
                                    className="jian-glass-card flex flex-col justify-between rounded-[26px] p-6 transition-transform duration-300 hover:-translate-y-1"
                                >
                                    <div>
                                        <div className="flex items-center justify-between">
                                            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E15616]/12 text-[#E15616]">
                                                <Icon className="h-6 w-6" />
                                            </span>
                                            <span className="font-anton text-[32px] leading-none text-[#E15616]/30">
                                                {stepNum}
                                            </span>
                                        </div>

                                        <h2 className="font-figtree mt-5 text-xl xl:text-[22px] font-bold leading-snug text-[#3C3C3C]">
                                            {card.title}
                                        </h2>
                                    </div>

                                    <div className="mt-6 flex justify-end">
                                        <button
                                            type="button"
                                            onClick={() => scrollToSection(card.id)}
                                            className="jian-btn-gradient inline-flex h-[42px] px-6 cursor-pointer items-center justify-center rounded-[10px] font-figtree text-[15px] font-bold leading-none text-white transition-all"
                                        >
                                            {card.ctaLabel}
                                        </button>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* 4 Blok Layanan Lengkap */}
            <div className="bg-[#F5F5F5] pb-16">
                {sectionList.map((section) => (
                    <ServiceDetailSection key={section.id} section={section} />
                ))}
            </div>
        </MainLayout>
    );
}
