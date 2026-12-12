import React from 'react';
import { Head } from '@inertiajs/react';
import MainLayout from '../Layouts/MainLayout';
import SectionHeading from '../Components/Common/SectionHeading';
import BrandLogo from '../Components/Common/BrandLogo';
import { COMPANY_INFO } from '../config/company';
import { ABOUT_MOCK_PROPS } from '../data/mockPages';

/**
 * Halaman Tentang Kami (/tentang-kami) — sesuai desain Figma (height ~6087px, #F5F5F5, orb oranye):
 * 1. Hero Banner Oranye dengan foto PT & judul gradient "TENTANG KAMI" (Anton 140px)
 * 2. Sejarah Perusahaan (timeline bar + 2 kartu oranye 2006 Tiongkok & 2023 Semarang)
 * 3. Visi dan Misi (2 glass card sejajar: Visi Kami & grid 2x2 Misi Kami)
 * 4. Tim Kami (grid 2x4 = 8 kartu anggota tim)
 * 5. Sertifikasi dan Legalitas (6 kartu) | Alamat Kantor (Logo, alamat, & Google Maps)
 * 6. Fasilitas (2 kartu besar) | Dokumentasi Kegiatan (grid 3x3 = 9 foto)
 */
export default function About({
    hero = ABOUT_MOCK_PROPS.hero,
    milestones = ABOUT_MOCK_PROPS.milestones,
    vision = ABOUT_MOCK_PROPS.vision,
    missions = ABOUT_MOCK_PROPS.missions,
    team = ABOUT_MOCK_PROPS.team,
    certifications = ABOUT_MOCK_PROPS.certifications,
    facilities = ABOUT_MOCK_PROPS.facilities,
    activities = ABOUT_MOCK_PROPS.activities,
}) {
    const heroData = hero || ABOUT_MOCK_PROPS.hero;
    const milestoneList = Array.isArray(milestones) && milestones.length > 0 ? milestones : ABOUT_MOCK_PROPS.milestones;
    const visionText = vision || ABOUT_MOCK_PROPS.vision;
    const missionList = Array.isArray(missions) && missions.length > 0 ? missions : ABOUT_MOCK_PROPS.missions;
    const teamList = Array.isArray(team) && team.length > 0 ? team : ABOUT_MOCK_PROPS.team;
    const certList = Array.isArray(certifications) && certifications.length > 0 ? certifications : ABOUT_MOCK_PROPS.certifications;
    const facilityList = Array.isArray(facilities) && facilities.length > 0 ? facilities : ABOUT_MOCK_PROPS.facilities;
    const activityList = Array.isArray(activities) && activities.length > 0 ? activities : ABOUT_MOCK_PROPS.activities;

    return (
        <MainLayout>
            <Head title={`Tentang Kami — ${COMPANY_INFO.name}`} />

            <div className="relative overflow-hidden bg-[#F5F5F5]">
                {/* Ambient Orange Orbs */}
                <div
                    aria-hidden="true"
                    className="jian-ambient-orb pointer-events-none absolute -left-[120px] top-[980px] h-[520px] w-[520px] rounded-full opacity-80"
                />
                <div
                    aria-hidden="true"
                    className="jian-ambient-orb pointer-events-none absolute -right-[120px] top-[1950px] h-[600px] w-[600px] rounded-full opacity-85"
                />
                <div
                    aria-hidden="true"
                    className="jian-ambient-orb pointer-events-none absolute -left-[140px] top-[3200px] h-[560px] w-[560px] rounded-full opacity-80"
                />
                <div
                    aria-hidden="true"
                    className="jian-ambient-orb pointer-events-none absolute -right-[110px] top-[4400px] h-[560px] w-[560px] rounded-full opacity-80"
                />

                {/* 1. HERO BANNER TENTANG KAMI */}
                <section className="jian-orange-banner relative min-h-[560px] overflow-hidden text-white lg:min-h-[680px] xl:min-h-[760px]">
                    {/* Foto Pabrik PT Jian di sisi kanan menyatu halus ke latar oranye */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 right-0 w-full opacity-35 lg:w-[54%] lg:opacity-95"
                    >
                        <img
                            src={heroData.image || '/images/factory-jian.jpg'}
                            alt="Fasilitas PT Jian Machinery Indonesia"
                            className="h-full w-full object-cover object-center"
                        />
                        <div
                            className="absolute inset-0"
                            style={{
                                background:
                                    'linear-gradient(90deg, #E15616 0%, rgba(225,86,22,0.88) 28%, rgba(235,134,58,0.35) 68%, rgba(225,86,22,0.12) 100%)',
                            }}
                        />
                        <div
                            className="absolute inset-0"
                            style={{
                                background:
                                    'linear-gradient(180deg, rgba(225,86,22,0.55) 0%, rgba(225,86,22,0) 28%, rgba(225,86,22,0.72) 100%)',
                            }}
                        />
                    </div>

                    <div className="relative z-10 mx-auto flex min-h-[560px] max-w-[1440px] flex-col justify-end px-6 pb-14 pt-32 sm:px-10 lg:min-h-[680px] lg:px-[75px] lg:pb-[68px] xl:min-h-[760px]">
                        <div className="max-w-[780px]">
                            <h1 className="font-anton text-[56px] font-normal uppercase leading-none tracking-tight sm:text-[96px] lg:text-[124px] xl:text-[140px]">
                                <span className="bg-gradient-to-b from-[#F5F5F5] from-[63.56%] to-[#F5F5F5]/20 bg-clip-text text-transparent">
                                    {heroData.title || 'TENTANG KAMI'}
                                </span>
                            </h1>

                            <p className="mt-5 max-w-[746px] text-justify font-spectral text-[17px] leading-[1.45] text-[#F5F5F5] sm:text-[18px]">
                                {heroData.description}
                            </p>
                        </div>
                    </div>
                </section>

                {/* 2. SEJARAH PERUSAHAAN */}
                <section className="relative z-10 mx-auto max-w-[1440px] px-6 py-20 sm:px-10 lg:px-[75px] lg:py-24">
                    <SectionHeading title="Sejarah Perusahaan" align="center" />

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
                    <div className="mt-10 grid grid-cols-1 gap-8 lg:mt-8 lg:grid-cols-2 lg:gap-[63px]">
                        {milestoneList.map((item, idx) => (
                            <article
                                key={item.year || idx}
                                className="jian-btn-gradient flex flex-col gap-6 rounded-[11.82px] p-6 text-white shadow-[0_6px_18px_rgba(225,86,22,0.22)] sm:flex-row sm:items-center sm:p-7"
                            >
                                <div className="h-[220px] w-full shrink-0 overflow-hidden rounded-[12px] bg-white/15 sm:h-[266px] sm:w-[178px]">
                                    <img
                                        src={item.image || '/images/hero-workshop.jpg'}
                                        alt={`${item.year} — ${item.location}`}
                                        loading="lazy"
                                        className="h-full w-full object-cover"
                                    />
                                </div>

                                <div className="min-w-0 flex-1">
                                    <div className="font-figtree text-[28px] font-bold leading-tight text-[#F5F5F5] sm:text-[29.124px]">
                                        {item.year}
                                    </div>
                                    <div className="mt-1 font-figtree text-[18px] font-bold leading-snug text-[#F5F5F5]">
                                        {item.location}
                                    </div>
                                    <p className="mt-3 text-justify font-spectral text-[17px] leading-[1.4] text-[#F5F5F5]/95 sm:text-[18px]">
                                        {item.description}
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                {/* 3. VISI DAN MISI */}
                <section className="relative z-10 mx-auto max-w-[1440px] px-6 py-12 sm:px-10 lg:px-[75px] lg:py-16">
                    <SectionHeading title="Visi dan Misi" align="center" />

                    <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
                        {/* Visi Kami */}
                        <div className="jian-glass-card flex flex-col rounded-[30px] p-8 sm:p-10 lg:col-span-4">
                            <h3 className="text-center font-figtree text-[34px] font-bold leading-tight text-[#3C3C3C] sm:text-[47.116px]">
                                Visi <span className="text-[#E15616]">Kami</span>
                            </h3>
                            <div className="my-auto py-8">
                                <svg
                                    aria-hidden="true"
                                    viewBox="0 0 36 28"
                                    className="mb-3 h-6 w-8 text-[#E15616]"
                                    fill="currentColor"
                                >
                                    <path d="M2 26L7.5 2H16L10.5 26H2ZM19 26L24.5 2H33L27.5 26H19Z" />
                                </svg>
                                <p className="text-center font-figtree text-[19px] font-bold leading-[1.45] text-[#3C3C3C] sm:text-[21px]">
                                    {visionText}
                                </p>
                            </div>
                        </div>

                        {/* Misi Kami */}
                        <div className="jian-glass-card rounded-[30px] p-8 sm:p-10 lg:col-span-8">
                            <h3 className="text-center font-figtree text-[34px] font-bold leading-tight text-[#3C3C3C] sm:text-[47.116px]">
                                Misi <span className="text-[#E15616]">Kami</span>
                            </h3>

                            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
                                {missionList.map((mission) => {
                                    const words = String(mission.title || '').trim().split(/\s+/);
                                    const lastWord = words.length > 1 ? words.pop() : '';
                                    const prefixTitle = words.join(' ');

                                    return (
                                        <div
                                            key={mission.id || mission.title}
                                            className="jian-glass-card rounded-[12px] p-5"
                                        >
                                            <h4 className="font-figtree text-[18px] font-bold leading-snug text-[#3C3C3C]">
                                                {prefixTitle}{' '}
                                                {lastWord && (
                                                    <span className="text-[#E15616]">{lastWord}</span>
                                                )}
                                            </h4>
                                            <p className="mt-2 font-spectral text-[16px] leading-[1.4] text-[#3C3C3C]/90 sm:text-[17px]">
                                                {mission.description}
                                            </p>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </section>

                {/* 4. TIM KAMI */}
                <section className="relative z-10 mx-auto max-w-[1440px] px-6 py-16 sm:px-10 lg:px-[75px] lg:py-20">
                    <SectionHeading title="Tim Kami" align="center" />

                    <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                        {teamList.map((member, idx) => (
                            <article
                                key={`${member.name}-${idx}`}
                                className="jian-glass-card overflow-hidden rounded-[15px] pb-5 transition-transform duration-300 hover:-translate-y-1"
                            >
                                <div className="h-[198px] w-full overflow-hidden rounded-t-[15px] bg-[#E5E5E5]">
                                    <img
                                        src={member.image || '/images/hero-workshop.jpg'}
                                        alt={member.name}
                                        loading="lazy"
                                        className="h-full w-full object-cover"
                                    />
                                </div>
                                <div className="px-4 pt-4 text-center">
                                    <h3 className="font-figtree text-[24px] font-bold leading-snug text-[#E15616] xl:text-[29.124px]">
                                        {member.name}
                                    </h3>
                                    <p className="mt-1 font-figtree text-[17px] font-bold text-[#3C3C3C] sm:text-[18px]">
                                        {member.role}
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                {/* 5. SERTIFIKASI & LEGALITAS | ALAMAT KANTOR */}
                <section className="relative z-10 mx-auto max-w-[1440px] px-6 py-16 sm:px-10 lg:px-[75px] lg:py-20">
                    <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-0">
                        {/* Kiri: Sertifikasi dan Legalitas */}
                        <div className="lg:col-span-7 lg:pr-10">
                            <h2 className="text-center font-figtree text-[34px] font-bold leading-tight text-[#3C3C3C] sm:text-[42px] xl:text-[47.116px]">
                                Sertifikasi dan Legalitas
                            </h2>

                            <div className="jian-glass-card mt-8 rounded-[30px] p-6 sm:p-8">
                                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                    {certList.map((cert, idx) => (
                                        <div
                                            key={`${cert.title}-${idx}`}
                                            className="flex min-h-[126px] flex-col items-center justify-center rounded-[21px] bg-[#F5F5F5] px-5 py-6 text-center shadow-[0_12px_28px_rgba(0,0,0,0.08)]"
                                        >
                                            <span className="font-figtree text-[17px] font-bold text-[#E15616]">
                                                {cert.title}
                                            </span>
                                            <span className="mt-1.5 font-spectral text-[15px] leading-snug text-[#3C3C3C]/85">
                                                {cert.subtitle}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Kanan: Alamat Kantor (dengan pembatas vertikal oranye Figma) */}
                        <div className="lg:col-span-5 lg:border-l-[3px] lg:border-[#ED964B] lg:pl-10">
                            <h2 className="text-center font-figtree text-[34px] font-bold leading-tight text-[#3C3C3C] sm:text-[42px] xl:text-[47.116px]">
                                Alamat Kantor
                            </h2>

                            <div className="jian-glass-card mt-8 flex flex-col items-center rounded-[30px] p-6 text-center sm:p-8">
                                <BrandLogo className="h-[69px] w-auto" />

                                <h3 className="mt-5 font-figtree text-[24px] font-bold leading-snug text-[#3C3C3C] sm:text-[29.124px]">
                                    PT Jian Machinery Indonesia
                                </h3>

                                <p className="mt-3 max-w-[420px] font-spectral text-[17px] leading-[1.45] text-[#3C3C3C] sm:text-[18px]">
                                    {COMPANY_INFO.address}
                                </p>

                                <div className="mt-6 w-full overflow-hidden rounded-[8px] border border-black/10 bg-[#EAEAEA] shadow-inner">
                                    <iframe
                                        title={`Lokasi Google Maps ${COMPANY_INFO.name}`}
                                        src={COMPANY_INFO.googleMapsEmbedUrl}
                                        className="h-[228px] w-full border-0"
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                        allowFullScreen
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 6. FASILITAS | DOKUMENTASI KEGIATAN */}
                <section className="relative z-10 mx-auto max-w-[1440px] px-6 pb-24 pt-12 sm:px-10 lg:px-[75px] lg:pb-32">
                    <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
                        {/* Kiri: Fasilitas */}
                        <div className="lg:col-span-5">
                            <h2 className="text-center font-figtree text-[34px] font-bold leading-tight text-[#3C3C3C] sm:text-[42px] xl:text-[47.116px]">
                                Fasilitas
                            </h2>

                            <div className="jian-glass-card mt-8 space-y-6 rounded-[30px] p-6 sm:p-8">
                                {facilityList.map((facility, idx) => (
                                    <article
                                        key={`${facility.title}-${idx}`}
                                        className="overflow-hidden rounded-[19.38px] bg-white pb-4 shadow-[0_14px_30px_rgba(0,0,0,0.08)]"
                                    >
                                        <div className="h-[220px] w-full overflow-hidden sm:h-[260px]">
                                            <img
                                                src={facility.image || '/images/factory-jian.jpg'}
                                                alt={facility.title}
                                                loading="lazy"
                                                className="h-full w-full object-cover"
                                            />
                                        </div>
                                        <h3 className="mt-4 text-center font-figtree text-[18px] font-bold text-[#3C3C3C]">
                                            {facility.title}
                                        </h3>
                                    </article>
                                ))}
                            </div>
                        </div>

                        {/* Kanan: Dokumentasi Kegiatan */}
                        <div className="lg:col-span-7">
                            <h2 className="text-center font-figtree text-[34px] font-bold leading-tight text-[#3C3C3C] sm:text-[42px] xl:text-[47.116px]">
                                Dokumentasi Kegiatan
                            </h2>

                            <div className="jian-glass-card mt-8 rounded-[30px] p-6 sm:p-8">
                                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
                                    {activityList.map((activity, idx) => (
                                        <article
                                            key={`${activity.title}-${idx}`}
                                            className="overflow-hidden rounded-[9.7px] bg-white pb-3 shadow-[0_8px_18px_rgba(0,0,0,0.07)] transition-transform duration-200 hover:-translate-y-0.5"
                                        >
                                            <div className="h-[140px] w-full overflow-hidden">
                                                <img
                                                    src={activity.image || '/images/hero-workshop.jpg'}
                                                    alt={activity.title}
                                                    loading="lazy"
                                                    className="h-full w-full object-cover"
                                                />
                                            </div>
                                            <p className="mt-2.5 px-2.5 text-center font-spectral text-[14.5px] leading-snug text-[#3C3C3C]">
                                                {activity.title}
                                            </p>
                                        </article>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </MainLayout>
    );
}
