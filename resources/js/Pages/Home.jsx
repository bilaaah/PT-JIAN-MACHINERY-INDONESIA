import { Head } from '@inertiajs/react';
import MainLayout from '../Layouts/MainLayout';
import HeroSection from '../Components/Home/HeroSection';
import CoreValuesSection from '../Components/Home/CoreValuesSection';
import FeaturedProductsSection from '../Components/Home/FeaturedProductsSection';
import BusinessScaleSection from '../Components/Home/BusinessScaleSection';
import WorkflowSection from '../Components/Home/WorkflowSection';
import TestimonialsSection from '../Components/Home/TestimonialsSection';
import AboutPreviewSection from '../Components/Home/AboutPreviewSection';
import FaqSection from '../Components/Home/FaqSection';
import ContactCtaSection from '../Components/Home/ContactCtaSection';
import { HOME_MOCK_PROPS } from '../data/mockPages';

/**
 * Halaman Utama / Beranda PT JIAN MACHINERY INDONESIA.
 * Menerima props langsung dari Laravel HomeController (dengan fallback mock terstruktur).
 */
export default function Home({
    hero = HOME_MOCK_PROPS.hero,
    coreValues = HOME_MOCK_PROPS.coreValues,
    featuredProducts = HOME_MOCK_PROPS.featuredProducts,
    businessScales = HOME_MOCK_PROPS.businessScales,
    workflow = HOME_MOCK_PROPS.workflow,
    testimonials = HOME_MOCK_PROPS.testimonials,
    aboutPreview = HOME_MOCK_PROPS.aboutPreview,
    faqs = HOME_MOCK_PROPS.faqs,
    ctaBanner = HOME_MOCK_PROPS.ctaBanner,
}) {
    return (
        <MainLayout>
            <Head title="Beranda — PT JIAN MACHINERY INDONESIA | Mesin CNC Kayu Presisi" />

            <HeroSection data={hero} />
            <CoreValuesSection data={coreValues} />
            <FeaturedProductsSection data={featuredProducts} />
            <BusinessScaleSection data={businessScales} />
            <WorkflowSection
                data={workflow}
                ctaLabel="Lihat Layanan Lengkap"
                ctaHref="/layanan"
            />
            <TestimonialsSection data={testimonials} />
            <AboutPreviewSection data={aboutPreview} />
            <FaqSection data={faqs} />
            <ContactCtaSection data={ctaBanner} />
        </MainLayout>
    );
}
