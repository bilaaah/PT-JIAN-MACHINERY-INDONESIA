import { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { Menu, X } from 'lucide-react';
import BrandLogo from './BrandLogo';
import WhatsAppIcon from './WhatsAppIcon';
import { buildQuickWhatsAppUrl } from '../../utils/whatsapp';

const NAV_ITEMS = [
    { label: 'Beranda', href: '/' },
    { label: 'Produk', href: '/produk' },
    { label: 'Layanan', href: '/layanan' },
    { label: 'Tentang Kami', href: '/tentang-kami' },
    { label: 'Galeri', href: '/galeri' },
    { label: 'Kontak', href: '/kontak' },
];

export default function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [lang, setLang] = useState('ID');
    const page = usePage();
    const currentUrl = page?.url || '/';

    const isActive = (href) => {
        if (href === '/') {
            return currentUrl === '/';
        }
        return !href.startsWith('/#') && currentUrl.startsWith(href);
    };

    const handleNavClick = () => {
        setMobileOpen(false);
    };

    return (
        <header className="fixed inset-x-0 top-0 z-50 px-3 pt-4 sm:px-6 lg:pt-7">
            <div className="jian-glass-card mx-auto flex h-[68px] lg:h-[74px] max-w-[1300px] items-center justify-between rounded-[19px] px-5 sm:px-8 lg:px-10">
                {/* Logo kiri */}
                <Link
                    href="/"
                    onClick={handleNavClick}
                    className="flex shrink-0 items-center rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E15616]"
                    aria-label="Beranda PT Jian Machinery Indonesia"
                >
                    <BrandLogo className="h-10 sm:h-12 w-auto" />
                </Link>

                {/* Menu Tengah Desktop */}
                <nav className="hidden lg:flex items-center gap-[30px]" aria-label="Navigasi utama">
                    {NAV_ITEMS.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`font-figtree text-[18px] font-bold leading-[22px] whitespace-nowrap transition-colors hover:text-[#E15616] ${
                                isActive(item.href) ? 'text-[#E15616]' : 'text-[#3C3C3C]'
                            }`}
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>

                {/* Kanan Desktop: Switch ID|EN + Divider + Tombol Hubungi Kami */}
                <div className="hidden lg:flex items-center gap-[17px]">
                    <div className="flex items-center gap-1.5 font-figtree text-[18px] font-bold leading-[22px]">
                        <button
                            type="button"
                            onClick={() => setLang('ID')}
                            className={`cursor-pointer transition-colors ${
                                lang === 'ID' ? 'text-[#E15616]' : 'text-[#3C3C3C]'
                            }`}
                        >
                            ID
                        </button>
                        <span className="h-3 w-[2px] bg-[#E15616]" aria-hidden="true" />
                        <button
                            type="button"
                            onClick={() => setLang('EN')}
                            className={`cursor-pointer transition-colors ${
                                lang === 'EN' ? 'text-[#E15616]' : 'text-[#3C3C3C]'
                            }`}
                        >
                            EN
                        </button>
                    </div>

                    <span className="h-9 w-[2px] bg-[#E15616]" aria-hidden="true" />

                    <a
                        href={buildQuickWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="jian-btn-gradient inline-flex h-[44px] items-center justify-center gap-2 rounded-[10px] px-7 font-figtree text-[18px] font-bold leading-[22px] text-white transition-all whitespace-nowrap"
                    >
                        <WhatsAppIcon className="h-4 w-4 text-[#F5F5F5]" />
                        <span>Hubungi Kami</span>
                    </a>
                </div>

                {/* Mobile Toggle */}
                <button
                    type="button"
                    onClick={() => setMobileOpen((prev) => !prev)}
                    className="inline-flex lg:hidden items-center justify-center rounded-lg p-2 text-[#3C3C3C] hover:bg-white/50 hover:text-[#E15616] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E15616]"
                    aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
                    aria-expanded={mobileOpen}
                >
                    {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>
            </div>

            {/* Mobile Drawer */}
            {mobileOpen && (
                <div className="lg:hidden mx-auto mt-2 max-w-[1300px] rounded-[19px] bg-[#F5F5F5]/95 p-4 shadow-lg backdrop-blur-md border border-white/60">
                    <nav className="flex flex-col space-y-1" aria-label="Navigasi mobile">
                        {NAV_ITEMS.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={handleNavClick}
                                className={`rounded-lg px-3 py-2.5 font-figtree text-base font-bold transition-colors ${
                                    isActive(item.href)
                                        ? 'bg-[#E15616]/10 text-[#E15616]'
                                        : 'text-[#3C3C3C] hover:bg-black/5'
                                }`}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>
                    <div className="mt-4 flex flex-col gap-2.5 border-t border-black/10 pt-4">
                        <a
                            href={buildQuickWhatsAppUrl()}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="jian-btn-gradient inline-flex h-[44px] w-full items-center justify-center gap-2 rounded-[10px] font-figtree text-base font-bold text-white"
                        >
                            <WhatsAppIcon className="h-4 w-4 text-[#F5F5F5]" />
                            <span>Hubungi Kami</span>
                        </a>
                    </div>
                </div>
            )}
        </header>
    );
}
