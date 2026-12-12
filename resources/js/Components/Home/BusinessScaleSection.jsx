import { Link } from '@inertiajs/react';
import SectionHeading from '../Common/SectionHeading';

export default function BusinessScaleSection({ data }) {
    const { title, items } = data;

    return (
        <section className="relative bg-[#F5F5F5] py-16 sm:py-24 overflow-hidden">
            {/* Ambient Orbs halus */}
            <div
                aria-hidden="true"
                className="jian-ambient-orb absolute -left-56 -top-20 h-[620px] w-[620px] rounded-full"
            />
            <div
                aria-hidden="true"
                className="jian-ambient-orb absolute -right-56 -top-20 h-[620px] w-[620px] rounded-full"
            />

            <div className="relative mx-auto max-w-[1326px] px-4 sm:px-6 lg:px-5">
                <SectionHeading title={title} />

                <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-[40px]">
                    {items.map((scale) => (
                        <article
                            key={scale.id}
                            className="jian-glass-card flex min-h-[460px] lg:min-h-[502px] flex-col justify-between rounded-[30px] p-8 sm:p-10 lg:p-[48px] text-center"
                        >
                            <div>
                                <h3 className="font-figtree flex min-h-[64px] lg:min-h-[76px] items-center justify-center text-2xl sm:text-[30px] xl:text-[34px] font-bold leading-tight text-[#3C3C3C]">
                                    {scale.title}
                                </h3>
                                <p className="font-spectral mt-5 text-left text-[15px] sm:text-[16px] leading-[1.45] text-[#3C3C3C]/90">
                                    {scale.description}
                                </p>
                            </div>

                            <Link
                                href={`/produk?skala=${scale.id}`}
                                className="jian-btn-gradient mt-8 inline-flex h-[44.33px] w-full items-center justify-center rounded-[10px] font-figtree text-[16px] font-bold leading-none text-white transition-all"
                            >
                                {scale.ctaLabel}
                            </Link>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
