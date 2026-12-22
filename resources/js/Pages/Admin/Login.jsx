import { useState } from 'react';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { ArrowLeft, Eye, EyeOff, Lock, Mail } from 'lucide-react';
import BrandLogo from '../../Components/Common/BrandLogo';

export default function Login() {
    const { props } = usePage();
    const flash = props.flash || {};
    const [showPassword, setShowPassword] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();
        post('/admin/login', {
            onFinish: () => reset('password'),
        });
    };

    return (
        <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#F5F5F5] px-4 py-12 text-[#3C3C3C]">
            <Head title="Login Admin — PT JIAN MACHINERY INDONESIA">
                <meta name="robots" content="noindex,nofollow" />
            </Head>

            <div
                aria-hidden="true"
                className="jian-ambient-orb pointer-events-none absolute -left-44 top-10 h-[520px] w-[520px] rounded-full opacity-80"
            />
            <div
                aria-hidden="true"
                className="jian-ambient-orb pointer-events-none absolute -right-44 bottom-0 h-[540px] w-[540px] rounded-full opacity-85"
            />

            <div className="relative z-10 w-full max-w-md">
                <div className="mb-6 text-center">
                    <Link href="/" className="inline-flex items-center justify-center" aria-label="Beranda PT JIAN">
                        <BrandLogo className="h-14 w-auto" />
                    </Link>
                    <h1 className="mt-4 font-heading text-2xl font-extrabold text-[#3C3C3C]">
                        Panel Admin Produk
                    </h1>
                    <p className="mt-1 font-serif text-sm text-brand-muted">
                        Masuk untuk mengelola katalog mesin kayu PT JIAN MACHINERY INDONESIA.
                    </p>
                </div>

                <div className="jian-glass-card rounded-[26px] bg-white/80 p-6 sm:p-8">
                    {flash.success && (
                        <p role="status" className="mb-4 rounded-lg bg-emerald-50 px-4 py-3 font-heading text-sm font-bold text-emerald-800">
                            {flash.success}
                        </p>
                    )}
                    {flash.error && (
                        <p role="alert" className="mb-4 rounded-lg bg-red-50 px-4 py-3 font-heading text-sm font-bold text-red-700">
                            {flash.error}
                        </p>
                    )}

                    <form onSubmit={submit} noValidate className="space-y-4">
                        <div>
                            <label htmlFor="email" className="mb-1.5 block font-heading text-sm font-bold">
                                Email Admin
                            </label>
                            <div className="relative">
                                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-muted" aria-hidden="true" />
                                <input
                                    id="email"
                                    type="email"
                                    autoComplete="email"
                                    required
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    aria-invalid={Boolean(errors.email)}
                                    aria-describedby={errors.email ? 'email-error' : undefined}
                                    placeholder="admin@jianmachinery.co.id"
                                    className="w-full rounded-lg border border-neutral-300 bg-white py-2.5 pl-10 pr-4 text-sm focus:border-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange/30"
                                />
                            </div>
                            {errors.email && (
                                <p id="email-error" role="alert" className="mt-1 text-xs font-semibold text-red-600">
                                    {errors.email}
                                </p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="password" className="mb-1.5 block font-heading text-sm font-bold">
                                Kata Sandi
                            </label>
                            <div className="relative">
                                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-muted" aria-hidden="true" />
                                <input
                                    id="password"
                                    type={showPassword ? 'text' : 'password'}
                                    autoComplete="current-password"
                                    required
                                    value={data.password}
                                    onChange={(e) => setData('password', e.target.value)}
                                    aria-invalid={Boolean(errors.password)}
                                    aria-describedby={errors.password ? 'password-error' : undefined}
                                    placeholder="••••••••"
                                    className="w-full rounded-lg border border-neutral-300 bg-white py-2.5 pl-10 pr-11 text-sm focus:border-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange/30"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword((prev) => !prev)}
                                    aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-brand-muted hover:text-brand-orange"
                                >
                                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                </button>
                            </div>
                            {errors.password && (
                                <p id="password-error" role="alert" className="mt-1 text-xs font-semibold text-red-600">
                                    {errors.password}
                                </p>
                            )}
                        </div>

                        <label className="flex cursor-pointer items-center gap-2 text-sm text-[#3C3C3C]">
                            <input
                                type="checkbox"
                                checked={data.remember}
                                onChange={(e) => setData('remember', e.target.checked)}
                                className="h-4 w-4 rounded border-neutral-300 text-brand-orange focus:ring-brand-orange/40"
                            />
                            <span className="font-heading font-semibold">Ingat sesi saya</span>
                        </label>

                        <button
                            type="submit"
                            disabled={processing}
                            className="jian-btn-gradient mt-2 w-full rounded-[10px] px-5 py-3 font-heading text-sm font-bold text-white transition-all disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {processing ? 'Memproses...' : 'Masuk ke Panel Admin'}
                        </button>
                    </form>
                </div>

                <div className="mt-6 text-center">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-1.5 font-heading text-sm font-bold text-[#3C3C3C]/80 transition-colors hover:text-brand-orange"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        <span>Kembali ke Beranda</span>
                    </Link>
                </div>
            </div>
        </div>
    );
}
