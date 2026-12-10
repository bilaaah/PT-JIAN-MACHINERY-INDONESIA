import { useState } from 'react';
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
    } = data;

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

        const whatsappUrl = buildConsultationWhatsAppUrl(result.sanitized);
        window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
        setStatusMessage('Mengarahkan ke WhatsApp dengan detail pesan Anda...');
        setErrors({});
    };

    const inputBaseClass =
        'w-full rounded-[18px] bg-[#F5F5F5] px-5 font-spectral text-[18px] leading-[100%] text-[#3C3C3C] placeholder-[#979797] focus:outline-none focus:ring-2 focus:ring-white';

    return (
        <section
            id="konsultasi"
            className="jian-orange-banner relative overflow-hidden py-16 sm:py-20 lg:min-h-[1010px] flex items-center"
        >
            {/* Left Blended Photo (Mask group halus menyatu ke oranye) */}
            <div className="pointer-events-none absolute left-0 top-0 h-full w-full lg:w-[54%]">
                <img
                    src={image}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="jian-photo-fade-from-right h-full w-full object-cover object-left opacity-75"
                />
            </div>

            <div className="relative mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[70px]">
                <div className="ml-auto max-w-[750px]">
                    {/* Giant Right-Aligned Anton 140px Headline */}
                    <h2 className="font-anton text-right text-[54px] sm:text-[92px] lg:text-[120px] xl:text-[140px] leading-none uppercase text-[#F5F5F5]">
                        {headlineLines.map((line) => (
                            <span key={line} className="block">
                                {line}
                            </span>
                        ))}
                    </h2>

                    {/* Form Container (640px right-aligned) */}
                    <form
                        onSubmit={handleSubmit}
                        noValidate
                        className="ml-auto mt-10 max-w-[640px] space-y-[15px]"
                    >
                        {/* Baris 1: Nama Pertama & Nama Terakhir */}
                        <div className="grid grid-cols-1 gap-[15px] sm:grid-cols-2">
                            <div>
                                <label htmlFor="wa-first-name" className="sr-only">
                                    Nama Pertama
                                </label>
                                <input
                                    id="wa-first-name"
                                    type="text"
                                    maxLength={60}
                                    autoComplete="given-name"
                                    placeholder="Nama Pertama"
                                    value={form.firstName}
                                    onChange={handleChange('firstName')}
                                    className={`${inputBaseClass} h-[60px]`}
                                />
                                {errors.firstName && (
                                    <p className="mt-1 text-xs font-figtree font-semibold text-white">
                                        {errors.firstName}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label htmlFor="wa-last-name" className="sr-only">
                                    Nama Terakhir
                                </label>
                                <input
                                    id="wa-last-name"
                                    type="text"
                                    maxLength={60}
                                    autoComplete="family-name"
                                    placeholder="Nama Terakhir"
                                    value={form.lastName}
                                    onChange={handleChange('lastName')}
                                    className={`${inputBaseClass} h-[60px]`}
                                />
                                {errors.lastName && (
                                    <p className="mt-1 text-xs font-figtree font-semibold text-white">
                                        {errors.lastName}
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Baris 2: Nomor WhatsApp */}
                        <div>
                            <label htmlFor="wa-phone" className="sr-only">
                                Nomor WhatsApp
                            </label>
                            <input
                                id="wa-phone"
                                type="tel"
                                maxLength={16}
                                autoComplete="tel"
                                placeholder="Nomor WhatsApp"
                                value={form.phone}
                                onChange={handleChange('phone')}
                                className={`${inputBaseClass} h-[60px]`}
                            />
                            {errors.phone && (
                                <p className="mt-1 text-xs font-figtree font-semibold text-white">
                                    {errors.phone}
                                </p>
                            )}
                        </div>

                        {/* Baris 3: Jenis Usaha */}
                        <div>
                            <label htmlFor="wa-business" className="sr-only">
                                Jenis Usaha
                            </label>
                            <input
                                id="wa-business"
                                type="text"
                                maxLength={100}
                                autoComplete="organization"
                                placeholder="Jenis Usaha"
                                value={form.businessType}
                                onChange={handleChange('businessType')}
                                className={`${inputBaseClass} h-[60px]`}
                            />
                            {errors.businessType && (
                                <p className="mt-1 text-xs font-figtree font-semibold text-white">
                                    {errors.businessType}
                                </p>
                            )}
                        </div>

                        {/* Baris 4: Kebutuhan Mesin */}
                        <div>
                            <label htmlFor="wa-machine" className="sr-only">
                                Kebutuhan Mesin
                            </label>
                            <textarea
                                id="wa-machine"
                                rows={3}
                                maxLength={500}
                                placeholder="Kebutuhan Mesin"
                                value={form.machineNeed}
                                onChange={handleChange('machineNeed')}
                                className={`${inputBaseClass} h-[109px] py-4 resize-none`}
                            />
                            {errors.machineNeed && (
                                <p className="mt-1 text-xs font-figtree font-semibold text-white">
                                    {errors.machineNeed}
                                </p>
                            )}
                        </div>

                        {/* Baris Submit */}
                        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                            <span className="font-spectral text-sm text-[#F5F5F5]">
                                {statusMessage}
                            </span>

                            <button
                                type="submit"
                                className="jian-btn-gradient inline-flex h-[57.33px] w-[167px] cursor-pointer items-center justify-center rounded-[10px] font-figtree text-[24px] sm:text-[29.12px] font-bold leading-[35px] text-white transition-all"
                            >
                                Submit
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
}
