import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * Mapping route Inertia untuk mode preview frontend standalone (dev & preview).
 * Route modul tim lain (/produk, /galeri, /kontak, /admin) diarahkan sementara ke ModulePlaceholder.
 */
const INERTIA_ROUTE_MAP = {
    '/': { component: 'Home', props: {} },
    '/layanan': { component: 'Services', props: {} },
    '/tentang-kami': { component: 'About', props: {} },
    '/produk': {
        component: 'ModulePlaceholder',
        props: { moduleTitle: 'Produk' },
    },
    '/galeri': {
        component: 'ModulePlaceholder',
        props: { moduleTitle: 'Galeri' },
    },
    '/kontak': {
        component: 'ModulePlaceholder',
        props: { moduleTitle: 'Kontak' },
    },
    '/admin': {
        component: 'ModulePlaceholder',
        props: { moduleTitle: 'Admin' },
    },
};

function matchInertiaRoute(cleanPath) {
    if (Object.prototype.hasOwnProperty.call(INERTIA_ROUTE_MAP, cleanPath)) {
        return INERTIA_ROUTE_MAP[cleanPath];
    }

    if (cleanPath.startsWith('/produk/')) {
        return {
            component: 'ModulePlaceholder',
            props: { moduleTitle: 'Detail Produk' },
        };
    }

    if (cleanPath.startsWith('/admin/')) {
        return INERTIA_ROUTE_MAP['/admin'];
    }

    return null;
}

function resolveInertiaPayload(rawUrl = '/') {
    const cleanPath = rawUrl.split('?')[0].split('#')[0] || '/';
    const matched = matchInertiaRoute(cleanPath) || INERTIA_ROUTE_MAP['/'];

    return {
        component: matched.component,
        props: matched.props,
        url: rawUrl,
        version: 'frontend-dev-1',
    };
}

function escapeAttrJson(obj) {
    return JSON.stringify(obj)
        .replace(/&/g, '&amp;')
        .replace(/'/g, '&#39;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

function inertiaDevMockPlugin() {
    return {
        name: 'inertia-frontend-dev-bridge',
        configureServer(server) {
            server.middlewares.use((req, res, next) => {
                const url = req.url || '/';
                const cleanPath = url.split('?')[0].split('#')[0];

                if (req.headers['x-inertia'] && matchInertiaRoute(cleanPath)) {
                    const payload = resolveInertiaPayload(url);
                    res.statusCode = 200;
                    res.setHeader('Content-Type', 'application/json');
                    res.setHeader('X-Inertia', 'true');
                    res.setHeader('Vary', 'X-Inertia');
                    res.end(JSON.stringify(payload));
                    return;
                }

                next();
            });
        },
        transformIndexHtml(html, ctx) {
            const payload = resolveInertiaPayload(ctx.originalUrl || '/');
            return html.replace('__INERTIA_PAGE__', escapeAttrJson(payload));
        },
    };
}

export default defineConfig({
    plugins: [react(), tailwindcss(), inertiaDevMockPlugin()],
    build: {
        outDir: 'dist',
        manifest: true,
        rollupOptions: {
            input: 'resources/js/app.jsx',
        },
    },
});
