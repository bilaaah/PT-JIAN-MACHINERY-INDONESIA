import SectionHeading from '../Common/SectionHeading';

export default function TestimonialsSection({ data }) {
    const { title, items } = data;

    return (
        <section id="testimoni" className="relative bg-[#F5F5F5] py-16 sm:py-24 overflow-hidden">
            <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
                <SectionHeading title={title} />

                <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-[40px] lg:-mx-14">
                    {items.map((item) => (
                        <article
                            key={item.id}
                            className="jian-glass-card flex flex-col justify-between rounded-[30px] p-5"
                        >
                            <div>
                                <div className="flex items-center gap-3.5">
                                    <div className="flex h-[72px] w-[72px] sm:h-[91px] sm:w-[91px] shrink-0 items-center justify-center rounded-full bg-[#D9D9D9] font-figtree text-2xl font-bold text-[#3C3C3C]">
                                        {item.name.charAt(0)}
                                    </div>

                                    <div className="min-w-0">
                                        <h3 className="font-figtree truncate text-xl sm:text-[26px] xl:text-[29.12px] font-bold leading-[35px] text-[#3C3C3C]">
                                            {item.name}
                                        </h3>
                                        <p className="font-spectral mt-1 text-sm sm:text-[18px] leading-[110%] text-[#3C3C3C]">
                                            {item.quote}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-5 aspect-[554/311] w-full overflow-hidden rounded-xl bg-[#D9D9D9]">
                                <img
                                    src={item.image}
                                    alt={`Dokumentasi klien ${item.name}`}
                                    loading="lazy"
                                    decoding="async"
                                    className="h-full w-full object-cover"
                                />
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
