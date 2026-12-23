// Terjemahan teks produk (kategori & label spesifikasi).
// Data dasar di products.js ditulis campuran (nama/spesifikasi Inggris, kategori Indonesia).
// Terjemahan khusus per produk boleh ditaruh di field `i18n` pada produk (siap dipetakan ke DB):
//   { ..., i18n: { en: { name, desc, category, specs }, id: { name, desc, category, specs } } }
// Field yang tidak diisi jatuh ke teks dasar.

const CATEGORY_EN = {
    'Peralatan Kayu Solid': 'Solid Wood Equipment',
    'Peralatan Panel': 'Panel Equipment',
    'Peralatan Umum': 'General Equipment',
    'Suku Cadang Mesin': 'Machine Spare Parts',
    'Pemotongan Kayu Solid': 'Solid Wood Cutting',
    'Penggilingan Kayu': 'Wood Planing',
    'Milling Kayu Solid': 'Solid Wood Milling',
    'Penyambungan Kayu Solid': 'Solid Wood Jointing',
    'Pemotongan Panel': 'Panel Cutting',
    'Pengikat Tepi & Bor': 'Edge Banding & Drilling',
    'Press & Rangkai': 'Pressing & Assembly',
    Pengamplasan: 'Sanding',
    Pengecatan: 'Painting',
    Pengasahan: 'Sharpening',
    Lainnya: 'Others',
};

// Label spesifikasi yang tertulis dalam bahasa Indonesia di data dasar -> Inggris.
const SPEC_ID_TO_EN = {
    'Jumlah lapis': 'Number of layers',
    'Ukuran pelat': 'Plate size',
    'Tekanan maks.': 'Max. pressure',
    'Daya pemanas': 'Heating power',
    Berat: 'Weight',
};

// Label spesifikasi Inggris -> Indonesia. Label yang belum ada di sini tampil apa adanya.
const SPEC_EN_TO_ID = {
    Dimensions: 'Dimensi',
    Weight: 'Berat',
    'Net weight': 'Berat bersih',
    'Machine weight': 'Berat mesin',
    'Total power': 'Daya total',
    'Total installed power': 'Total daya terpasang',
    'Installed power': 'Daya terpasang',
    'Installation power': 'Daya instalasi',
    'Install power': 'Daya instalasi',
    'Motor power': 'Daya motor',
    Power: 'Daya',
    Motor: 'Motor',
    'Main motor': 'Motor utama',
    'Spindle power': 'Daya spindel',
    'Spindle speed': 'Kecepatan spindel',
    'Spindle diameter': 'Diameter spindel',
    'Spindle motor': 'Motor spindel',
    Spindle: 'Spindel',
    Size: 'Ukuran',
    'Table size': 'Ukuran meja',
    'Working table': 'Meja kerja',
    Table: 'Meja',
    'Table height': 'Tinggi meja',
    'Belt size': 'Ukuran sabuk',
    'Platen size': 'Ukuran platen',
    'Processing size': 'Ukuran pengerjaan',
    'Max. processing size': 'Ukuran pengerjaan maks.',
    'Min. processing size': 'Ukuran pengerjaan min.',
    'Processing width': 'Lebar pengerjaan',
    'Max. processing width': 'Lebar pengerjaan maks.',
    'Processing width range': 'Rentang lebar pengerjaan',
    'Processing thickness': 'Ketebalan pengerjaan',
    'Max. processing thickness': 'Ketebalan pengerjaan maks.',
    'Processing thickness range': 'Rentang ketebalan pengerjaan',
    'Processing length': 'Panjang pengerjaan',
    'Max. processing length': 'Panjang pengerjaan maks.',
    'Min. processing length': 'Panjang pengerjaan min.',
    'Shortest processing length': 'Panjang pengerjaan terpendek',
    'Processing speed': 'Kecepatan pengerjaan',
    'Machining area': 'Area pengerjaan',
    'Working height': 'Tinggi kerja',
    'Feeding speed': 'Kecepatan pengumpanan',
    'Feed speed': 'Kecepatan pengumpanan',
    'Conveyor speed': 'Kecepatan konveyor',
    'Opening speed': 'Kecepatan pembukaan',
    'Idle speed': 'Kecepatan idle',
    'Max. idle speed': 'Kecepatan idle maks.',
    'Working speed': 'Kecepatan kerja',
    'Max. working speed': 'Kecepatan kerja maks.',
    'Max. speed': 'Kecepatan maks.',
    Speed: 'Kecepatan',
    'Wheel speed': 'Kecepatan roda',
    'Max. drilling depth': 'Kedalaman pengeboran maks.',
    'Drilling depth': 'Kedalaman pengeboran',
    'Max. drilling diameter': 'Diameter pengeboran maks.',
    'Drilling diameter': 'Diameter pengeboran',
    'Max. milling thickness': 'Ketebalan milling maks.',
    'Max. opening distance': 'Jarak bukaan maks.',
    'Max. pressure': 'Tekanan maks.',
    'Working pressure': 'Tekanan kerja',
    'Air pressure': 'Tekanan udara',
    'Vacuum pump': 'Pompa vakum',
    'Planing thickness': 'Ketebalan serut',
    'Planing width': 'Lebar serut',
    'Planing length': 'Panjang serut',
    'Cutting length': 'Panjang potong',
    'Cutting width': 'Lebar potong',
    'Saw blade width': 'Lebar mata gergaji',
    'Max. sawing width': 'Lebar gergaji maks.',
    'Sawing thickness': 'Ketebalan gergaji',
    'Max. blade diameter': 'Diameter bilah maks.',
    'Workpiece length': 'Panjang benda kerja',
    'Material length': 'Panjang material',
    'Door thickness': 'Ketebalan pintu',
    Thickness: 'Ketebalan',
    Width: 'Lebar',
    'Hair roller diameter': 'Diameter rol bulu',
    'Hair roller length': 'Panjang rol bulu',
    'X/Y/Z stroke': 'Langkah X/Y/Z',
    'X/Y/V-axis drive motors': 'Motor penggerak sumbu X/Y/V',
    'Vertical drills': 'Bor vertikal',
    Drilling: 'Pengeboran',
    Sanding: 'Pengamplasan',
    Wheel: 'Roda',
};

export const localizeCategory = (category, lang) => (lang === 'en' ? CATEGORY_EN[category] ?? category : category);

export function specLabel(key, lang) {
    const note = /^Keterangan (\d+)$/.exec(key);
    if (note) return lang === 'en' ? `Note ${note[1]}` : key;
    if (lang === 'en') return SPEC_ID_TO_EN[key] ?? key;
    return SPEC_EN_TO_ID[key] ?? key;
}

/** Mengembalikan salinan produk dengan teks sesuai bahasa aktif. `slug`, `model`, dan `image` tidak berubah. */
export function localizeProduct(product, lang) {
    if (!product) return product;
    const override = product.i18n?.[lang] ?? {};
    const baseDesc = product.desc ?? product.description ?? '';
    const baseSpecs = product.specs ?? product.specifications ?? {};
    return {
        ...product,
        name: override.name ?? product.name,
        desc: override.desc ?? baseDesc,
        category: override.category ?? localizeCategory(product.category, lang),
        specs: override.specs ?? Object.fromEntries(Object.entries(baseSpecs || {}).map(([k, v]) => [specLabel(k, lang), v])),
    };
}
