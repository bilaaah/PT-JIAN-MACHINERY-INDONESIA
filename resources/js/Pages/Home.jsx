import { Head } from '@inertiajs/react';
import MainLayout from '../Layouts/MainLayout';
import HeroSection from '../Components/Home/HeroSection';
import FeaturedProductsSection from '../Components/Home/FeaturedProductsSection';
import AboutPreviewSection from '../Components/Home/AboutPreviewSection';
import ContactCtaSection from '../Components/Home/ContactCtaSection';
import { useLang } from '../i18n/LanguageContext';
import { HOME_MOCK_PROPS, HOME_MOCK_PROPS_EN } from '../data/mockPages';

/**
 * Halaman Utama / Beranda PT JIAN MACHINERY INDONESIA.
 * Memuat 4 bagian inti: Hero + Tagline, Produk Unggulan, Tentang Singkat, & Tombol/Form WhatsApp.
 */
export default function Home({
    hero,
    featuredProducts,
    aboutPreview,
    ctaBanner,
}) {
    const { lang } = useLang();
    const isEn = lang === 'en';
    const localized = isEn ? HOME_MOCK_PROPS_EN : HOME_MOCK_PROPS;

    const heroData = hero || localized.hero;

    const hasBackendFeatured = Array.isArray(featuredProducts) && featuredProducts.length > 0;
    const featuredData = hasBackendFeatured
        ? {
            ...localized.featuredProducts,
            items: featuredProducts.map((product) => ({
                id: product.slug ?? product.id,
                slug: product.slug,
                name: product.name,
                description: product.short_description || product.description || '',
                image: product.image || '',
                ctaLabel: isEn ? 'View Details' : 'Lihat Detail',
            })),
        }
        : localized.featuredProducts;

    const aboutData = aboutPreview || localized.aboutPreview;
    const ctaData = ctaBanner || localized.ctaBanner;

    return (
        <MainLayout>
            <Head
                title={
                    isEn
                        ? 'Home — PT JIAN MACHINERY INDONESIA | Precision CNC Wood Machinery'
                        : 'Beranda — PT JIAN MACHINERY INDONESIA | Mesin CNC Kayu Presisi'
                }
            />

            <HeroSection data={heroData} />
            <FeaturedProductsSection data={featuredData} />
            <AboutPreviewSection data={aboutData} />
            <ContactCtaSection data={ctaData} />
        </MainLayout>
    );
}