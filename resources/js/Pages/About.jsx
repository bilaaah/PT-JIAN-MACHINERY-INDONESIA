import { Head } from '@inertiajs/react';
import { Clock, ExternalLink, MapPin, UserCheck } from 'lucide-react';
import MainLayout from '../Layouts/MainLayout';
import SectionHeading from '../Components/Common/SectionHeading';
import BrandLogo from '../Components/Common/BrandLogo';
import WhatsAppIcon from '../Components/Common/WhatsAppIcon';
import { COMPANY_INFO } from '../config/company';
import { useLang } from '../i18n/LanguageContext';
import { ABOUT_MOCK_PROPS, ABOUT_MOCK_PROPS_EN } from '../data/mockPages';
import { buildQuickWhatsAppUrl } from '../utils/whatsapp';

/**
 * Halaman Tentang Kami (/tentang-kami):
 * 1. Hero Banner Profil Perusahaan ("TENTANG KAMI" / "ABOUT US")
 * 2. Profil & Sejarah Perusahaan (2006 Tiongkok & 2023 Semarang, tanpa foto tambahan)
 * 3. Visi dan Misi
 * 4. Struktur Organisasi (tanpa foto)
 * 5. Alamat Kantor, Jam Operasional & WhatsApp Utama (peta embed hanya di Footer agar tidak ganda)
 */
