import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import SectionHeading from '../Common/SectionHeading';

export default function FaqSection({ data }) {
    const { title, items } = data;
    const [openId, setOpenId] = useState(null);

    const handleToggle = (id) => {
        setOpenId((prev) => (prev === id ? null : id));
    };

    return (
        <section id="faq" className="relative bg-[#F5F5F5] py-16 sm:py-24 overflow-hidden">
            {/* Ambient Orbs halus (Ellipse 131 & 132) */}
            <div
                aria-hidden="true"
                className="jian-ambient-orb absolute -right-56 -top-20 h-[660px] w-[660px] rounded-full"
            />
            <div
                aria-hidden="true"
                className="jian-ambient-orb absolute -left-56 -bottom-20 h-[660px] w-[660px] rounded-full"
            />

            <div className="relative mx-auto max-w-[1329px] px-4 sm:px-6 lg:px-5">
                <SectionHeading title={title} />

                <div className="mt-14 space-y-4">
                    {items.map((faq) => {
                        const isOpen = openId === faq.id;

                        return (
                            <div
                                key={faq.id}
                                className="jian-glass-card overflow-hidden rounded-[30px]"
                            >
                                <button
                                    type="button"
                                    onClick={() => handleToggle(faq.id)}
                                    aria-expanded={isOpen}
                                    className="flex min-h-[90px] w-full items-center justify-between gap-6 px-6 py-5 sm:px-10 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E15616]"
                                >
                                    <span className="font-figtree text-base sm:text-[18px] font-bold leading-[22px] text-[#3C3C3C]">
                                        {faq.question}
                                    </span>
                                    <ChevronDown
                                        className={`h-7 w-7 shrink-0 text-[#3C3C3C] transition-transform duration-200 ${
                                            isOpen ? 'rotate-180 text-[#E15616]' : ''
                                        }`}
                                    />
                                </button>

                                {isOpen && (
                                    <div className="border-t border-black/10 px-6 pb-6 pt-4 sm:px-10 font-spectral text-base sm:text-[18px] leading-[125%] text-[#3C3C3C]">
                                        {faq.answer}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
