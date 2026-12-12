/**
 * Heading 1 seragam sesuai spesifikasi Figma:
 * Figtree Bold ~76px pada desktop, #3C3C3C dengan aksen #E15616.
 */
export default function SectionHeading({ title, accent, subtitle, align = 'center' }) {
    const alignmentClass = align === 'left' ? 'text-left' : 'text-center mx-auto';

    return (
        <div className={`max-w-[1054px] ${alignmentClass}`}>
            <h2 className="font-figtree text-3xl font-bold leading-tight text-[#3C3C3C] sm:text-4xl lg:text-[54px] xl:text-[62px] xl:leading-[1.12]">
                {title}{' '}
                {accent && <span className="text-[#E15616]">{accent}</span>}
            </h2>
            {subtitle && (
                <p className="font-spectral mx-auto mt-3 max-w-[960px] text-[15px] leading-[1.45] text-[#3C3C3C]/90 sm:text-[17px]">
                    {subtitle}
                </p>
            )}
        </div>
    );
}
