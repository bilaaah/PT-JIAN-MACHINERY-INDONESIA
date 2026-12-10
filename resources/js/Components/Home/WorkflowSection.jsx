import { Link } from '@inertiajs/react';
import { MessageSquareText, Cpu, Truck, GraduationCap, Wrench } from 'lucide-react';
import SectionHeading from '../Common/SectionHeading';

const STEP_ICONS = [MessageSquareText, Cpu, Truck, GraduationCap, Wrench];

export default function WorkflowSection({ data, ctaLabel, ctaHref }) {
    const { title, steps } = data;

    return (
        <section className="relative bg-[#F5F5F5] py-16 sm:py-24 overflow-hidden">
            {/* Ambient Orb halus (Ellipse 130) */}
            <div
                aria-hidden="true"
                className="jian-ambient-orb absolute -right-56 -top-20 h-[720px] w-[720px] rounded-full"
            />

            <div className="relative mx-auto max-w-[1329px] px-4 sm:px-6 lg:px-5">
                <SectionHeading title={title} />

                <div className="jian-glass-card mt-14 rounded-[30px] px-6 py-12 sm:px-10 sm:py-[60px]">
                    <div className="relative grid grid-cols-1 gap-10 md:grid-cols-5 md:gap-[26px]">
                        {/* Garis oranye tebal 7px penghubung 5 titik di desktop */}
                        <div
                            aria-hidden="true"
                            className="hidden md:block absolute top-[34px] left-[10%] right-[10%] border-t-[7px] border-[#E15616]"
                        />

                        {steps.map((item, idx) => {
                            const IconComponent = STEP_ICONS[idx % STEP_ICONS.length];

                            return (
                                <div
                                    key={item.step}
                                    className="relative flex flex-col items-center text-center"
                                >
                                    <div className="jian-step-circle relative z-10 flex h-[73.67px] w-[73.67px] items-center justify-center rounded-full text-[#F5F5F5]">
                                        <IconComponent className="h-[30px] w-[30px]" />
                                    </div>

                                    <h3 className="font-figtree mt-5 flex min-h-[64px] items-center justify-center text-xl lg:text-[24px] xl:text-[29.12px] font-bold leading-tight xl:leading-[35px] text-[#3C3C3C]">
                                        {item.title}
                                    </h3>

                                    <p className="font-spectral mt-1.5 text-base sm:text-[18px] leading-[105%] text-[#3C3C3C]">
                                        {item.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {ctaLabel && ctaHref && (
                    <div className="mt-8 flex justify-center">
                        <Link
                            href={ctaHref}
                            className="jian-btn-gradient inline-flex h-[44.33px] items-center justify-center rounded-[10px] px-8 font-figtree text-[18px] font-bold text-white transition-all"
                        >
                            {ctaLabel}
                        </Link>
                    </div>
                )}
            </div>
        </section>
    );
}
