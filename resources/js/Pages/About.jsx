import { Head, Link } from '@inertiajs/react';
import { MapPin, Mail, Phone, CheckCircle2, Globe2, Layers } from 'lucide-react';
import MainLayout from '../Layouts/MainLayout';
import SectionHeading from '../Components/Common/SectionHeading';
import WhatsAppIcon from '../Components/Common/WhatsAppIcon';
import QuickCtaStrip from '../Components/Common/QuickCtaStrip';
import { COMPANY_INFO } from '../config/company';
import { ABOUT_MOCK_PROPS } from '../data/mockPages';
import { buildQuickWhatsAppUrl } from '../utils/whatsapp';

/**
 * Halaman Tentang Kami (/tentang-kami) PT JIAN MACHINERY INDONESIA.
 */
export default function About({
    hero = ABOUT_MOCK_PROPS.hero,
    milestones = ABOUT_MOCK_PROPS.milestones,
    categories = ABOUT_MOCK_PROPS.categories,
    partnerBrands = ABOUT_MOCK_PROPS.partnerBrands,
    branches = ABOUT_MOCK_PROPS.branches,
    slogans = ABOUT_MOCK_PROPS.slogans,
    vision = ABOUT_MOCK_PROPS.vision,
    missions = ABOUT_MOCK_PROPS.missions,
}) {
    return (
        <MainLayout>
            <Head title="Tentang Kami — PT JIAN MACHINERY INDONESIA" />

            {/* Hero Tentang Kami */}
            <section className="jian-orange-banner relative overflow-hidden pt-36 pb-16 text-[#F5F5F5] sm:pt-44 sm:pb-24">
                <div className="mx-auto max-w-[1300px] px-4 sm:px-8">
                    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                        <div className="lg:col-span-7 space-y-5">
                            <span className="inline-flex items-center rounded-full border border-white/35 bg-white/15 px-4 py-1 font-figtree text-xs font-bold tracking-widest uppercase">
                                {hero.badge}
                            </span>

                            <h1 className="font-anton text-4xl sm:text-6xl lg:text-[84px] leading-none uppercase text-[#F5F5F5]">
                                {hero.title}
                            </h1>

                            <p className="font-spectral text-justify text-base sm:text-[18px] leading-[125%] text-[#F5F5F5]">
                                {hero.subtitle}
                            </p>

                            <div className="pt-2 flex flex-wrap gap-4">
                                <Link
                                    href="/layanan"
                                    className="jian-glass-card inline-flex h-[44.33px] items-center rounded-[10px] px-7 font-figtree text-[18px] font-bold text-[#F5F5F5] hover:bg-white/25"
                                >
                                    Jelajahi Layanan
                                </Link>
                                <a
                                    href={buildQuickWhatsAppUrl()}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="jian-btn-gradient inline-flex h-[44.33px] items-center gap-2 rounded-[10px] px-7 font-figtree text-[18px] font-bold text-white"
                                >
                                    <WhatsAppIcon className="h-4 w-4 text-[#F5F5F5]" />
                                    <span>Hubungi Tim Kami</span>
                                </a>
                            </div>
                        </div>

                        <div className="lg:col-span-5">
                            <div className="overflow-hidden rounded-[30px] border border-white/30 bg-white/10 shadow-xl">
                                <img
                                    src="/images/factory-jian.jpg"
                                    alt="Fasilitas industri dan showroom PT Jian Machinery Indonesia"
                                    loading="eager"
                                    className="h-64 w-full object-cover sm:h-80"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Jejak Sejarah, Visi & Misi */}
            <section className="relative bg-[#F5F5F5] py-16 sm:py-24 overflow-hidden">
                <div
                    aria-hidden="true"
                    className="jian-ambient-orb absolute -left-24 top-10 h-[429px] w-[290px] rounded-full blur-[173px]"
                />

                <div className="relative mx-auto max-w-[1300px] px-4 sm:px-8">
                    <SectionHeading
                        title="Jejak & Komitmen"
                        accent="Perusahaan"
                        subtitle={`Bagian dari jaringan ${COMPANY_INFO.parentName} (2006) dan beroperasi resmi di Indonesia sejak ${COMPANY_INFO.founded.indonesia}.`}
                    />

                    {/* Milestones */}
                    <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
                        {milestones.map((item) => (
                            <div
                                key={item.year}
                                className="jian-glass-card rounded-[30px] p-7 sm:p-8"
                            >
                                <div className="flex items-center gap-3">
                                    <span className="font-anton text-4xl leading-none text-[#E15616]">
                                        {item.year}
                                    </span>
                                    <span className="font-figtree text-xs font-bold uppercase tracking-wider text-[#3C3C3C]">
                                        • {item.location}
                                    </span>
                                </div>
                                <h2 className="font-figtree mt-3 text-2xl font-bold text-[#3C3C3C]">
                                    {item.title}
                                </h2>
                                <p className="font-spectral mt-2 text-justify text-base sm:text-[18px] leading-[115%] text-[#3C3C3C]">
                                    {item.description}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Visi & Misi */}
                    <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
                        <div className="jian-orange-banner lg:col-span-4 rounded-[30px] p-8 text-[#F5F5F5] shadow-md">
                            <h3 className="font-figtree text-3xl sm:text-[42px] font-bold">
                                Visi Kami
                            </h3>
                            <p className="font-figtree mt-4 text-lg sm:text-2xl font-bold leading-snug">
                                &ldquo;{vision}&rdquo;
                            </p>
                        </div>

                        <div className="jian-glass-card lg:col-span-8 rounded-[30px] p-8">
                            <h3 className="font-figtree text-3xl sm:text-[42px] font-bold text-[#3C3C3C]">
                                Misi Kami
                            </h3>
                            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                                {missions.map((mission, idx) => (
                                    <div
                                        key={mission.id}
                                        className="rounded-[12px] bg-white/70 p-4 shadow-2xs"
                                    >
                                        <span className="font-anton text-2xl text-[#E15616]">
                                            0{idx + 1}
                                        </span>
                                        <h4 className="font-figtree mt-1 text-base font-bold text-[#3C3C3C]">
                                            {mission.title}
                                        </h4>
                                        <p className="font-spectral mt-1.5 text-justify text-sm sm:text-base leading-[115%] text-[#3C3C3C]">
                                            {mission.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* 4 Kategori Produk Resmi (A, B, C, D) */}
                    <div className="mt-12">
                        <div className="flex items-center gap-2.5 mb-6">
                            <Layers className="h-6 w-6 text-[#E15616]" />
                            <h3 className="font-figtree text-2xl sm:text-3xl font-bold text-[#3C3C3C]">
                                4 Kategori Utama Peralatan Industri Kayu
                            </h3>
                        </div>

                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                            {categories.map((cat) => (
                                <div
                                    key={cat.code}
                                    className="jian-glass-card rounded-[24px] p-6"
                                >
                                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#E15616] font-anton text-2xl text-white">
                                        {cat.code}
                                    </span>
                                    <h4 className="font-figtree mt-3 text-lg font-bold text-[#3C3C3C]">
                                        {cat.name}
                                    </h4>
                                    <ul className="mt-3 space-y-1.5 font-spectral text-sm sm:text-base text-[#3C3C3C]">
                                        {cat.items.map((sub) => (
                                            <li key={sub} className="flex items-start gap-2">
                                                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#E15616] shrink-0" />
                                                <span>{sub}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Mitra Produsen & Jaringan Cabang */}
                    <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
                        <div className="jian-glass-card lg:col-span-6 rounded-[30px] p-7 sm:p-8 space-y-5">
                            <div>
                                <h3 className="font-figtree text-xl font-bold text-[#3C3C3C]">
                                    Mitra Produsen Resmi
                                </h3>
                                <div className="mt-3 flex flex-wrap gap-2">
                                    {partnerBrands.map((brand) => (
                                        <span
                                            key={brand}
                                            className="rounded-lg border border-[#E15616]/25 bg-white/80 px-3 py-1.5 font-figtree text-xs font-bold tracking-wider text-[#3C3C3C]"
                                        >
                                            {brand}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="border-t border-black/10 pt-5">
                                <h4 className="font-figtree text-base font-bold text-[#3C3C3C]">
                                    Semboyan Kerja Kami
                                </h4>
                                <ul className="mt-3 space-y-2">
                                    {slogans.map((slogan) => (
                                        <li
                                            key={slogan}
                                            className="flex items-center gap-2.5 font-spectral text-base text-[#3C3C3C]"
                                        >
                                            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E15616]" />
                                            <span>{slogan}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div className="jian-glass-card lg:col-span-6 rounded-[30px] p-7 sm:p-8 space-y-4">
                            <div className="flex items-center gap-2">
                                <Globe2 className="h-5 w-5 text-[#E15616]" />
                                <h3 className="font-figtree text-xl font-bold text-[#3C3C3C]">
                                    Jaringan Grup & Alamat Resmi
                                </h3>
                            </div>

                            <div className="space-y-3">
                                {branches.map((branch) => (
                                    <div
                                        key={branch.country}
                                        className="rounded-xl bg-white/75 p-4 space-y-1"
                                    >
                                        <p className="font-figtree text-xs font-bold uppercase tracking-wider text-[#E15616]">
                                            {branch.country}
                                        </p>
                                        <p className="font-figtree text-sm font-bold text-[#3C3C3C]">
                                            {branch.company}
                                        </p>
                                        <p className="font-spectral text-sm text-[#3C3C3C] flex items-start gap-1.5">
                                            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E15616]" />
                                            <span>{branch.address}</span>
                                        </p>
                                        {branch.country === 'Indonesia' && (
                                            <a
                                                href={COMPANY_INFO.googleMapsUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-block font-figtree text-xs font-bold text-[#E15616] hover:underline"
                                            >
                                                Lihat Lokasi di Google Maps &rarr;
                                            </a>
                                        )}
                                        <p className="font-spectral text-xs text-[#666666] flex flex-wrap items-center gap-3 pt-0.5">
                                            <span className="inline-flex items-center gap-1">
                                                <Phone className="h-3 w-3 text-[#E15616]" />
                                                {branch.phone}
                                            </span>
                                            <span className="inline-flex items-center gap-1">
                                                <Mail className="h-3 w-3 text-[#E15616]" />
                                                {branch.email}
                                            </span>
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <QuickCtaStrip
                title="Ingin Berkunjung ke Showroom Semarang?"
                subtitle="Jadwalkan kunjungan ke kantor kami di Genuk, Semarang atau konsultasikan langsung kebutuhan mesin workshop Anda."
                whatsappText="Halo PT JIAN MACHINERY INDONESIA, saya ingin membuat janji kunjungan showroom atau konsultasi mesin."
            />
        </MainLayout>
    );
}
