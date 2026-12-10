import { Link } from '@inertiajs/react';
import { ExternalLink } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { COMPANY_INFO } from '../../config/company';
import { buildQuickWhatsAppUrl } from '../../utils/whatsapp';

function InstagramSolidIcon({ className = 'h-[35px] w-[35px]' }) {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
            <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6Zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
        </svg>
    );
}

function FacebookSolidIcon({ className = 'h-[35px] w-[35px]' }) {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
            <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02Z" />
        </svg>
    );
}

export default function Footer() {
    return (
        <footer className="relative bg-[#F5F5F5] px-4 py-12 sm:px-8 overflow-hidden">
            {/* Ambient Orbs halus (Ellipse 133 & 134) */}
            <div
                aria-hidden="true"
                className="jian-ambient-orb absolute -left-56 -bottom-24 h-[620px] w-[620px] rounded-full"
            />
            <div
                aria-hidden="true"
                className="jian-ambient-orb absolute -right-56 -bottom-24 h-[620px] w-[620px] rounded-full"
            />

            <div className="jian-glass-card relative mx-auto max-w-[1340px] rounded-[30px] px-6 py-8 sm:px-[60px] sm:pt-[34px] sm:pb-[20px]">
                <div className="flex flex-col justify-between gap-10 lg:flex-row">
                    {/* Kiri: Logo + Perusahaan + Alamat + Box Lokasi */}
                    <div className="max-w-[381px] space-y-3">
                        <BrandLogo className="h-[69px] w-auto" />

                        <div>
                            <p className="font-figtree text-2xl sm:text-[29.12px] font-bold leading-[35px] text-[#3C3C3C]">
                                PT Jian Machinery Indonesia
                            </p>
                            <p className="font-spectral mt-1 text-base sm:text-[18px] leading-[115%] text-[#3C3C3C]">
                                {COMPANY_INFO.address}
                            </p>
                        </div>

                        {/* Google Maps Lokasi PT JIAN MACHINERY INDONESIA (380x228.6) */}
                        <div className="w-full max-w-[380px] space-y-2">
                            <div className="h-[228px] w-full overflow-hidden rounded-xl border border-black/10 bg-[#D9D9D9]/60 shadow-2xs">
                                <iframe
                                    title="Lokasi PT JIAN MACHINERY INDONESIA di Google Maps"
                                    src={COMPANY_INFO.googleMapsEmbedUrl}
                                    className="h-full w-full border-0"
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    allowFullScreen
                                />
                            </div>
                            <a
                                href={COMPANY_INFO.googleMapsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 font-figtree text-xs font-bold text-[#E15616] hover:underline"
                            >
                                <span>Buka di Google Maps</span>
                                <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                        </div>
                    </div>

                    {/* Kanan: Navigasi + Hubungi Kami + Sosmed (selaras pojok kanan bawah blok atas) */}
                    <div className="flex flex-col justify-end gap-8 lg:items-end">
                        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:gap-10">
                            {/* Kolom Navigasi */}
                            <div className="space-y-4">
                                <h3 className="font-figtree text-[18px] font-bold leading-[22px] text-[#3C3C3C]">
                                    Navigasi
                                </h3>
                                <ul className="space-y-2.5 font-spectral text-[18px] leading-[100%] text-[#3C3C3C]">
                                    <li>
                                        <Link href="/" className="hover:text-[#E15616] transition-colors">
                                            Beranda
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href="/produk"
                                            className="hover:text-[#E15616] transition-colors"
                                        >
                                            Produk
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href="/layanan"
                                            className="hover:text-[#E15616] transition-colors"
                                        >
                                            Layanan
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href="/tentang-kami"
                                            className="hover:text-[#E15616] transition-colors"
                                        >
                                            Tentang Kami
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href="/galeri"
                                            className="hover:text-[#E15616] transition-colors"
                                        >
                                            Galeri
                                        </Link>
                                    </li>
                                </ul>
                            </div>

                            {/* Kolom Hubungi Kami */}
                            <div className="space-y-4 max-w-[280px]">
                                <h3 className="font-figtree text-[18px] font-bold leading-[22px] text-[#3C3C3C]">
                                    Hubungi Kami
                                </h3>
                                <div className="space-y-3 font-spectral text-[18px] leading-[115%] text-[#3C3C3C]">
                                    <p>
                                        Email:{' '}
                                        <a
                                            href={`mailto:${COMPANY_INFO.email}`}
                                            className="hover:text-[#E15616] transition-colors break-all"
                                        >
                                            {COMPANY_INFO.email}
                                        </a>
                                    </p>
                                    <div className="space-y-0.5">
                                        <p>WhatsApp:</p>
                                        <p>
                                            <a
                                                href={buildQuickWhatsAppUrl(
                                                    'Halo PT JIAN MACHINERY INDONESIA, saya ingin konsultasi mesin CNC kayu.',
                                                    COMPANY_INFO.whatsapp.primary
                                                )}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="hover:text-[#E15616] transition-colors"
                                            >
                                                +62 812 5225 9862
                                            </a>
                                        </p>
                                        <p>
                                            <a
                                                href={buildQuickWhatsAppUrl(
                                                    'Halo PT JIAN MACHINERY INDONESIA, saya ingin konsultasi mesin CNC kayu.',
                                                    COMPANY_INFO.whatsapp.secondary
                                                )}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="hover:text-[#E15616] transition-colors"
                                            >
                                                +62 811 2917 136
                                            </a>
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Ikon Sosial Media */}
                        <div className="flex items-center gap-3 text-[#3C3C3C]">
                            <a
                                href={COMPANY_INFO.social.instagram.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Instagram ${COMPANY_INFO.social.instagram.label}`}
                                className="hover:text-[#E15616] transition-colors"
                            >
                                <InstagramSolidIcon className="h-[35px] w-[35px]" />
                            </a>
                            <a
                                href={COMPANY_INFO.social.facebook.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Facebook ${COMPANY_INFO.social.facebook.label}`}
                                className="hover:text-[#E15616] transition-colors"
                            >
                                <FacebookSolidIcon className="h-[35px] w-[35px]" />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Divider & Copyright Bar */}
                <div className="mt-8 border-t-[1.4px] border-[#666666]/50 pt-4 flex flex-col items-center justify-between gap-3 sm:flex-row font-spectral text-sm sm:text-[18px] leading-[100%] text-[#666666]">
                    <p>
                        Copyright &copy; 2026 : PT Jian Machinery Indonesia. All rights reserved.
                    </p>
                    <div className="flex items-center gap-5">
                        <Link href="/tentang-kami" className="hover:text-[#E15616] transition-colors">
                            Privacy Policy
                        </Link>
                        <Link href="/layanan" className="hover:text-[#E15616] transition-colors">
                            Terms of Service
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
