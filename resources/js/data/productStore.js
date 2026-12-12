// Penyimpanan produk untuk mode preview (tanpa backend): disimpan di localStorage browser admin.
// Saat backend Laravel mengirim props `products`, store ini tidak dipakai.
import { PRODUCTS } from './catalog';

const KEY = 'jian.products.v1';

export function loadProducts() {
    try {
        const raw = typeof window !== 'undefined' ? window.localStorage.getItem(KEY) : null;
        if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) return parsed;
        }
    } catch {
        /* storage kosong/diblokir: pakai data bawaan */
    }
    return PRODUCTS;
}

export function saveProducts(list) {
    try {
        window.localStorage.setItem(KEY, JSON.stringify(list));
        return { ok: true };
    } catch {
        return { ok: false, error: 'Penyimpanan browser penuh. Gunakan foto yang lebih kecil atau ekspor data lebih dulu.' };
    }
}

export function resetProducts() {
    try {
        window.localStorage.removeItem(KEY);
    } catch {
        /* abaikan */
    }
    return PRODUCTS;
}

export const isCustomised = () => {
    try {
        return Boolean(window.localStorage.getItem(KEY));
    } catch {
        return false;
    }
};
