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
        <section id="produk-unggulan" className="relative bg-[#F5F5F5] py-16 sm:py-24 overflow-hidden">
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
                    <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {syncedItems.map((product, index) => (
                            <article
                                key={product.id ?? product.slug ?? index}
                                className="jian-glass-card flex flex-col justify-between rounded-[30px] p-5 sm:p-6 transition-transform duration-300 hover:-translate-y-1"
                            >
                                <div>
                                    <div className="h-[198px] w-full overflow-hidden rounded-t-[16px] bg-white">
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            loading="lazy"
                                            decoding="async"
                                            className="h-full w-full object-contain"
                                        />
                                    </div>

                                    <h3 className="font-figtree mt-4 text-2xl xl:text-[29.12px] font-bold leading-[35px] text-[#3C3C3C]">
                                        {product.name}
                                    </h3>
                                    <p className="font-spectral mt-2.5 text-base sm:text-[18px] leading-[115%] text-[#3C3C3C]">
                                        {product.description}
                                    </p>
                                </div>

                                <div className="mt-6 flex justify-end">
                                    <Link
                                        href={`/produk/${product.slug ?? product.id}`}
                                        className="jian-btn-gradient inline-flex h-[44.33px] w-[165px] items-center justify-center rounded-[10px] font-figtree text-[18px] font-bold leading-[22px] text-white transition-all"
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