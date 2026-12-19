import { useLang } from '../../i18n/LanguageContext';

/** Toggle ID | EN (dipakai di Navbar desktop dan mobile). */
export default function LanguageSwitch({ className = '' }) {
    const { lang, setLang, t } = useLang();
    const btn = (code) => (
        <button
            type="button"
            onClick={() => setLang(code.toLowerCase())}
            aria-pressed={lang === code.toLowerCase()}
            className={`cursor-pointer transition-colors ${lang === code.toLowerCase() ? 'text-[#E15616]' : 'text-[#3C3C3C]'}`}
        >
            {code}
        </button>
    );
    return (
        <div role="group" aria-label={t('nav.langLabel')} className={`flex items-center gap-1.5 font-figtree font-bold leading-[22px] ${className}`}>
            {btn('ID')}
            <span className="h-3 w-[2px] bg-[#E15616]" aria-hidden="true" />
            {btn('EN')}
        </div>
    );
}
