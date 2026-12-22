import { Link } from '@inertiajs/react';
import WhatsAppIcon from '../Common/WhatsAppIcon';
import { useLang } from '../../i18n/LanguageContext';
import { buildQuickWhatsAppUrl } from '../../utils/whatsapp';

export default function HeroSection({ data }) {
    const { eyebrow, titleParts, subtitle, primaryCta, secondaryCta } = data;
    const { lang } = useLang();
    const waText =
        lang === 'en'
            ? 'Hello PT JIAN MACHINERY INDONESIA, I would like to consult about CNC woodworking machinery.'
            : 'Halo PT JIAN MACHINERY INDONESIA, saya ingin konsultasi mengenai mesin CNC kayu.';

    return (
        <section className="relative min-h-[650px] lg:min-h-[980px] overflow-hidden bg-[#F5F5F5] pt-[215px] sm:pt-[270px] lg:pt-[174px] pb-14 lg:pb-24">
            {/* Ambient Orange Radial Glow halus (Ellipse 135) */}
            <div
                aria-hidden="true"
                className="jian-ambient-orb absolute -right-40 -top-10 h-[420px] w-[420px] lg:h-[760px] lg:w-[760px] rounded-full"
            />

            {/* Background Photo: top banner pada mobile fading ke #F5F5F5; sisi kiri blended pada desktop */}
            <div className="pointer-events-none absolute left-0 top-0 h-[310px] sm:h-[380px] lg:h-[980px] w-full lg:w-[54%]">
                <img
                    src="/images/hero-workshop.jpg"
                    alt=""
                    aria-hidden="true"
                    loading="eager"
                    className="jian-hero-photo-mask h-full w-full object-cover object-center lg:object-left"
                />
            </div>

            {/* Frame 9 Glass Accent Card khusus mobile/tablet sisi kanan atas (mengikuti layout Figma mobile) */}
            <div
                aria-hidden="true"
                className="jian-glass-card lg:hidden pointer-events-none absolute right-3 top-[86px] sm:top-[104px] h-[305px] sm:h-[380px] w-[58%] rounded-[14px] sm:rounded-[24px]"
            />

            <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[70px]">
                {/* Glass Background Card sisi kanan desktop (Frame 9: width ~716px, height ~770px, radius 36px) */}
                <div className="relative lg:ml-[350px] xl:ml-[353px]">
                    <div
                        aria-hidden="true"
                        className="jian-glass-card hidden lg:block absolute right-0 top-0 h-[690px] xl:h-[750px] w-[62%] xl:w-[716px] rounded-[36px]"
                    />

                    {/* Blok Konten Hero */}
                    <div className="relative z-10 py-4 sm:py-10 lg:py-[150px] lg:pl-2 lg:pr-8">
                        {/* Eyebrow + Garis Oranye 2px (Frame 1000004115) */}
                        <div className="flex items-end gap-2.5 sm:gap-4 max-w-[923px]">
                            <p className="font-figtree text-[11.5px] sm:text-[18px] font-bold leading-snug sm:leading-[22px] text-[#3C3C3C] shrink-0">
                                {eyebrow}
                            </p>
                            <span
                                aria-hidden="true"
                                className="mb-1 sm:mb-1.5 h-[2px] flex-1 max-w-[423px] bg-[#E15616]"
                            />
                        </div>

                        {/* Giant Anton Headline */}
                        <div className="relative mt-2.5 sm:mt-3 max-w-[960px]">
                            <h1 className="font-anton uppercase text-[#3C3C3C] text-[52px] sm:text-[84px] md:text-[104px] lg:text-[118px] xl:text-[134px] 2xl:text-[140px] leading-none">
                                <span className="inline-flex flex-wrap items-center gap-x-2.5 sm:gap-x-4 gap-y-1.5 sm:gap-y-2">
                                    <span>{titleParts.topFirst}</span>
                                    <span className="inline-flex items-center bg-[#E15616] px-3 sm:px-5 py-0.5 text-[#F5F5F5]">
                                        {titleParts.topHighlight}
                                    </span>
                                </span>
                                <br />
                                <span className="jian-hero-bottom-fade inline-flex flex-wrap items-center gap-x-2.5 sm:gap-x-4 mt-1">
                                    <span>{titleParts.bottomFirst}</span>
                                    <span className="text-[#E15616]">{titleParts.bottomAccent}</span>
                                </span>
                            </h1>
                        </div>

                        {/* Deskripsi Spectral 18px: hanya nama perusahaan yang bold */}
                        <p className="font-spectral relative z-10 mt-4 sm:mt-5 max-w-[924px] text-justify text-[13.5px] sm:text-[18px] font-normal leading-[135%] sm:leading-[125%] text-[#3C3C3C]">
                            {subtitle.startsWith('PT JIAN MACHINERY INDONESIA') ? (
                                <>
                                    <strong className="font-bold">PT JIAN MACHINERY INDONESIA</strong>
                                    {subtitle.slice('PT JIAN MACHINERY INDONESIA'.length)}
                                </>
                            ) : (
                                subtitle
                            )}
                        </p>

                        {/* Tombol CTA (Frame 1000004087) */}
                        <div className="relative z-10 mt-6 sm:mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-[22px]">
                            <Link
                                href="/produk"
                                className="jian-glass-card inline-flex h-[40px] sm:h-[44.33px] items-center justify-center rounded-[10px] px-5 sm:px-8 font-figtree text-[14px] sm:text-[18px] font-bold leading-none sm:leading-[22px] text-[#3C3C3C] transition-all hover:bg-white/60"
                            >
                                {secondaryCta}
                            </Link>

                            <a
                                href={buildQuickWhatsAppUrl(waText)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="jian-btn-gradient inline-flex h-[40px] sm:h-[44.33px] items-center justify-center gap-2 rounded-[10px] px-5 sm:px-8 font-figtree text-[14px] sm:text-[18px] font-bold leading-none sm:leading-[22px] text-white transition-all"
                            >
                                <WhatsAppIcon className="h-4 w-4 text-[#F5F5F5]" />
                                <span>{primaryCta}</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
