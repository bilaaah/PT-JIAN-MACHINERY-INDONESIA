import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, Compass, Home } from 'lucide-react';
import MainLayout from '../Layouts/MainLayout';
import WhatsAppIcon from '../Components/Common/WhatsAppIcon';
import { COMPANY_INFO } from '../config/company';
import { useLang } from '../i18n/LanguageContext';
import { buildQuickWhatsAppUrl } from '../utils/whatsapp';

const STATUS_CONTENT = Object.freeze({
    404: {
        id: {
            badge: 'Halaman Tidak Ditemukan',
            title: 'Halaman yang Anda Cari Tidak Tersedia',
            description:
                'Tautan mungkin telah dipindahkan, dihapus, atau alamat halaman yang dituju tidak tersedia. Silakan kembali ke beranda atau jelajahi katalog mesin kayu CNC kami.',
        },
        en: {
            badge: 'Page Not Found',
            title: 'The Page You Are Looking For Is Unavailable',
            description:
                'The link may have been moved, removed, or the requested address does not exist. Please return to home or explore our CNC wood machinery catalog.',
        },
    },
    403: {
        id: {
            badge: 'Akses Dibatasi',
            title: 'Akses ke Halaman Ini Tidak Diizinkan',
            description:
                'Anda tidak memiliki izin untuk mengakses halaman ini. Silakan kembali ke beranda atau hubungi tim kami apabila membutuhkan bantuan.',
        },
        en: {
            badge: 'Access Restricted',
            title: 'You Do Not Have Access to This Page',
            description:
                'You do not have permission to view this page. Please return to home or contact our team if you need assistance.',
        },
    },
    500: {
        id: {
            badge: 'Gangguan Server',
            title: 'Terjadi Kendala Sementara di Sistem',
            description:
                'Mohon maaf atas ketidaknyamanannya. Silakan muat ulang halaman beberapa saat lagi atau hubungi tim kami melalui WhatsApp.',
        },
        en: {
            badge: 'Server Error',
            title: 'A Temporary System Issue Occurred',
            description:
                'We apologize for the inconvenience. Please refresh the page shortly or contact our team via WhatsApp.',
        },
    },
    503: {
        id: {
            badge: 'Pemeliharaan Sistem',
            title: 'Layanan Sedang Dalam Pemeliharaan',
            description:
                'Kami sedang melakukan pembaruan sistem untuk menjaga keandalan layanan. Silakan coba kembali beberapa saat lagi.',
        },
        en: {
            badge: 'System Maintenance',
            title: 'Service Currently Under Maintenance',
            description:
                'We are performing system updates to maintain reliability. Please try again in a moment.',
        },
    },
});

const ALLOWED_STATUSES = new Set([403, 404, 500, 503]);

/**
 * Halaman Error Inertia (404, 403, 500, 503).
 * Seluruh teks berasal dari whitelist statis tanpa memantulkan URL/input pengguna.
 */
