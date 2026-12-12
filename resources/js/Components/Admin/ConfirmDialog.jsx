import { useEffect, useRef } from 'react';

export default function ConfirmDialog({ title, children, confirmLabel = 'Hapus', onConfirm, onCancel, busy }) {
    const cancelRef = useRef(null);
    useEffect(() => {
        cancelRef.current?.focus();
        const onKey = (e) => e.key === 'Escape' && onCancel();
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [onCancel]);

    return (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4" onClick={onCancel}>
            <div role="alertdialog" aria-modal="true" aria-labelledby="dlg-title" onClick={(e) => e.stopPropagation()} className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
                <h2 id="dlg-title" className="font-heading text-xl font-extrabold">{title}</h2>
                <div className="mt-2 text-[15px]">{children}</div>
                <div className="mt-6 flex justify-end gap-3">
                    <button ref={cancelRef} type="button" onClick={onCancel} className="rounded-lg bg-neutral-100 px-4 py-2 font-heading font-bold">Batal</button>
                    <button type="button" disabled={busy} onClick={onConfirm} className="rounded-lg bg-red-600 px-4 py-2 font-heading font-bold text-white disabled:opacity-50">{confirmLabel}</button>
                </div>
            </div>
        </div>
    );
}
