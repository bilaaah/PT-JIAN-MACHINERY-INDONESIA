import { Link } from '@inertiajs/react';

export default function AboutPreviewSection({ data }) {
    const {
        title,
        milestones = [],
        ctaLabel,
        visionTitle,
        visionText,
        missionTitle,
        missions,
        image,
    } = data;

    return (
        <section className="relative overflow-hidden bg-[#E15616] py-16 text-[#F5F5F5] sm:py-20">
            {/* Top-Right Soft Circular Masked Photo */}
            <div className="pointer-events-none absolute -right-24 -top-24 h-[520px] w-[520px] sm:h-[680px] sm:w-[680px] lg:h-[780px] lg:w-[780px] rounded-full overflow-hidden opacity-75">
                <img
                    src={image}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="h-full w-full object-cover"
                />
                <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-radial from-transparent via-[#E15616]/45 to-[#E15616]"
                />
            </div>

            <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[70px]">
                {/* Bagian Atas: TENTANG KAMI + 2006 & 2023 + Tombol Lihat Selengkapnya */}
                <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
                    <div className="lg:col-span-8">
                        <h2 className="font-anton text-[56px] sm:text-[96px] lg:text-[124px] xl:text-[140px] leading-none uppercase text-[#F5F5F5]">
                            {title}
                        </h2>

                        <div className="mt-8 space-y-6 max-w-[860px]">
                            {milestones.map((item) => (
                                <div key={item.year}>
                                    <h3 className="font-figtree text-xl sm:text-[24px] font-bold leading-snug text-[#F5F5F5]">
                                        {item.year}
                                    </h3>
                                    <p className="font-spectral mt-1 text-[15px] sm:text-[16px] leading-[1.48] text-[#F5F5F5]/95">
                                        {item.text}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="lg:col-span-4 flex lg:justify-end">
                        <Link
                            href="/tentang-kami"
                            className="inline-flex h-[54px] w-full sm:w-[340px] items-center justify-center rounded-[10px] bg-[linear-gradient(95.37deg,#E15616_36.92%,#DF761E_72.03%,#FFAB62_101.92%)] px-7 font-figtree text-[18px] sm:text-[22px] font-bold leading-none text-white shadow-[0_4px_12px_rgba(0,0,0,0.25)] transition-all hover:brightness-105"
                        >
                            {ctaLabel}
                        </Link>
                    </div>
                </div>

                {/* Bagian Bawah: Kartu Visi Kami & Misi Kami (Putih Bersih presisi) */}
                <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
                    {/* Visi Kami */}
                    {(() => {
                        const vWords = String(visionTitle || '').trim().split(/\s+/);
                        const vLast = vWords.length > 1 ? vWords.pop() : '';

                        return (
                            <div className="lg:col-span-4 flex flex-col justify-between rounded-[30px] border border-white/70 bg-[#F5F5F5]/95 px-6 py-9 sm:px-[30px] sm:py-[38px] shadow-[0_24px_48px_rgba(60,60,60,0.16)] backdrop-blur-md">
                                <h3 className="text-center font-figtree text-2xl sm:text-[32px] xl:text-[36px] font-bold leading-tight text-[#3C3C3C]">
                                    {vWords.join(' ')}{' '}
                                    {vLast && <span className="text-[#E15616]">{vLast}</span>}
                                </h3>
                                <div className="my-auto w-full py-6">
                                    <svg
                                        aria-hidden="true"
                                        viewBox="0 0 36 28"
                                        className="mb-3 h-5 w-7 text-[#E15616]"
                                        fill="currentColor"
                                    >
                                        <path d="M2 26L7.5 2H16L10.5 26H2ZM19 26L24.5 2H33L27.5 26H19Z" />
                                    </svg>
                                    <p className="font-figtree text-center text-lg sm:text-[19px] xl:text-[21px] font-bold leading-[1.48] text-[#3C3C3C]">
                                        {visionText}
                                    </p>
                                </div>
                            </div>
                        );
                    })()}

                    {/* Misi Kami (4 Kartu 2x2) */}
                    {(() => {
                        const mWords = String(missionTitle || '').trim().split(/\s+/);
                        const mLast = mWords.length > 1 ? mWords.pop() : '';

                        return (
                            <div className="lg:col-span-8 flex flex-col items-center rounded-[30px] border border-white/70 bg-[#F5F5F5]/95 px-6 py-9 sm:px-[30px] sm:py-[38px] shadow-[0_24px_48px_rgba(60,60,60,0.16)] backdrop-blur-md">
                                <h3 className="text-center font-figtree text-2xl sm:text-[32px] xl:text-[36px] font-bold leading-tight text-[#3C3C3C]">
                                    {mWords.join(' ')}{' '}
                                    {mLast && <span className="text-[#E15616]">{mLast}</span>}
                                </h3>

                                <div className="mt-7 grid w-full grid-cols-1 gap-5 md:grid-cols-2">
                                    {missions.map((mission) => {
                                        const words = String(mission.title || '').trim().split(/\s+/);
                                        const lastWord = words.length > 1 ? words.pop() : '';
                                        const prefixTitle = words.join(' ');

                                        return (
                                            <div
                                                key={mission.id}
                                                className="flex flex-col rounded-[14px] border border-black/8 bg-white p-5 shadow-[0_6px_18px_rgba(60,60,60,0.06)]"
                                            >
                                                <h4 className="font-figtree text-[16px] sm:text-[17px] font-bold leading-snug text-[#3C3C3C]">
                                                    {prefixTitle}{' '}
                                                    {lastWord && (
                                                        <span className="text-[#E15616]">{lastWord}</span>
                                                    )}
                                                </h4>
                                                <p className="font-spectral mt-2 text-[14.5px] sm:text-[15px] leading-[1.45] text-[#3C3C3C]/90">
                                                    {mission.description}
                                                </p>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        );
                    })()}
                </div>
            </div>
        </section>
    );
}
