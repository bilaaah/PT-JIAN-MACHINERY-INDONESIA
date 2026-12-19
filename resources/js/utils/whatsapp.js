import { COMPANY_INFO } from '../config/company.js';
import { sanitizePhone, sanitizeText, sanitizeMultilineText } from './sanitize.js';

/**
 * Membentuk URL WhatsApp yang aman terhadap parameter/URL injection.
 * Hanya mengizinkan nomor digit valid dan melakukan encoding URI penuh.
 */
const FORM_LABELS = {
    id: {
        greeting: 'Halo *PT JIAN MACHINERY INDONESIA*,',
        intro: 'Saya ingin berkonsultasi mengenai mesin kayu CNC:',
        name: 'Nama Lengkap',
        phone: 'Nomor WhatsApp',
        business: 'Jenis Usaha',
        need: 'Kebutuhan Mesin',
    },
    en: {
        greeting: 'Hello *PT JIAN MACHINERY INDONESIA*,',
        intro: 'I would like to consult about CNC wood machinery:',
        name: 'Full Name',
        phone: 'WhatsApp Number',
        business: 'Type of Business',
        need: 'Machine Requirements',
    },
};

export function buildConsultationWhatsAppUrl(formData, targetNumber = COMPANY_INFO.whatsapp.primary, lang = 'id') {
    const safeTarget = sanitizePhone(targetNumber) || COMPANY_INFO.whatsapp.primary;
    const L = FORM_LABELS[lang] ?? FORM_LABELS.id;

    const fullName = [
        sanitizeText(formData?.firstName, 60),
        sanitizeText(formData?.lastName, 60),
    ]
        .filter(Boolean)
        .join(' ') || '-';

    const phone = sanitizePhone(formData?.phone) || '-';
    const businessType = sanitizeText(formData?.businessType, 100) || '-';
    const machineNeed = sanitizeMultilineText(formData?.machineNeed, 500) || '-';

    const lines = [
        L.greeting,
        L.intro,
        '',
        `*${L.name}:* ${fullName}`,
        `*${L.phone}:* ${phone}`,
        `*${L.business}:* ${businessType}`,
        `*${L.need}:* ${machineNeed}`,
    ];

    const encodedText = encodeURIComponent(lines.join('\n'));
    return `https://wa.me/${safeTarget}?text=${encodedText}`;
}

/**
 * Membentuk URL WhatsApp cepat untuk tombol CTA umum.
 */
export function buildQuickWhatsAppUrl(
    customText = 'Halo PT JIAN MACHINERY INDONESIA, saya ingin konsultasi mengenai mesin CNC kayu.',
    targetNumber = COMPANY_INFO.whatsapp.primary
) {
    const safeTarget = sanitizePhone(targetNumber) || COMPANY_INFO.whatsapp.primary;
    const safeText = sanitizeMultilineText(customText, 300);
    return `https://wa.me/${safeTarget}?text=${encodeURIComponent(safeText)}`;
}
