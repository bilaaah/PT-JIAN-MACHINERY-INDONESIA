/**
 * Utilitas sanitasi & validasi input sisi klien untuk mencegah XSS,
 * control-character injection, dan payload berlebih sebelum dikirim ke WhatsApp.
 */

const CONTROL_CHARS_REGEX = /[\u0000-\u001F\u007F<>`]/g;
const MULTI_SPACE_REGEX = /\s+/g;

/**
 * Membersihkan teks umum dari karakter kontrol & simbol berbahaya (<, >, `).
 * @param {unknown} value
 * @param {number} maxLength
 * @returns {string}
 */
export function sanitizeText(value, maxLength = 200) {
    if (typeof value !== 'string') {
        return '';
    }

    return value
        .replace(CONTROL_CHARS_REGEX, ' ')
        .replace(MULTI_SPACE_REGEX, ' ')
        .trim()
        .slice(0, maxLength);
}

/**
 * Membersihkan teks multi-baris (textarea) sambil mempertahankan baris baru yang aman.
 * @param {unknown} value
 * @param {number} maxLength
 * @returns {string}
 */
export function sanitizeMultilineText(value, maxLength = 600) {
    if (typeof value !== 'string') {
        return '';
    }

    return value
        .replace(/[<>`]/g, '')
        .replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, '')
        .trim()
        .slice(0, maxLength);
}

/**
 * Validasi nomor telepon Indonesia / internasional secara ketat (hanya digit).
 * @param {unknown} value
 * @returns {string}
 */
export function sanitizePhone(value) {
    if (typeof value !== 'string') {
        return '';
    }

    return value.replace(/\D/g, '').slice(0, 16);
}

/**
 * Validasi 5 field form konsultasi WhatsApp sesuai desain Figma:
 * Nama Pertama, Nama Terakhir, Nomor WhatsApp, Jenis Usaha, Kebutuhan Mesin.
 */
export function validateConsultationForm(raw) {
    const sanitized = {
        firstName: sanitizeText(raw?.firstName, 60),
        lastName: sanitizeText(raw?.lastName, 60),
        phone: sanitizePhone(raw?.phone),
        businessType: sanitizeText(raw?.businessType, 100),
        machineNeed: sanitizeMultilineText(raw?.machineNeed, 500),
    };

    const errors = {};

    if (sanitized.firstName.length < 2) {
        errors.firstName = 'Nama pertama minimal 2 karakter.';
    }

    if (sanitized.lastName.length < 1) {
        errors.lastName = 'Nama terakhir wajib diisi.';
    }

    if (sanitized.phone.length < 9 || sanitized.phone.length > 15) {
        errors.phone = 'Masukkan nomor WhatsApp yang valid (9–15 digit).';
    }

    if (sanitized.businessType.length < 2) {
        errors.businessType = 'Jenis usaha wajib diisi.';
    }

    if (sanitized.machineNeed.length < 5) {
        errors.machineNeed = 'Kebutuhan mesin minimal 5 karakter.';
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors,
        sanitized,
    };
}
