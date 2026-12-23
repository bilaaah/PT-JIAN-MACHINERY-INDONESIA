import { useCallback, useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, RefreshCw, ShieldCheck, X } from 'lucide-react';

const TURNSTILE_SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

let turnstileScriptPromise = null;

function loadTurnstileScript() {
    if (typeof window === 'undefined') {
        return Promise.reject(new Error('Window tidak tersedia.'));
    }

    if (window.turnstile && typeof window.turnstile.render === 'function') {
        return Promise.resolve(window.turnstile);
    }

    if (turnstileScriptPromise) {
        return turnstileScriptPromise;
    }

    turnstileScriptPromise = new Promise((resolve, reject) => {
        const existing = document.querySelector(`script[src="${TURNSTILE_SCRIPT_SRC}"]`);

        const handleLoad = () => {
            if (window.turnstile && typeof window.turnstile.render === 'function') {
                resolve(window.turnstile);
            } else {
                turnstileScriptPromise = null;
                reject(new Error('Turnstile API tidak siap.'));
            }
        };

        const handleError = () => {
            turnstileScriptPromise = null;
            reject(new Error('Gagal memuat skrip Cloudflare Turnstile.'));
        };

        if (existing) {
            existing.addEventListener('load', handleLoad, { once: true });
            existing.addEventListener('error', handleError, { once: true });
            return;
        }

        const script = document.createElement('script');
        script.src = TURNSTILE_SCRIPT_SRC;
        script.async = true;
        script.defer = true;
        script.addEventListener('load', handleLoad, { once: true });
        script.addEventListener('error', handleError, { once: true });
        document.head.appendChild(script);
    });

    return turnstileScriptPromise;
}

