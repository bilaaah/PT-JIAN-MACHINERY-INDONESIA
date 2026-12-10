import { COMPANY_INFO } from '../../config/company';

/**
 * Menampilkan logo resmi PT JIAN MACHINERY INDONESIA dengan fallback aman.
 */
export default function BrandLogo({ className = 'h-9 w-auto', showText = false }) {
    return (
        <div className="inline-flex items-center gap-2.5 select-none">
            <img
                src={COMPANY_INFO.logoPath}
                alt={COMPANY_INFO.name}
                className={`${className} object-contain`}
                loading="eager"
                decoding="async"
            />
            {showText && (
                <div className="hidden sm:flex flex-col leading-tight">
                    <span className="text-xs font-extrabold tracking-wider text-ink-900">
                        PT JIAN MACHINERY
                    </span>
                    <span className="text-[10px] font-semibold tracking-widest text-brand-600">
                        INDONESIA
                    </span>
                </div>
            )}
        </div>
    );
}
