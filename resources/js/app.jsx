import '../css/app.css';
import { createRoot } from 'react-dom/client';
import { createInertiaApp } from '@inertiajs/react';
import { LanguageProvider } from './i18n/LanguageContext';

const pages = import.meta.glob('./Pages/**/*.jsx');

createInertiaApp({
    title: (title) => (title ? title : 'PT JIAN MACHINERY INDONESIA'),
    resolve: async (name) => {
        const importPage = pages[`./Pages/${name}.jsx`];
        if (!importPage) {
            throw new Error(`Halaman Inertia "${name}" tidak ditemukan.`);
        }
        const module = await importPage();
        return module.default;
    },
    setup({ el, App, props }) {
        createRoot(el).render(
            <LanguageProvider>
                <App {...props} />
            </LanguageProvider>
        );
    },
    progress: {
        color: '#EA580C',
    },
});