export default function About({
    hero,
    milestones,
    vision,
    missions,
    organization,
}) {
    const { lang } = useLang();
    const isEn = lang === 'en';
    const localized = isEn ? ABOUT_MOCK_PROPS_EN : ABOUT_MOCK_PROPS;
    const titles = localized.sectionTitles;

    const heroData = hero || localized.hero;
    const milestoneList =
        Array.isArray(milestones) && milestones.length > 0 ? milestones : localized.milestones;
    const visionText = vision || localized.vision;
    const missionList =
        Array.isArray(missions) && missions.length > 0 ? missions : localized.missions;
    const orgList =
        Array.isArray(organization) && organization.length > 0
            ? organization
            : localized.organization;

    const waPrompt = isEn
        ? 'Hello PT JIAN MACHINERY INDONESIA, I would like to connect with your team.'
        : 'Halo PT JIAN MACHINERY INDONESIA, saya ingin menghubungi tim Anda.';

    return (
        <MainLayout>
            <Head
                title={
                    isEn
                        ? `About Us — ${COMPANY_INFO.name}`
                        : `Tentang Kami — ${COMPANY_INFO.name}`
                }
            />

            <div className="relative overflow-hidden bg-[#F5F5F5]">
                {/* Ambient Orange Orbs */}
                <div
                    aria-hidden="true"
                    className="jian-ambient-orb pointer-events-none absolute -left-[120px] top-[980px] h-[520px] w-[520px] rounded-full opacity-80"
                />
                <div
                    aria-hidden="true"
                    className="jian-ambient-orb pointer-events-none absolute -right-[120px] top-[1850px] h-[580px] w-[580px] rounded-full opacity-85"
                />
                <div
                    aria-hidden="true"
                    className="jian-ambient-orb pointer-events-none absolute -left-[140px] top-[2750px] h-[540px] w-[540px] rounded-full opacity-80"
                />

                {/* 1. HERO TERANG + FRAME 9 GLASS KIRI + FOTO KANAN + DESKRIPSI FULL WIDTH (1300px) */}
                <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#F5F5F5] pt-28 pb-16 sm:pt-32 lg:pt-[142px] lg:pb-20">
                    {/* Ambient Glow halus di kiri (Ellipse 135) */}
                    <div
                        aria-hidden="true"
                        className="jian-ambient-orb pointer-events-none absolute -left-40 top-10 h-[580px] w-[580px] rounded-full opacity-85"
                    />

                    {/* Foto Sisi Kanan menyatu halus ke kiri & bawah ke #F5F5F5 */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute right-0 top-0 h-full max-h-[860px] w-full lg:w-[62%]"
                    >
                        <img
                            src={heroData.image || '/images/factory-jian.jpg'}
                            alt="Fasilitas PT Jian Machinery Indonesia"
                            className="h-full w-full object-cover object-center opacity-45 lg:opacity-90"
                        />
                        <div
                            className="absolute inset-0"
                            style={{
                                background:
                                    'linear-gradient(90deg, #F5F5F5 0%, rgba(245,245,245,0.88) 28%, rgba(245,245,245,0.18) 68%, rgba(245,245,245,0) 100%)',
                            }}
                        />
                        <div
                            className="absolute inset-0"
                            style={{
                                background:
                                    'linear-gradient(180deg, rgba(245,245,245,0.12) 0%, rgba(245,245,245,0) 42%, rgba(245,245,245,0.85) 82%, #F5F5F5 100%)',
                            }}
                        />
                    </div>

                    {/* Container Konten Hero + Glass Card Backdrop Frame 9 */}
                    <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[70px]">
                        {/* Glass Background Card kiri (Frame 9) */}
                        <div
                            aria-hidden="true"
                            className="jian-glass-card hidden lg:block absolute left-[37px] top-0 h-[465px] xl:h-[505px] w-[58%] xl:w-[810px] rounded-[36px]"
                        />

                        {(() => {
                            const titleWords = String(heroData.title || 'TENTANG KAMI')
                                .trim()
                                .split(/\s+/);
                            const lastWord = titleWords.length > 1 ? titleWords.pop() : '';

                            return (
                                <div className="relative z-10 pt-16 pb-6 sm:pt-24 lg:pt-[205px] xl:pt-[225px] lg:pb-10">
                                    <h1 className="font-anton text-[56px] font-normal uppercase leading-none tracking-tight text-[#3C3C3C] sm:text-[96px] lg:text-[124px] xl:text-[140px]">
                                        {titleWords.join(' ')}{' '}
                                        {lastWord && <span className="text-[#E15616]">{lastWord}</span>}
                                    </h1>

                                    <p className="mt-5 max-w-[1300px] font-spectral text-[15.5px] leading-[1.55] text-[#3C3C3C] sm:text-[18px]">
                                        {heroData.description}
                                    </p>
                                </div>
                            );
                        })()}
                    </div>
                </section>

                {/* 2. KARTU "SIAPAKAH KAMI?" */}
                <section className="relative z-10 mx-auto max-w-[1440px] px-4 pt-12 pb-12 sm:px-8 lg:px-[70px] lg:pt-16 lg:pb-16">
                    <div className="jian-glass-card mx-auto grid max-w-[1300px] grid-cols-1 items-center gap-8 rounded-[30px] bg-white/70 px-7 py-10 sm:px-12 sm:py-12 md:grid-cols-12 md:gap-10 lg:px-16 lg:py-14">
                        <div className="flex items-center justify-center md:col-span-5">
                            <BrandLogo className="h-28 w-auto sm:h-36 lg:h-40" />
                        </div>

                        <div className="space-y-4 md:col-span-7 md:border-l md:border-black/10 md:pl-10 lg:pl-12">
                            <h2 className="font-figtree text-[30px] font-bold leading-tight text-[#3C3C3C] sm:text-[38px] xl:text-[44px]">
                                {localized.whoWeAre.title}{' '}
                                <span className="text-[#E15616]">{localized.whoWeAre.accent}</span>
                            </h2>
                            <p className="font-spectral text-[15.5px] leading-[1.6] text-[#3C3C3C]/90 sm:text-[17.5px]">
                                {localized.whoWeAre.description}
                            </p>
                        </div>
                    </div>
                </section>

                {/* 3. SEJARAH PERUSAHAAN */}
                <section className="relative z-10 mx-auto max-w-[1440px] px-6 py-12 sm:px-10 lg:px-[75px] lg:py-16">
                    <SectionHeading title={titles.history} align="center" />

                    {/* Horizontal Timeline Bar (Desktop) */}
                    <div className="relative mx-auto mt-12 hidden max-w-[1100px] items-center justify-around lg:flex">
                        <div className="absolute inset-x-10 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-[#ED964B]" />
                        {milestoneList.map((item, idx) => (
                            <div
                                key={`node-${item.year || idx}`}
                                className="relative z-10 h-6 w-6 rounded-full border-[4.5px] border-[#ED964B] bg-[#F5F5F5] shadow-sm"
                            />
                        ))}
                    </div>

                    {/* 2 Kartu Milestone Oranye */}
                    <div className="mt-10 grid grid-cols-1 gap-8 lg:mt-8 lg:grid-cols-2 lg:gap-[48px]">
                        {milestoneList.map((item, idx) => (
                            <article
                                key={item.year || idx}
                                className="jian-btn-gradient rounded-[18px] p-7 text-white shadow-[0_6px_18px_rgba(225,86,22,0.22)] sm:p-9"
                            >
                                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/25 pb-3">
                                    <span className="font-anton text-[38px] leading-none tracking-wide text-[#F5F5F5] sm:text-[44px]">
                                        {item.year}
                                    </span>
                                    <span className="font-figtree text-[16px] font-bold text-[#F5F5F5]">
                                        {item.location}
                                    </span>
                                </div>
                                <p className="mt-4 font-spectral text-[15.5px] leading-[1.55] text-[#F5F5F5]/95 sm:text-[16.5px]">
                                    {item.description}
                                </p>
                            </article>
                        ))}
                    </div>
                </section>

                {/* 3. VISI DAN MISI */}
                <section className="relative z-10 mx-auto max-w-[1440px] px-6 py-12 sm:px-10 lg:px-[75px] lg:py-14">
                    <SectionHeading title={titles.visionMission} align="center" />

                    <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
                        {/* Visi Kami */}
                        <div className="jian-glass-card flex flex-col rounded-[30px] p-7 sm:p-9 lg:col-span-4">
                            <h3 className="text-center font-figtree text-[26px] font-bold leading-tight text-[#3C3C3C] sm:text-[32px]">
                                {titles.visionCard}{' '}
                                <span className="text-[#E15616]">{titles.visionAccent}</span>
                            </h3>
                            <div className="my-auto py-6">
                                <svg
                                    aria-hidden="true"
                                    viewBox="0 0 36 28"
                                    className="mb-3 h-5 w-7 text-[#E15616]"
                                    fill="currentColor"
                                >
                                    <path d="M2 26L7.5 2H16L10.5 26H2ZM19 26L24.5 2H33L27.5 26H19Z" />
                                </svg>
                                <p className="text-center font-figtree text-[17px] font-bold leading-[1.5] text-[#3C3C3C] sm:text-[19px]">
                                    {visionText}
                                </p>
                            </div>
                        </div>

                        {/* Misi Kami */}
                        <div className="jian-glass-card rounded-[30px] p-7 sm:p-9 lg:col-span-8">
                            <h3 className="text-center font-figtree text-[26px] font-bold leading-tight text-[#3C3C3C] sm:text-[32px]">
                                {titles.missionCard}{' '}
                                <span className="text-[#E15616]">{titles.missionAccent}</span>
                            </h3>

                            <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
                                {missionList.map((mission) => {
                                    const words = String(mission.title || '').trim().split(/\s+/);
                                    const lastWord = words.length > 1 ? words.pop() : '';
                                    const prefixTitle = words.join(' ');

                                    return (
                                        <div
                                            key={mission.id || mission.title}
                                            className="jian-glass-card rounded-[12px] p-5"
                                        >
                                            <h4 className="font-figtree text-[16px] font-bold leading-snug text-[#3C3C3C] sm:text-[17px]">
                                                {prefixTitle}{' '}
                                                {lastWord && (
                                                    <span className="text-[#E15616]">{lastWord}</span>
                                                )}
                                            </h4>
                                            <p className="mt-2 font-spectral text-[14.5px] leading-[1.45] text-[#3C3C3C]/90 sm:text-[15px]">
                                                {mission.description}
                                            </p>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </section>

                {/* 4. STRUKTUR ORGANISASI (TANPA FOTO) */}
                <section className="relative z-10 mx-auto max-w-[1440px] px-6 py-14 sm:px-10 lg:px-[75px] lg:py-16">
                    <SectionHeading title={titles.organization} align="center" />

                    <div className="mx-auto mt-10 grid max-w-[920px] grid-cols-1 gap-6 sm:grid-cols-2">
                        {orgList.map((member, idx) => (
                            <article
                                key={`${member.name}-${idx}`}
                                className="jian-glass-card flex flex-col items-center justify-center rounded-[24px] px-7 py-9 text-center"
                            >
                                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#E15616]/12 text-[#E15616]">
                                    <UserCheck className="h-6 w-6" />
                                </span>
                                <p className="mt-4 font-figtree text-sm font-bold uppercase tracking-wider text-[#E15616]">
                                    {member.role}
                                </p>
                                <h3 className="mt-1.5 font-figtree text-2xl font-bold leading-snug text-[#3C3C3C] sm:text-[26px]">
                                    {member.name}
                                </h3>
                            </article>
                        ))}
                    </div>
                </section>

                {/* 5. ALAMAT KANTOR & JAM OPERASIONAL */}
                <section className="relative z-10 mx-auto max-w-[1440px] px-6 pb-20 pt-8 sm:px-10 lg:px-[75px] lg:pb-24">
                    <SectionHeading title={titles.officeAddress} align="center" />

                    <div className="jian-glass-card mx-auto mt-10 grid max-w-[1040px] grid-cols-1 items-stretch gap-8 rounded-[30px] p-6 sm:p-10 lg:grid-cols-12">
                        {/* Kiri: Identitas, Alamat & Chat WA */}
                        <div className="flex flex-col justify-between space-y-5 lg:col-span-6">
                            <div className="space-y-4">
                                <BrandLogo className="h-[58px] w-auto" />

                                <div>
                                    <h3 className="font-figtree text-[22px] font-bold leading-snug text-[#3C3C3C] sm:text-[24px]">
                                        {COMPANY_INFO.name}
                                    </h3>
                                    <p className="mt-2 flex items-start gap-2 font-spectral text-[15.5px] leading-[1.55] text-[#3C3C3C]/90">
                                        <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#E15616]" />
                                        <span>{COMPANY_INFO.address}</span>
                                    </p>
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-3 pt-1">
                                <a
                                    href={buildQuickWhatsAppUrl(waPrompt)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="jian-btn-gradient inline-flex h-[44px] items-center justify-center gap-2 rounded-[10px] px-6 font-figtree text-[15px] font-bold text-white transition-all"
                                >
                                    <WhatsAppIcon className="h-4 w-4" />
                                    <span>Chat via WhatsApp</span>
                                </a>

                                <a
                                    href={COMPANY_INFO.googleMapsUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex h-[44px] items-center gap-1.5 rounded-[10px] border border-[#E15616]/35 bg-white/70 px-5 font-figtree text-[14px] font-bold text-[#E15616] transition-colors hover:bg-[#E15616] hover:text-white"
                                >
                                    <span>{isEn ? 'Open in Google Maps' : 'Buka di Google Maps'}</span>
                                    <ExternalLink className="h-4 w-4" />
                                </a>
                            </div>
                        </div>

                        {/* Kanan: Jam Operasional & Kebijakan Respons Pelanggan */}
                        <div className="flex flex-col justify-center rounded-[20px] border border-black/8 bg-white/60 p-6 sm:p-7 space-y-2.5 lg:col-span-6">
                            <p className="flex items-center gap-2 font-figtree text-base font-bold text-[#3C3C3C]">
                                <Clock className="h-5 w-5 text-[#E15616]" />
                                <span>{titles.operationalHoursLabel}</span>
                            </p>
                            <div className="space-y-1.5 pt-1 font-spectral text-[15.5px] text-[#3C3C3C]">
                                <p>
                                    {isEn
                                        ? COMPANY_INFO.operationalHours.weekdays.en
                                        : COMPANY_INFO.operationalHours.weekdays.id}
                                </p>
                                <p>
                                    {isEn
                                        ? COMPANY_INFO.operationalHours.saturday.en
                                        : COMPANY_INFO.operationalHours.saturday.id}
                                </p>
                                <p>
                                    {isEn
                                        ? COMPANY_INFO.operationalHours.holidays.en
                                        : COMPANY_INFO.operationalHours.holidays.id}
                                </p>
                            </div>
                            <p className="font-figtree pt-2 border-t border-black/8 text-sm font-bold text-[#E15616]">
                                {isEn
                                    ? COMPANY_INFO.operationalHours.responsePolicy.en
                                    : COMPANY_INFO.operationalHours.responsePolicy.id}
                            </p>
                        </div>
                    </div>
                </section>
            </div>
        </MainLayout>
    );
}