export default function TurnstileModal({
    siteKey,
    processing = false,
    onVerified,
    onClose,
}) {
    const containerRef = useRef(null);
    const widgetIdRef = useRef(null);
    const closeBtnRef = useRef(null);
    const submitTimerRef = useRef(null);
    const onVerifiedRef = useRef(onVerified);

    const [status, setStatus] = useState(siteKey ? 'loading' : 'unconfigured');
    const [errorMessage, setErrorMessage] = useState('');
    const [retryKey, setRetryKey] = useState(0);

    useEffect(() => {
        onVerifiedRef.current = onVerified;
    }, [onVerified]);

    const clearSubmitTimer = useCallback(() => {
        if (submitTimerRef.current) {
            window.clearTimeout(submitTimerRef.current);
            submitTimerRef.current = null;
        }
    }, []);

    const removeWidget = useCallback(() => {
        if (widgetIdRef.current !== null && window.turnstile) {
            try {
                window.turnstile.remove(widgetIdRef.current);
            } catch {
                // Abaikan error saat widget sudah dilepas
            }
            widgetIdRef.current = null;
        }
    }, []);

    useEffect(() => {
        closeBtnRef.current?.focus();

        const handleKeyDown = (e) => {
            if (e.key === 'Escape' && !processing) {
                onClose();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [onClose, processing]);

    useEffect(() => {
        if (!siteKey) {
            setStatus('unconfigured');
            return undefined;
        }

        let cancelled = false;
        setStatus('loading');
        setErrorMessage('');

        loadTurnstileScript()
            .then((turnstile) => {
                if (cancelled || !containerRef.current) {
                    return;
                }

                removeWidget();

                widgetIdRef.current = turnstile.render(containerRef.current, {
                    sitekey: siteKey,
                    theme: 'light',
                    language: 'id',
                    size: 'normal',
                    action: 'admin_login',
                    callback: (token) => {
                        if (cancelled) {
                            return;
                        }
                        setStatus('verified');
                        setErrorMessage('');
                        clearSubmitTimer();
                        submitTimerRef.current = window.setTimeout(() => {
                            if (!cancelled) {
                                onVerifiedRef.current(token);
                            }
                        }, 300);
                    },
                    'expired-callback': () => {
                        if (cancelled) {
                            return;
                        }
                        clearSubmitTimer();
                        setStatus('error');
                        setErrorMessage('Token verifikasi kedaluwarsa. Silakan ulangi verifikasi.');
                    },
                    'error-callback': () => {
                        if (cancelled) {
                            return;
                        }
                        clearSubmitTimer();
                        setStatus('error');
                        setErrorMessage('Verifikasi Cloudflare gagal dimuat. Periksa koneksi Anda lalu coba lagi.');
                    },
                });

                if (!cancelled) {
                    setStatus('ready');
                }
            })
            .catch(() => {
                if (!cancelled) {
                    setStatus('error');
                    setErrorMessage('Tidak dapat memuat Cloudflare Turnstile. Pastikan koneksi internet aktif dan pemblokir iklan tidak menghalangi tantangan.');
                }
            });

        return () => {
            cancelled = true;
            clearSubmitTimer();
            removeWidget();
        };
    }, [siteKey, retryKey, clearSubmitTimer, removeWidget]);

    const handleRetry = () => {
        clearSubmitTimer();
        removeWidget();
        setRetryKey((prev) => prev + 1);
    };

    const handleBackdropClick = () => {
        if (!processing) {
            onClose();
        }
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[2px]"
            onClick={handleBackdropClick}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="turnstile-modal-title"
                aria-describedby="turnstile-modal-desc"
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-md rounded-[24px] border border-white/60 bg-white p-6 shadow-2xl sm:p-7"
            >
                <button
                    ref={closeBtnRef}
                    type="button"
                    disabled={processing}
                    onClick={onClose}
                    aria-label="Tutup popup verifikasi keamanan"
                    className="absolute right-4 top-4 rounded-lg p-1.5 text-brand-muted transition-colors hover:bg-neutral-100 hover:text-[#3C3C3C] disabled:cursor-not-allowed disabled:opacity-40"
                >
                    <X className="h-5 w-5" />
                </button>

                <div className="flex items-start gap-3.5 pr-8">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-orange/10 text-brand-orange">
                        <ShieldCheck className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div>
                        <h2
                            id="turnstile-modal-title"
                            className="font-heading text-lg font-extrabold text-[#3C3C3C]"
                        >
                            Verifikasi Keamanan
                        </h2>
                        <p
                            id="turnstile-modal-desc"
                            className="mt-1 font-serif text-sm text-brand-muted"
                        >
                            Selesaikan verifikasi Cloudflare Turnstile untuk melanjutkan proses login admin.
                        </p>
                    </div>
                </div>

                <div className="mt-6 flex min-h-[104px] flex-col items-center justify-center rounded-2xl border border-neutral-200/80 bg-[#F9F9F9] px-4 py-5">
                    {status === 'unconfigured' && (
                        <div className="flex items-start gap-2.5 text-left text-sm text-red-700">
                            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>
                                Site key Cloudflare Turnstile belum dikonfigurasi pada server. Hubungi administrator.
                            </span>
                        </div>
                    )}

                    {status === 'loading' && (
                        <div className="flex items-center gap-2.5 font-heading text-sm font-semibold text-brand-muted">
                            <Loader2 className="h-4 w-4 animate-spin text-brand-orange" aria-hidden="true" />
                            <span>Memuat verifikasi keamanan...</span>
                        </div>
                    )}

                    <div
                        ref={containerRef}
                        className={status === 'unconfigured' || status === 'error' ? 'hidden' : 'flex w-full justify-center'}
                    />

                    {(status === 'verified' || processing) && (
                        <div
                            role="status"
                            className="mt-3 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3.5 py-1.5 font-heading text-xs font-bold text-emerald-700"
                        >
                            {processing ? (
                                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                            ) : (
                                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                            <span>{processing ? 'Memproses login...' : 'Verifikasi berhasil! Melanjutkan...'}</span>
                        </div>
                    )}

                    {status === 'error' && (
                        <div className="flex flex-col items-center gap-3 text-center">
                            <p role="alert" className="flex items-center gap-1.5 text-xs font-semibold text-red-600">
                                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                                <span>{errorMessage}</span>
                            </p>
                            <button
                                type="button"
                                onClick={handleRetry}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-300 bg-white px-3.5 py-2 font-heading text-xs font-bold text-[#3C3C3C] transition-colors hover:border-brand-orange hover:text-brand-orange"
                            >
                                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Muat ulang verifikasi</span>
                            </button>
                        </div>
                    )}
                </div>

                <div className="mt-5 flex items-center justify-between gap-3">
                    <span className="font-heading text-[11px] font-semibold text-brand-muted">
                        Dilindungi oleh Cloudflare Turnstile
                    </span>
                    <button
                        type="button"
                        disabled={processing}
                        onClick={onClose}
                        className="rounded-lg bg-neutral-100 px-4 py-2 font-heading text-xs font-bold text-[#3C3C3C] transition-colors hover:bg-neutral-200 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        Batal
                    </button>
                </div>
            </div>
        </div>
    );
}
