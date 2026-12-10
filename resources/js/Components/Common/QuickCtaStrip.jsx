import { Link } from '@inertiajs/react';
import WhatsAppIcon from './WhatsAppIcon';
import { buildQuickWhatsAppUrl } from '../../utils/whatsapp';

/**
 * Strip CTA ringkas untuk halaman subpage (Layanan & Tentang Kami)
 * agar tidak menduplikasi form besar ContactCtaSection yang ada di Beranda / Kontak.
 */
export default function QuickCtaStrip({
    title = 'Butuh Rekomendasi Mesin CNC yang Tepat?',
    subtitle = 'Konsultasikan kebutuhan kapasitas, material, dan anggaran workshop Anda langsung bersama tim teknis kami.',
    whatsappText = 'Halo PT JIAN MACHINERY INDONESIA, saya ingin berkonsultasi mengenai mesin CNC kayu.',
}) {
    return (
        <section className="bg-[#F5F5F5] py-12 sm:py-16">
            <div className="mx-auto max-w-[1300px] px-4 sm:px-8">
                <div className="jian-orange-banner flex flex-col items-start justify-between gap-6 rounded-[30px] p-8 text-[#F5F5F5] shadow-md sm:p-10 lg:flex-row lg:items-center">
                    <div className="max-w-2xl space-y-2">
                        <h2 className="font-anton text-3xl sm:text-4xl lg:text-5xl uppercase leading-none">
                            {title}
                        </h2>
                        <p className="font-spectral text-base sm:text-[18px] leading-[125%] text-[#F5F5F5]/95">
                            {subtitle}
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 shrink-0">
                        <Link
                            href="/kontak"
                            className="jian-glass-card-orange inline-flex h-[44.33px] items-center justify-center rounded-[10px] px-6 font-figtree text-[16px] sm:text-[18px] font-bold text-[#F5F5F5] hover:bg-white/25 transition-all"
                        >
                            Halaman Kontak
                        </Link>
                        <a
                            href={buildQuickWhatsAppUrl(whatsappText)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="jian-btn-gradient inline-flex h-[44.33px] items-center justify-center gap-2 rounded-[10px] px-6 font-figtree text-[16px] sm:text-[18px] font-bold text-white transition-all"
                        >
                            <WhatsAppIcon className="h-4 w-4 text-[#F5F5F5]" />
                            <span>Chat WhatsApp</span>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
