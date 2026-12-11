import { motion } from 'framer-motion';

/**
 * Non-interactive, informational scroll progress indicator for the Homepage Project Showcase.
 * Contains zero buttons or manual navigation controls.
 */
export default function ProjectShowcaseProgress({
  activeIndex = 0,
  total = 11,
  scrollYProgress,
  activeTitle = '',
}) {
  const formattedIndex = String(activeIndex + 1).padStart(2, '0');
  const formattedTotal = String(total).padStart(2, '0');

  return (
    <div
      className="w-full pt-3 sm:pt-4 border-t border-[#EAECF0] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
      aria-live="polite"
    >
      <div className="flex items-center justify-between sm:justify-start gap-3">
        <span className="font-display text-xs sm:text-sm font-bold text-[#101828] tabular-nums">
          {formattedIndex}{' '}
          <span className="text-[#98A2B3] font-medium">/ {formattedTotal}</span>
        </span>

        {activeTitle && (
          <span className="text-xs font-medium text-[#667085] truncate max-w-[200px] sm:max-w-xs">
            {activeTitle}
          </span>
        )}
      </div>

      {/* Non-interactive thin scroll progress bar + step pips */}
      <div className="flex items-center gap-3 w-full sm:w-auto sm:min-w-[240px]">
        <div className="relative flex-1 h-1.5 rounded-full bg-[#EAECF0] overflow-hidden">
          <motion.div
            className="h-full bg-[#2563EB] origin-left rounded-full"
            style={{ scaleX: scrollYProgress }}
          />
        </div>

        <div className="hidden sm:flex items-center gap-1" aria-hidden="true">
          {Array.from({ length: total }).map((_, idx) => (
            <span
              key={idx}
              className={`h-1.5 rounded-full transition-all duration-200 ${
                idx === activeIndex
                  ? 'w-4 bg-[#2563EB]'
                  : idx < activeIndex
                    ? 'w-1.5 bg-[#93C5FD]'
                    : 'w-1.5 bg-[#D0D5DD]'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
