import { useState } from 'react';
import WhatsAppIcon from '../Common/WhatsAppIcon';
import { COMPANY_INFO } from '../../config/company';
import { useLang } from '../../i18n/LanguageContext';
import { validateConsultationForm } from '../../utils/sanitize';
import { buildConsultationWhatsAppUrl } from '../../utils/whatsapp';

const INITIAL_FORM = {
    firstName: '',
    lastName: '',
    phone: '',
    businessType: '',
    machineNeed: '',
};

export default function ContactCtaSection({ data }) {
    const {
        headlineLines = ['KEMBANGKAN', 'USAHA ANDA', 'SEKARANG'],
        image = '/images/hero-workshop.jpg',
        hoursNote = '',
    } = data;

    const { lang } = useLang();
    const isEn = lang === 'en';

    const [form, setForm] = useState(INITIAL_FORM);
    const [errors, setErrors] = useState({});
    const [statusMessage, setStatusMessage] = useState('');

    const handleChange = (field) => (event) => {
        const value = event.target.value;
        setForm((prev) => ({ ...prev, [field]: value }));

        if (errors[field]) {
            setErrors((prev) => {
                const next = { ...prev };
                delete next[field];
                return next;
            });
        }
        if (statusMessage) {
            setStatusMessage('');
        }
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        const result = validateConsultationForm(form);

        if (!result.isValid) {
            setErrors(result.errors);
            return;
        }

        const whatsappUrl = buildConsultationWhatsAppUrl(
            result.sanitized,
            COMPANY_INFO.whatsapp.primary,
            lang
        );
        window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
        setStatusMessage(
            isEn
                ? 'Redirecting to WhatsApp with your consultation details...'
                : 'Mengarahkan ke WhatsApp dengan detail pesan Anda...'
        );
        setErrors({});
    };

    const inputBaseClass =
        'w-full rounded-[16px] border border-black/10 bg-white px-5 font-spectral text-[17px] leading-[1.2] text-[#3C3C3C] placeholder-[#8A8A8A] shadow-2xs transition-colors focus:border-[#E15616] focus:outline-none focus:ring-2 focus:ring-[#E15616]/25';

    return (
        <section
            id="konsultasi"
            className="relative overflow-hidden bg-[#F5F5F5] py-16 sm:py-24 lg:min-h-[960px] flex items-center"
        >
            {/* Ambient Orbs halus agar selaras dengan halaman Beranda */}
            <div
                aria-hidden="true"
                className="jian-ambient-orb pointer-events-none absolute -right-40 top-12 h-[640px] w-[640px] rounded-full opacity-75"
            />

            {/* Left Blended Photo menyatu ke #F5F5F5 */}
            <div className="pointer-events-none absolute left-0 top-0 h-full w-full lg:w-[54%]">
                <img
                    src={image}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="jian-photo-fade-from-right h-full w-full object-cover object-left opacity-45 lg:opacity-85"
                />
                <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#F5F5F5]/65 lg:bg-transparent"
                />
            </div>

            <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[70px]">
                <div className="ml-auto max-w-[750px]">
                    {/* Giant Right-Aligned Anton Headline dengan aksen #E15616 pada baris akhir */}
                    <h2 className="font-anton text-right text-[54px] sm:text-[92px] lg:text-[118px] xl:text-[136px] leading-none uppercase text-[#3C3C3C]">
                        {headlineLines.map((line, index) => (
                            <span
                                key={line}
                                className={`block ${
                                    index === headlineLines.length - 1 ? 'text-[#E15616]' : ''
                                }`}
                            >
                                {line}
                            </span>
                        ))}
                    </h2>

                    {/* Form Container (640px right-aligned) dalam Glass Card */}
                    <form
                        onSubmit={handleSubmit}
                        noValidate
                        className="jian-glass-card ml-auto mt-10 max-w-[640px] space-y-[15px] rounded-[28px] p-6 sm:p-8"
                    >
                        {/* Baris 1: Nama Pertama & Nama Terakhir */}
                        <div className="grid grid-cols-1 gap-[15px] sm:grid-cols-2">
                            <div>
                                <label htmlFor="wa-first-name" className="sr-only">
                                    {isEn ? 'First Name' : 'Nama Pertama'}
                                </label>
                                <input
                                    id="wa-first-name"
                                    type="text"
                                    maxLength={60}
                                    autoComplete="given-name"
                                    placeholder={isEn ? 'First Name' : 'Nama Pertama'}
                                    value={form.firstName}
                                    onChange={handleChange('firstName')}
                                    className={`${inputBaseClass} h-[56px]`}
                                />
                                {errors.firstName && (
                                    <p className="mt-1 text-xs font-figtree font-semibold text-red-600">
                                        {errors.firstName}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label htmlFor="wa-last-name" className="sr-only">
                                    {isEn ? 'Last Name' : 'Nama Terakhir'}
                                </label>
                                <input
                                    id="wa-last-name"
                                    type="text"
                                    maxLength={60}
                                    autoComplete="family-name"
                                    placeholder={isEn ? 'Last Name' : 'Nama Terakhir'}
                                    value={form.lastName}
                                    onChange={handleChange('lastName')}
                                    className={`${inputBaseClass} h-[56px]`}
                                />
                                {errors.lastName && (
                                    <p className="mt-1 text-xs font-figtree font-semibold text-red-600">
                                        {errors.lastName}
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Baris 2: Nomor WhatsApp */}
                        <div>
                            <label htmlFor="wa-phone" className="sr-only">
                                {isEn ? 'WhatsApp Number' : 'Nomor WhatsApp'}
                            </label>
                            <input
                                id="wa-phone"
                                type="tel"
                                maxLength={16}
                                autoComplete="tel"
                                placeholder={isEn ? 'WhatsApp Number' : 'Nomor WhatsApp'}
                                value={form.phone}
                                onChange={handleChange('phone')}
                                className={`${inputBaseClass} h-[56px]`}
                            />
                            {errors.phone && (
                                <p className="mt-1 text-xs font-figtree font-semibold text-red-600">
                                    {errors.phone}
                                </p>
                            )}
                        </div>

                        {/* Baris 3: Jenis Usaha */}
                        <div>
                            <label htmlFor="wa-business" className="sr-only">
                                {isEn ? 'Business Type' : 'Jenis Usaha'}
                            </label>
                            <input
                                id="wa-business"
                                type="text"
                                maxLength={100}
                                autoComplete="organization"
                                placeholder={isEn ? 'Business Type' : 'Jenis Usaha'}
                                value={form.businessType}
                                onChange={handleChange('businessType')}
                                className={`${inputBaseClass} h-[56px]`}
                            />
                            {errors.businessType && (
                                <p className="mt-1 text-xs font-figtree font-semibold text-red-600">
                                    {errors.businessType}
                                </p>
                            )}
                        </div>

                        {/* Baris 4: Kebutuhan Mesin */}
                        <div>
                            <label htmlFor="wa-machine" className="sr-only">
                                {isEn ? 'Machine Requirements' : 'Kebutuhan Mesin'}
                            </label>
                            <textarea
                                id="wa-machine"
                                rows={3}
                                maxLength={500}
                                placeholder={isEn ? 'Machine Requirements' : 'Kebutuhan Mesin'}
                                value={form.machineNeed}
                                onChange={handleChange('machineNeed')}
                                className={`${inputBaseClass} h-[108px] py-4 resize-none`}
                            />
                            {errors.machineNeed && (
                                <p className="mt-1 text-xs font-figtree font-semibold text-red-600">
                                    {errors.machineNeed}
                                </p>
                            )}
                        </div>

                        {hoursNote && (
                            <p className="font-spectral text-sm text-[#3C3C3C]/80">
                                {hoursNote}
                            </p>
                        )}

                        {/* Baris Submit tunggal (tanpa menampilkan nomor) */}
                        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                            <span className="font-spectral text-sm font-semibold text-[#E15616]">
                                {statusMessage}
                            </span>

                            <button
                                type="submit"
                                className="jian-btn-gradient inline-flex h-[54px] px-8 cursor-pointer items-center justify-center gap-2 rounded-[10px] font-figtree text-[18px] sm:text-[20px] font-bold text-white transition-all"
                            >
                                <WhatsAppIcon className="h-4 w-4" />
                                <span>{isEn ? 'Consult via WhatsApp' : 'Konsultasi via WhatsApp'}</span>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
}
