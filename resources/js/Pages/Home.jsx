import { Head } from '@inertiajs/react';
import MainLayout from '../Layouts/MainLayout';
import HeroSection from '../Components/Home/HeroSection';
import CoreValuesSection from '../Components/Home/CoreValuesSection';
import FeaturedProductsSection from '../Components/Home/FeaturedProductsSection';
import BusinessScaleSection from '../Components/Home/BusinessScaleSection';
import AboutPreviewSection from '../Components/Home/AboutPreviewSection';
import ContactCtaSection from '../Components/Home/ContactCtaSection';
import { useLang } from '../i18n/LanguageContext';
import { HOME_MOCK_PROPS, HOME_MOCK_PROPS_EN } from '../data/mockPages';

/**
 * Halaman Utama / Beranda PT JIAN MACHINERY INDONESIA.
 * Disusun ketat sesuai informasi resmi perusahaan (tanpa Alur Kerja, Testimoni, dan FAQ).
 */
export default function Home({
    hero,
    coreValues,
    featuredProducts,
    businessScales,
    aboutPreview,
    ctaBanner,
}) {
    const { lang } = useLang();
    const isEn = lang === 'en';
    const localized = isEn ? HOME_MOCK_PROPS_EN : HOME_MOCK_PROPS;

    const heroData = !isEn && hero ? hero : localized.hero;
    const coreValuesData = !isEn && coreValues ? coreValues : localized.coreValues;
    const businessScalesData =
        !isEn && businessScales ? businessScales : localized.businessScales;
    const aboutData = !isEn && aboutPreview ? aboutPreview : localized.aboutPreview;
    const ctaData = !isEn && ctaBanner ? ctaBanner : localized.ctaBanner;

    let featuredData = localized.featuredProducts;
    if (featuredProducts?.items?.length) {
        featuredData = {
            title: isEn ? localized.featuredProducts.title : featuredProducts.title,
            accent: isEn ? localized.featuredProducts.accent : featuredProducts.accent,
            items: featuredProducts.items.map((item) => {
                if (!isEn) return item;
                const translated = localized.featuredProducts.items.find((enItem) => enItem.id === item.id);
                return translated
                    ? { ...item, name: translated.name, description: translated.description, ctaLabel: translated.ctaLabel }
                    : { ...item, ctaLabel: 'View Details' };
            }),
        };
    }

    return (
        <MainLayout>
            <Head
                title={
                    isEn
                        ? 'Home — PT JIAN MACHINERY INDONESIA | CNC Woodworking Machines'
                        : 'Beranda — PT JIAN MACHINERY INDONESIA | Jual Mesin Kayu CNC'
                }
            />

            <HeroSection data={heroData} />
            <CoreValuesSection data={coreValuesData} />
            <FeaturedProductsSection data={featuredData} />
            <BusinessScaleSection data={businessScalesData} />
            <AboutPreviewSection data={aboutData} />
            <ContactCtaSection data={ctaData} />
        </MainLayout>
    );
}
