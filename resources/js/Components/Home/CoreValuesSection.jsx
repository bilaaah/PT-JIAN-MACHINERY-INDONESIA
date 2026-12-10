import SectionHeading from '../Common/SectionHeading';

export default function CoreValuesSection({ data }) {
    const { title, accent, subtitle, items } = data;

    return (
        <section id="nilai-utama" className="relative bg-[#F5F5F5] py-16 sm:py-24 overflow-hidden">
            <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
                <SectionHeading title={title} accent={accent} subtitle={subtitle} />
            </div>

            <div className="mx-auto mt-14 max-w-[1440px] space-y-6 sm:space-y-2">
                {items.map((item, idx) => {
                    const isReversed = idx % 2 === 1;

                    return (
                        <div
                            key={item.number}
                            className="grid grid-cols-1 items-center lg:grid-cols-2"
                        >
                            {/* Kolom Teks: 01–05 Anton 140px + Figtree 47px + Spectral 18px */}
                            <div
                                className={`px-4 py-4 sm:px-8 lg:px-10 ${
                                    isReversed ? 'lg:order-2' : 'lg:order-1'
                                }`}
                            >
                                <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
                                    <span className="font-anton text-[88px] sm:text-[116px] xl:text-[140px] leading-none text-[#3C3C3C] shrink-0 text-left sm:text-center sm:w-[144px]">
                                        {item.number}
                                    </span>

                                    <div className="flex-1 space-y-1.5">
                                        <h3 className="font-figtree text-2xl sm:text-[36px] xl:text-[47.12px] font-bold leading-tight xl:leading-[45px] text-[#3C3C3C]">
                                            {item.title}
                                        </h3>
                                        <p className="font-spectral text-justify text-base sm:text-[18px] leading-[115%] text-[#3C3C3C]">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Kolom Foto Edge-to-Edge dengan CSS mask halus menyatu ke #F5F5F5 */}
                            <div
                                className={`relative h-[160px] w-full overflow-hidden ${
                                    isReversed ? 'lg:order-1' : 'lg:order-2'
                                }`}
                            >
                                <img
                                    src={item.image}
                                    alt={item.imageAlt}
                                    loading="lazy"
                                    decoding="async"
                                    className={`h-full w-full object-cover ${
                                        isReversed
                                            ? 'jian-photo-fade-from-right'
                                            : 'jian-photo-fade-from-left'
                                    }`}
                                />
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
