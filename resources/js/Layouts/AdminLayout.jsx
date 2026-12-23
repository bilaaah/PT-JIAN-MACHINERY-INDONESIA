import { Head, Link, router, usePage } from '@inertiajs/react';
import { ExternalLink, LogOut, Package } from 'lucide-react';
import BrandLogo from '../Components/Common/BrandLogo';

export default function AdminLayout({ title, children }) {
    const { props, url } = usePage();
    const backend = props.backend === true;
    const user = props.auth?.user;
    const onProducts = url.startsWith('/admin');

    const logout = () => {
        router.post('/admin/logout');
    };

    return (
        <div className="min-h-screen bg-[#F5F5F5] text-[#3C3C3C]">
            <Head title={`${title} — Admin JIAN`}>
                <meta name="robots" content="noindex,nofollow" />
            </Head>
            <header className="sticky top-0 z-30 border-b border-black/10 bg-white/90 backdrop-blur">
                <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-3 gap-y-2 px-4 py-3 sm:gap-x-6 sm:px-6">
                    <Link href="/admin/produk" aria-label="Admin JIAN"><BrandLogo className="h-9 w-auto" /></Link>
                    <nav aria-label="Menu admin" className="flex items-center gap-1">
                        <Link href="/admin/produk" className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 font-heading text-sm font-bold ${onProducts ? 'bg-brand-orange/10 text-brand-orange' : 'hover:bg-black/5'}`}>
                            <Package className="h-4 w-4" /> Produk
                        </Link>
                    </nav>
                    <span className={`order-last w-full rounded-full text-center sm:order-none sm:ml-auto sm:w-auto px-3 py-1 font-heading text-xs font-bold ${backend ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                        {backend ? 'Terhubung backend' : 'Mode preview: data tersimpan di browser ini'}
                    </span>
                    <a href="/produk" target="_blank" rel="noopener noreferrer" aria-label="Lihat situs" className="ml-auto inline-flex items-center gap-1.5 font-heading text-sm font-bold hover:text-brand-orange sm:ml-0">
                        <span className="max-sm:hidden">Lihat situs</span> <ExternalLink className="h-4 w-4" />
                    </a>
                    {backend && user && (
                        <div className="flex items-center gap-3 border-l border-black/10 pl-3 sm:pl-4">
                            <span className="hidden font-heading text-sm font-bold text-[#3C3C3C] sm:inline" title={user.email}>
                                {user.name}
                            </span>
                            <button
                                type="button"
                                onClick={logout}
                                className="inline-flex items-center gap-1.5 rounded-lg bg-neutral-100 px-3 py-1.5 font-heading text-sm font-bold text-red-600 transition-colors hover:bg-red-50"
                            >
                                <LogOut className="h-4 w-4" />
                                <span>Keluar</span>
                            </button>
                        </div>
                    )}
                </div>
            </header>
            <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">{children}</main>
        </div>
    );
}
