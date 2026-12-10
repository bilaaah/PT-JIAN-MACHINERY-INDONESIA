import { COMPANY_INFO } from '../config/company.js';
import { sanitizePhone, sanitizeText, sanitizeMultilineText } from './sanitize.js';

/**
 * Membentuk URL WhatsApp yang aman terhadap parameter/URL injection.
 * Hanya mengizinkan nomor digit valid dan melakukan encoding URI penuh.
 */
export function buildConsultationWhatsAppUrl(formData, targetNumber = COMPANY_INFO.whatsapp.primary) {
    const safeTarget = sanitizePhone(targetNumber) || COMPANY_INFO.whatsapp.primary;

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
        'Halo *PT JIAN MACHINERY INDONESIA*,',
        'Saya ingin berkonsultasi mengenai mesin kayu CNC:',
        '',
        `*Nama Lengkap:* ${fullName}`,
        `*Nomor WhatsApp:* ${phone}`,
        `*Jenis Usaha:* ${businessType}`,
        `*Kebutuhan Mesin:* ${machineNeed}`,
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
