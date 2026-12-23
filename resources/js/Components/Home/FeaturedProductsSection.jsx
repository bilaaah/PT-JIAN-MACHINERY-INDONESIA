import { useMemo } from 'react';
import { Link, usePage } from '@inertiajs/react';
import SectionHeading from '../Common/SectionHeading';
import { findProduct } from '../../data/catalog';
import { loadProducts } from '../../data/productStore';

export default function FeaturedProductsSection({ data }) {
    const { title = 'Produk Unggulan', accent = '', items } = data ?? {};
    const safeItems = Array.isArray(items) ? items : [];
    const backend = usePage()?.props?.backend === true;

    // Saat terhubung backend, gunakan data dari DB secara langsung.
    // Pada mode preview standalone, sinkronkan dengan localStorage katalog/admin terbaru.
    const syncedItems = useMemo(() => {
        if (backend) return safeItems;
        const catalogList = loadProducts();
        return safeItems.map((item) => {
            const matched = findProduct(catalogList, item.id);
            if (!matched) return item;
            return {
                ...item,
                id: matched.slug,
                image: matched.image || item.image,
            };
        });
    }, [safeItems, backend]);

    return (
        <section id="produk-unggulan" className="relative bg-[#F5F5F5] py-12 sm:py-24 overflow-hidden">
            {/* Ambient Orbs halus */}
            <div
                aria-hidden="true"
                className="jian-ambient-orb absolute -left-56 -bottom-24 h-[620px] w-[620px] rounded-full"
            />
            <div
                aria-hidden="true"
                className="jian-ambient-orb absolute -right-56 -bottom-24 h-[620px] w-[620px] rounded-full"
            />

            <div className="relative mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-5">
                <SectionHeading title={title} accent={accent} />

                {syncedItems.length > 0 ? (
                    <div className="mt-8 sm:mt-14 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
                        {syncedItems.map((product, index) => (
                            <article
                                key={product.id ?? product.slug ?? index}
                                className="jian-glass-card flex flex-col justify-between rounded-[16px] sm:rounded-[30px] p-3 sm:p-6 transition-transform duration-300 hover:-translate-y-1"
                            >
                                <div>
                                    <div className="h-[115px] sm:h-[198px] w-full overflow-hidden rounded-t-[10px] sm:rounded-t-[16px] bg-white">
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            loading="lazy"
                                            decoding="async"
                                            className="h-full w-full object-contain"
                                        />
                                    </div>

                                    <h3 className="font-figtree mt-2.5 sm:mt-4 text-[15px] sm:text-2xl xl:text-[26px] font-bold leading-snug text-[#3C3C3C]">
                                        {product.name}
                                    </h3>
                                    <p className="font-spectral mt-1.5 sm:mt-2.5 text-[12px] sm:text-[16px] leading-[1.35] sm:leading-[1.4] text-[#3C3C3C]/90 line-clamp-3 sm:line-clamp-none">
                                        {product.description}
                                    </p>
                                </div>

                                <div className="mt-3 sm:mt-6 flex justify-end">
                                    <Link
                                        href={`/produk/${product.slug ?? product.id}`}
                                        className="jian-btn-gradient inline-flex h-[34px] sm:h-[44.33px] w-full sm:w-[165px] items-center justify-center rounded-[8px] sm:rounded-[10px] font-figtree text-[12.5px] sm:text-[18px] font-bold leading-none text-white transition-all"
                                    >
                                        {product.ctaLabel ?? 'Lihat Detail'}
                                    </Link>
                                </div>
                            </article>
                        ))}
                    </div>
                ) : (
                    <p className="mt-10 text-center font-spectral text-base text-[#3C3C3C]/75">
                        Belum ada produk unggulan yang ditampilkan.
                    </p>
                )}
            </div>
        </section>
    );
}