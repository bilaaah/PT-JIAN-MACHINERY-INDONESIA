import { useEffect, useState } from 'react';
import { ImageOff } from 'lucide-react';
import { useLang } from '../../i18n/LanguageContext';

/**
 * Foto produk dengan placeholder otomatis bila foto kosong atau gagal dimuat.
 */
export default function ProductImage({ src, alt, className = '', loading = 'lazy' }) {
    const { t } = useLang();
    const [failed, setFailed] = useState(!src);
    useEffect(() => setFailed(!src), [src]);

    if (failed) {
        return (
            <div role="img" aria-label={`${alt} — ${t('products.noPhoto')}`} className={`${className} flex flex-col items-center justify-center gap-2 bg-neutral-100 text-brand-placeholder`}>
                <ImageOff className="size-10" aria-hidden="true" />
                <span className="font-heading text-sm font-bold">{t('products.noPhoto')}</span>
            </div>
        );
    }
    return <img src={src} alt={alt} loading={loading} onError={() => setFailed(true)} className={className} />;
}
