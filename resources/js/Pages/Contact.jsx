import { useState } from 'react';
import { Head } from '@inertiajs/react';
import { AtSign, CalendarClock, Clock, ExternalLink, Facebook, FileText, Instagram, Map, MapPin, MessageCircle } from 'lucide-react';
import MainLayout from '../Layouts/MainLayout';
import { COMPANY_INFO, mapEmbedUrl } from '../config/company';
import { useLang } from '../i18n/LanguageContext';
import { buildConsultationWhatsAppUrl, buildQuickWhatsAppUrl } from '../utils/whatsapp';

const input = 'w-full rounded-lg border border-neutral-300 bg-white px-4 py-3';
const link = 'font-semibold underline-offset-2 hover:text-brand-orange hover:underline';

export default function Contact() {
    const { lang, t } = useLang();
    const [form, setForm] = useState({});
    const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });
    const submit = (e) => {
        e.preventDefault();
        const machineNeed = [form.topic, form.machineNeed].filter(Boolean).join(' - ');
        window.open(buildConsultationWhatsAppUrl({ ...form, machineNeed }, COMPANY_INFO.whatsapp.primary, lang), '_blank', 'noopener,noreferrer');
    };

    const fields = [['firstName', 'contact.f.name', 'name'], ['phone', 'contact.f.phone', 'tel'], ['businessType', 'contact.f.business', 'organization'], ['topic', 'contact.f.topic', 'off']];
    const { whatsapp, social } = COMPANY_INFO;

    // Urutan mengikuti desain Figma (versi ikon): semua info langsung tampil, tanpa accordion.
    const items = [
        [FileText, t('contact.form'), (
            <form onSubmit={submit} className="grid gap-3 sm:grid-cols-2">
                {fields.map(([k, label, auto]) => (
                    <input key={k} required={k === 'firstName' || k === 'phone'} type={k === 'phone' ? 'tel' : 'text'} autoComplete={auto} aria-label={t(label)} placeholder={t(label)} onChange={set(k)} className={input} />
                ))}
                <textarea rows="4" aria-label={t('contact.f.detail')} placeholder={t('contact.f.detail')} onChange={set('machineNeed')} className={`${input} sm:col-span-2`} />
                <p className="text-sm text-brand-muted sm:col-span-2 sm:self-center">{t('contact.f.hint')}</p>
                <button className="jian-btn-gradient justify-self-end rounded-[10px] px-10 py-2 font-heading font-bold text-white sm:col-span-2">{t('contact.f.send')}</button>
            </form>
        )],
        [MessageCircle, t('contact.whatsapp'), (
            <a href={buildQuickWhatsAppUrl(t('wa.default'))} target="_blank" rel="noopener noreferrer" className={link}>{whatsapp.primaryDisplay}</a>
        )],
        [AtSign, t('contact.email'), (
            <div className="space-y-2">
                <a href={`mailto:${COMPANY_INFO.email}`} className={link}>{COMPANY_INFO.email}</a>
                <div className="flex gap-3" aria-label={t('contact.social')}>
                    <a href={social.instagram.url} target="_blank" rel="noopener noreferrer" aria-label={`Instagram ${social.instagram.label}`} className="hover:text-brand-orange"><Instagram className="size-6" /></a>
                    <a href={social.facebook.url} target="_blank" rel="noopener noreferrer" aria-label={`Facebook ${social.facebook.label}`} className="hover:text-brand-orange"><Facebook className="size-6" /></a>
                </div>
            </div>
        )],
        [Map, t('contact.map'), (
            <div>
                <iframe title={t('contact.mapTitle')} loading="lazy" className="h-56 w-full rounded-lg border-0" src={mapEmbedUrl(lang)} />
                <a href={COMPANY_INFO.googleMapsUrl} target="_blank" rel="noopener noreferrer" className={`${link} mt-2 inline-flex items-center gap-1 text-sm`}>{t('contact.openMaps')}<ExternalLink className="size-3.5" aria-hidden="true" /></a>
            </div>
        )],
        [Clock, t('contact.hours'), (
            <ul className="space-y-1">
                <li>{t('contact.hours.weekdays')}: {t('contact.hours.weekdaysTime')}</li>
                <li>{t('contact.hours.sat')}: {t('contact.hours.satTime')}</li>
                <li>{t('contact.hours.holiday')}</li>
            </ul>
        )],
        [CalendarClock, t('contact.response'), t('contact.response.body')],
        [MapPin, t('contact.address'), COMPANY_INFO.address],
    ];

    return (
        <MainLayout>
            <Head title={`${t('contact.title')} — PT JIAN MACHINERY INDONESIA`} />
            <section className="mx-auto grid max-w-[1348px] gap-8 px-3 pt-36 sm:px-6 pb-16 md:grid-cols-[1fr_2fr]">
                <div>
                    <h1 className="font-heading text-5xl font-extrabold">{t('contact.title')}</h1>
                    <img src="/images/hero-workshop.jpg" alt="" aria-hidden="true" loading="lazy" className="mt-6 hidden aspect-[3/4] w-full rounded-2xl object-cover opacity-70 [mask-image:linear-gradient(to_bottom,black_45%,transparent)] md:block" />
                </div>
                <ol className="relative min-w-0 space-y-6 jian-glass-card rounded-[20px] p-5 before:absolute before:bottom-8 before:left-[2.1rem] before:top-8 before:w-0.5 before:bg-brand-orange sm:p-6 sm:before:left-[2.35rem]">
                    {items.map(([Icon, title, body]) => (
                        <li key={title} className="relative pl-14">
                            <span className="jian-step-circle absolute left-0 top-0 grid size-9 place-items-center rounded-full text-white"><Icon className="size-5" aria-hidden="true" /></span>
                            <h2 className="font-heading text-xl font-bold leading-9">{title}</h2>
                            <div className="mt-1 break-words">{body}</div>
                        </li>
                    ))}
                </ol>
            </section>
        </MainLayout>
    );
}
