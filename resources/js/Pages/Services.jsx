import { Head, Link } from '@inertiajs/react';
import { CheckCircle2 } from 'lucide-react';
import MainLayout from '../Layouts/MainLayout';
import SectionHeading from '../Components/Common/SectionHeading';
import WhatsAppIcon from '../Components/Common/WhatsAppIcon';
import QuickCtaStrip from '../Components/Common/QuickCtaStrip';
import { SERVICES_MOCK_PROPS } from '../data/mockPages';
import { buildQuickWhatsAppUrl } from '../utils/whatsapp';

/**
 * Halaman Layanan (/layanan) PT JIAN MACHINERY INDONESIA.
 * Fokus pada 3 Pilar Layanan, 6 Cakupan Layanan, dan strip CTA ringkas (tanpa duplikasi Alur Kerja / Form Beranda).
 */
export default function Services({
    hero = SERVICES_MOCK_PROPS.hero,
    pillars = SERVICES_MOCK_PROPS.pillars,
    services = SERVICES_MOCK_PROPS.services,
}) {
    return (
        <MainLayout>
            <Head title="Layanan Kami — PT JIAN MACHINERY INDONESIA" />

            {/* Hero Layanan */}
            <section className="relative overflow-hidden bg-[#F5F5F5] pt-36 pb-16 sm:pt-44 sm:pb-24">
                <div
                    aria-hidden="true"
                    className="jian-ambient-orb absolute -right-24 top-10 h-[480px] w-[380px] rounded-full blur-[210px]"
                />
                <div className="relative mx-auto max-w-[1300px] px-4 sm:px-8">
                    <div className="jian-glass-card rounded-[36px] p-8 sm:p-12 lg:p-16">
                        <div className="flex items-center gap-4">
                            <span className="font-figtree text-sm sm:text-[18px] font-bold uppercase tracking-wider text-[#E15616]">
                                {hero.badge}
                            </span>
                            <span className="hidden sm:block h-[2px] flex-1 max-w-[300px] bg-[#E15616]" />
                        </div>

                        <h1 className="font-anton mt-4 text-4xl sm:text-6xl lg:text-[84px] leading-none uppercase text-[#3C3C3C]">
                            {hero.title}
                        </h1>

                        <p className="font-spectral mt-5 max-w-3xl text-base sm:text-[18px] leading-[125%] text-[#3C3C3C]">
                            {hero.subtitle}
                        </p>

                        <div className="mt-8 flex flex-wrap gap-4">
                            <a
                                href={buildQuickWhatsAppUrl(
                                    'Halo PT JIAN MACHINERY INDONESIA, saya ingin berkonsultasi mengenai layanan teknis dan pembelian mesin CNC.'
                                )}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="jian-btn-gradient inline-flex h-[44.33px] items-center gap-2 rounded-[10px] px-8 font-figtree text-[18px] font-bold text-white"
                            >
                                <WhatsAppIcon className="h-4 w-4 text-[#F5F5F5]" />
                                <span>Konsultasi Layanan</span>
                            </a>

                            <Link
                                href="/produk"
                                className="jian-glass-card inline-flex h-[44.33px] items-center rounded-[10px] px-8 font-figtree text-[18px] font-bold text-[#3C3C3C] hover:bg-white/60"
                            >
                                Lihat Produk Unggulan
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3 Pilar Layanan Resmi (sesuai Page 3 Company Profile PDF) */}
            <section className="jian-orange-banner py-16 text-[#F5F5F5] sm:py-20">
                <div className="mx-auto max-w-[1300px] px-4 sm:px-8">
                    <div className="text-center max-w-3xl mx-auto">
                        <h2 className="font-anton text-4xl sm:text-6xl uppercase leading-none">
                            3 Pilar Komitmen Layanan Kami
                        </h2>
                        <p className="font-spectral mt-3 text-base sm:text-[18px] text-[#F5F5F5]/95">
                            Menanggapi kebutuhan pelanggan dengan cepat, penuh tanggung jawab, dan dukungan teknis menyeluruh.
                        </p>
                    </div>

                    <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
                        {pillars.map((pillar) => (
                            <div
                                key={pillar.number}
                                className="jian-glass-card-orange rounded-[24px] p-7"
                            >
                                <span className="font-anton text-5xl leading-none text-[#F5F5F5]">
                                    {pillar.number}
                                </span>
                                <h3 className="font-figtree mt-3 text-xl font-bold text-[#F5F5F5]">
                                    {pillar.title}
                                </h3>
                                <p className="font-spectral mt-2 text-justify text-base leading-[120%] text-[#F5F5F5]/95">
                                    {pillar.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Grid Daftar Layanan */}
            <section className="relative bg-[#F5F5F5] pt-16 pb-8 sm:pt-24 sm:pb-10">
                <div className="mx-auto max-w-[1300px] px-4 sm:px-8">
                    <SectionHeading
                        title="Cakupan Layanan"
                        accent="Kami"
                        subtitle="Mendampingi usaha Anda sejak tahap konsultasi investasi mesin hingga dukungan purna jual jangka panjang."
                    />

                    <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {services.map((service) => (
                            <article
                                key={service.id}
                                className="jian-glass-card flex flex-col justify-between rounded-[30px] p-7 sm:p-8"
                            >
                                <div>
                                    <div className="flex items-center justify-between">
                                        <span className="font-anton text-6xl leading-none text-[#E15616]">
                                            {service.number}
                                        </span>
                                        <span className="rounded-full bg-[#E15616]/10 px-3 py-1 font-figtree text-xs font-bold text-[#E15616]">
                                            Standar Resmi
                                        </span>
                                    </div>

                                    <h2 className="font-figtree mt-4 text-2xl font-bold leading-tight text-[#3C3C3C]">
                                        {service.title}
                                    </h2>
                                    <p className="font-spectral mt-3 text-justify text-base sm:text-[18px] leading-[115%] text-[#3C3C3C]">
                                        {service.description}
                                    </p>
                                </div>

                                <ul className="mt-6 space-y-2 border-t border-black/10 pt-4">
                                    {service.highlights.map((point) => (
                                        <li
                                            key={point}
                                            className="flex items-start gap-2 font-figtree text-sm font-bold text-[#3C3C3C]"
                                        >
                                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E15616]" />
                                            <span>{point}</span>
                                        </li>
                                    ))}
                                </ul>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* Strip CTA Ringkas */}
            <QuickCtaStrip
                title="Siap Konsultasi Kebutuhan Layanan & Teknis?"
                subtitle="Diskusikan tata letak workshop, jadwal instalasi, pelatihan operator, atau kebutuhan suku cadang bersama tim Semarang kami."
                whatsappText="Halo PT JIAN MACHINERY INDONESIA, saya ingin berkonsultasi mengenai layanan teknis, instalasi, atau suku cadang."
            />
        </MainLayout>
    );
}
