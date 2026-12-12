import { useState } from 'react';
import { Head } from '@inertiajs/react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import MainLayout from '../Layouts/MainLayout';
import SectionHeading from '../Components/Common/SectionHeading';
import { SERVICES_MOCK_PROPS } from '../data/mockPages';
import { buildQuickWhatsAppUrl } from '../utils/whatsapp';

/**
 * Blok layanan terperinci sesuai desain Figma Desktop-4:
 * Heading 1 -> Outer Glass Card (Foto + 3 Sub-Kartu + Tombol Full-Width) -> Tabel Accordion Oranye.
 */
function ServiceDetailSection({ section }) {
    const [tableOpen, setTableOpen] = useState(true);
    const tableId = `${section.id}-table`;

    const handleJumpToTable = () => {
        setTableOpen(true);
        const target = document.getElementById(tableId);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    };

    return (
        <section id={section.id} className="scroll-mt-28 py-12 sm:py-16">
            <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-5">
                <SectionHeading title={section.title} />

                {/* Outer Glass Card (Frame 1000004234 / 4237 / 4255 / 4264) */}
                <div className="jian-glass-card mt-10 rounded-[30px] p-4 sm:p-5">
                    <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-10">
                        {/* Kolom Kiri: Foto besar + label 01 / ... */}
                        <div className="lg:col-span-5 flex flex-col">
                            <div className="h-[260px] sm:h-[360px] lg:h-[404px] w-full overflow-hidden rounded-[32.67px] bg-white">
                                <img
                                    src={section.image}
                                    alt={section.title}
                                    loading="lazy"
                                    decoding="async"
                                    className="h-full w-full object-cover"
                                />
                            </div>
                            <p className="font-figtree mt-3 px-2 text-[16px] font-bold leading-snug text-[#3C3C3C]">
                                {section.caption}
                            </p>
                        </div>

                        {/* Kolom Kanan: 3 Sub-Kartu Glass */}
                        <div className="lg:col-span-7 flex flex-col justify-between gap-4">
                            {section.subCards.map((sub) => (
                                <div
                                    key={sub.title}
                                    className="jian-glass-card flex-1 rounded-[24px] px-6 py-5 sm:px-8 sm:py-6"
                                >
                                    <h3 className="font-figtree text-xl sm:text-[23px] font-bold leading-snug text-[#3C3C3C]">
                                        {sub.title}
                                    </h3>
                                    <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
                                        <p className="font-spectral flex-1 min-w-[220px] text-[15px] sm:text-[16px] leading-[1.45] text-[#3C3C3C]/90">
                                            {sub.description}
                                        </p>
                                        {sub.linkLabel && (
                                            <button
                                                type="button"
                                                onClick={handleJumpToTable}
                                                className="inline-flex cursor-pointer items-center gap-2 font-figtree text-[15px] font-bold text-[#E15616] hover:underline shrink-0"
                                            >
                                                <span>{sub.linkLabel}</span>
                                                <ArrowRight className="h-4 w-4" />
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Tombol CTA Full Width */}
                    <a
                        href={buildQuickWhatsAppUrl(section.whatsappText)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="jian-btn-gradient mt-5 flex h-[53px] w-full items-center justify-center rounded-[10px] px-6 font-figtree text-[18px] font-bold leading-[22px] text-white transition-all"
                    >
                        {section.ctaLabel}
                    </a>
                </div>

                {/* Tabel Accordion Ber-Header Gradien Oranye */}
                <div
                    id={tableId}
                    className="mt-6 overflow-hidden rounded-[30px] shadow-[0_4px_12px_rgba(0,0,0,0.16)]"
                >
                    <button
                        type="button"
                        onClick={() => setTableOpen((prev) => !prev)}
                        aria-expanded={tableOpen}
                        className="flex min-h-[72px] w-full cursor-pointer items-center justify-between gap-4 bg-[linear-gradient(270.03deg,#ED964B_0.03%,#E15616_99.97%)] px-6 py-4 text-left sm:px-7"
                    >
                        <span className="font-figtree text-lg sm:text-[22px] font-bold leading-snug text-[#F5F5F5]">
                            {section.tableTitle}
                        </span>
                        <ChevronDown
                            className={`h-6 w-6 shrink-0 text-[#F5F5F5] transition-transform duration-200 ${
                                tableOpen ? 'rotate-180' : ''
                            }`}
                        />
                    </button>

                    {tableOpen && (
                        <div>
                            <div className="grid grid-cols-1 gap-3 bg-[#F5F5F5] px-6 py-4 sm:px-7 md:grid-cols-3 font-figtree text-sm sm:text-[15px] font-bold text-[#3C3C3C]">
                                {section.tableHeaders.map((header) => (
                                    <div key={header}>{header}</div>
                                ))}
                            </div>

                            {section.tableRows.map((row, rowIdx) => (
                                <div
                                    key={row[0]}
                                    className={`grid grid-cols-1 gap-3 border-t border-black/10 bg-[#DEDEDC] px-6 py-4 sm:px-7 md:grid-cols-3 font-spectral text-sm sm:text-[15.5px] leading-snug text-[#3C3C3C] ${
                                        rowIdx === section.tableRows.length - 1 ? 'rounded-b-[30px]' : ''
                                    }`}
                                >
                                    {row.map((cell, cellIdx) => (
                                        <div key={`${rowIdx}-${cellIdx}`}>{cell}</div>
                                    ))}
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* 3 Kartu Cara Pemesanan khusus pada bagian Suku Cadang */}
                {section.orderSteps && (
                    <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
                        {section.orderSteps.map((step) => (
                            <article
                                key={step.title}
                                className="jian-glass-card rounded-[24px] p-6 sm:p-7"
                            >
                                <h3 className="font-figtree text-xl sm:text-[22px] font-bold leading-snug text-[#3C3C3C]">
                                    {step.title}
                                </h3>
                                <p className="font-spectral mt-2.5 text-[15px] sm:text-[16px] leading-[1.45] text-[#3C3C3C]/90">
                                    {step.description}
                                </p>
                            </article>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}

/**
 * Halaman Layanan Kami (/layanan) PT JIAN MACHINERY INDONESIA sesuai desain Figma Desktop-4.
 */
export default function Services({
    pageTitle = SERVICES_MOCK_PROPS.pageTitle,
    quickCards = SERVICES_MOCK_PROPS.quickCards,
    sections = SERVICES_MOCK_PROPS.sections,
}) {
    const scrollToSection = (id) => {
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <MainLayout>
            <Head title="Layanan Kami — PT JIAN MACHINERY INDONESIA" />

            {/* Top Hero Title + 4 Kartu Layanan Utama */}
            <section className="relative overflow-hidden bg-[#F5F5F5] pt-36 pb-12 sm:pt-48 sm:pb-16">
                <div
                    aria-hidden="true"
                    className="jian-ambient-orb absolute -right-40 -top-10 h-[620px] w-[620px] rounded-full"
                />

                <div className="relative mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-5">
                    {(() => {
                        const words = String(pageTitle || 'LAYANAN KAMI').trim().split(/\s+/);
                        const accentWord = words.length > 1 ? words.pop() : '';

                        return (
                            <h1 className="font-anton text-[56px] sm:text-[96px] lg:text-[124px] xl:text-[140px] leading-none uppercase text-[#3C3C3C]">
                                {words.join(' ')}{' '}
                                {accentWord && <span className="text-[#E15616]">{accentWord}</span>}
                            </h1>
                        );
                    })()}

                    {/* 4 Kartu Navigasi Cepat Layanan */}
                    <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {quickCards.map((card) => (
                            <article
                                key={card.id}
                                className="jian-glass-card flex min-h-[340px] flex-col justify-between rounded-[30px] p-5 sm:p-6"
                            >
                                <div>
                                    <div className="h-[198px] w-full overflow-hidden rounded-t-[16px] bg-[#D9D9D9]">
                                        <img
                                            src={card.image}
                                            alt={card.title}
                                            loading="eager"
                                            className="h-full w-full object-cover"
                                        />
                                    </div>

                                    <h2 className="font-figtree mt-4 text-lg xl:text-[21px] font-bold leading-snug text-[#3C3C3C]">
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
                        ))}
                    </div>
                </div>
            </section>

            {/* 4 Blok Layanan Lengkap */}
            <div className="bg-[#F5F5F5] pb-12">
                {sections.map((section) => (
                    <ServiceDetailSection key={section.id} section={section} />
                ))}
            </div>
        </MainLayout>
    );
}
