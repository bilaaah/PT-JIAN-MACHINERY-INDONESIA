import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { messages } from './messages';

const STORAGE_KEY = 'jian.lang';
export const LANGS = ['id', 'en'];

const LanguageContext = createContext({ lang: 'id', setLang: () => {}, t: (key) => key });

function readStoredLang() {
    try {
        const stored = window.localStorage.getItem(STORAGE_KEY);
        return LANGS.includes(stored) ? stored : 'id';
    } catch {
        return 'id';
    }
}

/**
 * Penyedia bahasa ID/EN untuk seluruh situs. Pilihan bahasa disimpan di browser.
 * Teks statis diambil dari resources/js/i18n/messages/*.js (lihat docs/I18N.md).
 */
export function LanguageProvider({ children }) {
    const [lang, setLangState] = useState(readStoredLang);

    const setLang = useCallback((next) => {
        if (!LANGS.includes(next)) return;
        setLangState(next);
        try {
            window.localStorage.setItem(STORAGE_KEY, next);
        } catch {
            /* storage diblokir: bahasa tetap berlaku selama sesi */
        }
    }, []);

    useEffect(() => {
        document.documentElement.lang = lang;
    }, [lang]);

    // Kunci yang belum diterjemahkan jatuh ke bahasa Indonesia, lalu ke nama kuncinya.
    const t = useCallback(
        (key, vars) => {
            let text = messages[lang]?.[key] ?? messages.id[key] ?? key;
            if (vars) {
                Object.entries(vars).forEach(([name, value]) => {
                    text = text.replaceAll(`{${name}}`, String(value));
                });
            }
            return text;
        },
        [lang]
    );

    const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);
    return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export const useLang = () => useContext(LanguageContext);