export default function ErrorPage({ status = 404 }) {
    const { lang } = useLang();
    const isEn = lang === 'en';
    const parsedStatus = Number(status);
    const numericStatus = ALLOWED_STATUSES.has(parsedStatus) ? parsedStatus : 404;
    const entry = STATUS_CONTENT[numericStatus];
    const copy = isEn ? entry.en : entry.id;

    return (
        <MainLayout>
            <Head title={`${numericStatus} — ${copy.badge} | ${COMPANY_INFO.name}`} />

            <section className="relative flex min-h-[78vh] items-center justify-center overflow-hidden bg-[#F5F5F5] px-4 pt-36 pb-20 sm:px-8">
                <div
                    aria-hidden="true"
                    className="jian-ambient-orb pointer-events-none absolute -left-48 top-10 h-[520px] w-[520px] rounded-full opacity-80"
                />
                <div
                    aria-hidden="true"
                    className="jian-ambient-orb pointer-events-none absolute -right-48 bottom-0 h-[540px] w-[540px] rounded-full opacity-85"
                />

                <div className="jian-glass-card relative z-10 w-full max-w-[780px] rounded-[30px] px-6 py-12 text-center sm:px-12 sm:py-16">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#E15616]/25 bg-[#E15616]/10 px-4 py-1.5 font-figtree text-xs sm:text-sm font-bold uppercase tracking-wide text-[#E15616]">
                        <span>Error {numericStatus}</span>
                        <span aria-hidden="true">&bull;</span>
                        <span>{copy.badge}</span>
                    </span>

                    <div
                        aria-hidden="true"
                        className="mt-5 font-anton text-[104px] leading-none tracking-tight sm:text-[148px] lg:text-[176px]"
                    >
                        <span className="bg-gradient-to-b from-[#E15616] via-[#EC9348] to-[#F2C299] bg-clip-text text-transparent">
                            {numericStatus}
                        </span>
                    </div>

                    <h1 className="mt-3 font-figtree text-2xl font-bold leading-snug text-[#3C3C3C] sm:text-4xl">
                        {copy.title}
                    </h1>

                    <p className="mx-auto mt-4 max-w-[580px] font-spectral text-[15px] leading-[1.6] text-[#3C3C3C]/90 sm:text-[17px]">
                        {copy.description}
                    </p>

                    <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
                        <Link
                            href="/"
                            className="jian-btn-gradient inline-flex h-[46px] items-center justify-center gap-2 rounded-[10px] px-7 font-figtree text-[16px] font-bold text-white transition-all"
                        >
                            <Home className="h-4 w-4" />
                            <span>{isEn ? 'Back to Home' : 'Kembali ke Beranda'}</span>
                        </Link>

                        <Link
                            href="/produk"
                            className="jian-glass-card inline-flex h-[46px] items-center justify-center gap-2 rounded-[10px] px-6 font-figtree text-[16px] font-bold text-[#3C3C3C] transition-all hover:bg-white/75"
                        >
                            <Compass className="h-4 w-4 text-[#E15616]" />
                            <span>{isEn ? 'View Machine Catalog' : 'Lihat Katalog Mesin'}</span>
                        </Link>

                        <a
                            href={buildQuickWhatsAppUrl(
                                isEn
                                    ? 'Hello PT JIAN MACHINERY INDONESIA, I would like to consult about CNC woodworking machinery.'
                                    : 'Halo PT JIAN MACHINERY INDONESIA, saya ingin berkonsultasi mengenai mesin kayu CNC.'
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-[46px] items-center justify-center gap-2 rounded-[10px] border border-[#E15616]/35 bg-white/60 px-6 font-figtree text-[16px] font-bold text-[#E15616] transition-colors hover:bg-[#E15616] hover:text-white"
                        >
                            <WhatsAppIcon className="h-4 w-4" />
                            <span>{isEn ? 'Contact Our Team' : 'Hubungi Tim Kami'}</span>
                        </a>
                    </div>

                    <div className="mt-8 border-t border-black/10 pt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-figtree text-sm font-bold text-[#3C3C3C]/80">
                        <Link
                            href="/layanan"
                            className="inline-flex items-center gap-1 hover:text-[#E15616] transition-colors"
                        >
                            <ArrowLeft className="h-3.5 w-3.5" />
                            <span>{isEn ? 'Services' : 'Layanan Kami'}</span>
                        </Link>
                        <Link href="/tentang-kami" className="hover:text-[#E15616] transition-colors">
                            {isEn ? 'About Us' : 'Tentang Kami'}
                        </Link>
                        <Link href="/galeri" className="hover:text-[#E15616] transition-colors">
                            {isEn ? 'Gallery' : 'Galeri'}
                        </Link>
                        <Link href="/kontak" className="hover:text-[#E15616] transition-colors">
                            {isEn ? 'Contact' : 'Kontak'}
                        </Link>
                    </div>
                </div>
            </section>
        </MainLayout>
    );
}
