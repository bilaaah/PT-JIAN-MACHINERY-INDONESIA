// Lapisan di atas products.js (hasil generate dari spreadsheet).
// Koreksi ditaruh DI SINI, bukan di products.js, supaya tidak hilang saat products.js digenerate ulang.
import { PRODUCTS as RAW_PRODUCTS } from './products';

// Dicocokkan dengan katalog PDF 2025 (hlm. 14 & 16). Kunci = slug di products.js.
const CORRECTIONS = {
    // Di spreadsheet tertulis SP1328-6 (duplikat), padahal ini HT7-T8 (katalog hlm. 14, kanan atas).
    '069-sp1328-6': {
        slug: '069-ht7-t8',
        model: 'HT7-T8',
        specs: {
            'Processing size': '2480 x 1240 mm',
            'Knife shaft': '6.0 kW',
            'Opening speed': '8-25 m/min',
            'Idle speed': '60 m/min',
            'Vacuum pump': '7.5 kW',
            'Total power': '32 kW',
            Dimensions: '3900 x 2500 x 2150 mm',
            Weight: '2100 kg',
        },
    },
    // Spesifikasinya (15,8 kW; 6460 x 910 x 1540) adalah KL-468J (katalog hlm. 16, kiri atas), bukan KL-468.
    '077-kl-468': { slug: '077-kl-468j', model: 'KL-468J' },
    // Disamakan dengan kartu "JN870D Saw Grinder" di Beranda. Konfirmasi ke klien.
    'asah-gergaji': { model: 'JN870D' },
};

// ID lama dari Beranda / tautan yang sudah beredar -> slug yang berlaku.
export const SLUG_ALIASES = {
    'mh3248-120t': 'mh3248x120t',
    'jn870d-grinder': 'asah-gergaji',
    'ht7-t8': '069-ht7-t8',
    'kl-468j': '077-kl-468j',
    '069-sp1328-6': '069-ht7-t8',
    '077-kl-468': '077-kl-468j',
};

export const PRODUCTS = RAW_PRODUCTS.map((p) => ({ ...p, ...(CORRECTIONS[p.slug] || {}) }));

export const categoriesOf = (list) => ['Semua', ...new Set(list.map((x) => x.category).filter(Boolean))];
export const CATEGORIES = categoriesOf(PRODUCTS);

export const findProduct = (list, slug) => {
    const s = SLUG_ALIASES[slug] || slug;
    return list.find((x) => x.slug === s);
};
