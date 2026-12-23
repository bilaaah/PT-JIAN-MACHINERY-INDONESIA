import SectionHeading from '../Common/SectionHeading';

export default function CoreValuesSection({ data }) {
    const { title, accent, subtitle, items } = data;

    return (
        <section id="nilai-utama" className="relative bg-[#F5F5F5] py-12 sm:py-24 overflow-hidden">
            <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
                <SectionHeading title={title} accent={accent} subtitle={subtitle} />
            </div>

            <div className="mx-auto mt-10 sm:mt-14 max-w-[1440px] space-y-5 sm:space-y-4">
                {items.map((item, idx) => {
                    const isReversed = idx % 2 === 1;

                    return (
                        <div
                            key={item.number}
                            className="grid grid-cols-1 items-center lg:grid-cols-2"
                        >
                            {/* Kolom Teks: 01–05 Anton 53px mobile / 140px desktop + Figtree + Spectral */}
                            <div
                                className={`px-4 py-2 sm:px-8 sm:py-4 lg:px-10 ${
                                    isReversed ? 'lg:order-2' : 'lg:order-1'
                                }`}
                            >
                                <div className="flex items-start sm:items-center gap-3.5 sm:gap-5">
                                    <span className="font-anton text-[53px] sm:text-[108px] xl:text-[132px] leading-none text-[#3C3C3C] shrink-0 text-left sm:text-center w-[62px] sm:w-[136px]">
                                        {item.number}
                                    </span>

                                    <div className="flex-1 space-y-1 sm:space-y-1.5">
                                        <h3 className="font-figtree text-[18px] sm:text-[30px] xl:text-[34px] font-bold leading-tight text-[#3C3C3C]">
                                            {item.title}
                                        </h3>
                                        <p className="font-spectral text-left text-[13px] sm:text-[16px] leading-[1.4] sm:leading-[1.45] text-[#3C3C3C]/90">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Kolom Foto Edge-to-Edge dengan CSS mask halus menyatu ke #F5F5F5 */}
                            <div
                                className={`relative h-[115px] sm:h-[165px] lg:h-[190px] w-full overflow-hidden ${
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
                                    } ${item.imageClass || ''}`}
                                />
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
