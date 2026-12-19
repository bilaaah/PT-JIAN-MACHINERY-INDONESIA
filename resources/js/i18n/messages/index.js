// Setiap file di folder ini mengekspor { id: {...}, en: {...} }.
// Halaman baru (Beranda, Layanan, Tentang Kami) cukup membuat file sendiri lalu didaftarkan di sini.
import common from './common';
import products from './products';
import contact from './contact';
import gallery from './gallery';

const modules = [common, products, contact, gallery];

export const messages = {
    id: Object.assign({}, ...modules.map((m) => m.id)),
    en: Object.assign({}, ...modules.map((m) => m.en)),
};
