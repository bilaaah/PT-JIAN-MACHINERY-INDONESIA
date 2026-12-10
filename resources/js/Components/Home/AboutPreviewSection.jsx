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
        <section className="jian-orange-banner relative overflow-hidden py-16 text-[#F5F5F5] sm:py-20">
            {/* Top-Right Soft Circular Masked Photo (Mask group + Placeholder 1) */}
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
                    className="absolute inset-0 bg-radial from-transparent via-[#E77631]/40 to-[#E15616]"
                />
            </div>

            <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[70px]">
                {/* Bagian Atas: TENTANG KAMI (Anton 140px) + 2006 & 2023 + Tombol Lihat Selengkapnya */}
                <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
                    <div className="lg:col-span-8">
                        <h2 className="font-anton text-[56px] sm:text-[96px] lg:text-[124px] xl:text-[140px] leading-none uppercase text-[#F5F5F5]">
                            {title}
                        </h2>

                        <div className="mt-8 space-y-6 max-w-[860px]">
                            {milestones.map((item) => (
                                <div key={item.year}>
                                    <h3 className="font-figtree text-2xl sm:text-[29.12px] font-bold leading-[35px] text-[#F5F5F5]">
                                        {item.year}
                                    </h3>
                                    <p className="font-spectral mt-1 text-justify text-base sm:text-[18px] leading-[115%] text-[#F5F5F5]">
                                        {item.text}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="lg:col-span-4 flex lg:justify-end">
                        <Link
                            href="/tentang-kami"
                            className="jian-btn-gradient inline-flex h-[57.33px] w-full sm:w-[392px] items-center justify-center rounded-[10px] px-8 font-figtree text-xl sm:text-[29.12px] font-bold leading-[35px] text-white transition-all"
                        >
                            {ctaLabel}
                        </Link>
                    </div>
                </div>

                {/* Bagian Bawah: Kartu Visi Kami & Misi Kami */}
                <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
                    {/* Visi Kami */}
                    <div className="jian-glass-card-orange lg:col-span-4 flex flex-col items-center justify-start rounded-[30px] px-6 py-8 sm:px-[30px] sm:py-[38px]">
                        <h3 className="font-figtree text-3xl sm:text-[47.12px] font-bold leading-[45px] text-[#F5F5F5]">
                            {visionTitle}
                        </h3>
                        <p className="font-figtree mt-6 text-center text-xl sm:text-[26px] xl:text-[30px] font-bold leading-snug text-[#F5F5F5]">
                            &ldquo;{visionText}&rdquo;
                        </p>
                    </div>

                    {/* Misi Kami (4 Kartu 2x2) */}
                    <div className="jian-glass-card-orange lg:col-span-8 flex flex-col items-center rounded-[30px] px-6 py-8 sm:px-[30px] sm:py-[38px]">
                        <h3 className="font-figtree text-3xl sm:text-[47.12px] font-bold leading-[45px] text-[#F5F5F5]">
                            {missionTitle}
                        </h3>

                        <div className="mt-6 grid w-full grid-cols-1 gap-[22px] md:grid-cols-2">
                            {missions.map((mission) => (
                                <div
                                    key={mission.id}
                                    className="jian-glass-card-orange flex flex-col rounded-[8px] p-5"
                                >
                                    <h4 className="font-figtree text-[18px] font-bold leading-[22px] text-[#F5F5F5]">
                                        {mission.title}
                                    </h4>
                                    <p className="font-spectral mt-2.5 text-justify text-base sm:text-[18px] leading-[110%] text-[#F5F5F5]">
                                        {mission.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
