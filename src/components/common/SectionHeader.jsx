import { cn } from '../../utils/cn';

export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
}) {
  return (
    <div
      className={cn(
        'max-w-2xl',
        align === 'center' && 'mx-auto text-center',
        className
      )}
    >
      {eyebrow && (
        <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2563EB] bg-[#EFF6FF] px-3 py-1 rounded-full mb-3">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl sm:text-3xl lg:text-[2.25rem] font-bold text-[#101828] leading-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base sm:text-lg text-[#667085] leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
