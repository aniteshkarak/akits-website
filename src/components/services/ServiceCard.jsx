import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import IconRenderer from '../common/IconRenderer';

export default function ServiceCard({
  title,
  description,
  icon = 'Layers',
  benefits = [],
  to,
  badge,
  actionLabel = 'Learn More',
}) {
  return (
    <article className="group bg-white border border-[#EAECF0] rounded-2xl p-6 flex flex-col justify-between hover:border-[#2563EB]/40 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#101828]/5 transition-all duration-200">
      <div>
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="w-11 h-11 rounded-xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center shrink-0 group-hover:bg-[#2563EB] group-hover:text-white transition-colors">
            <IconRenderer name={icon} className="w-5 h-5" />
          </div>
          {badge && (
            <span className="text-[11px] font-semibold uppercase tracking-wide text-[#2563EB] bg-[#EFF6FF] px-2.5 py-1 rounded-full">
              {badge}
            </span>
          )}
        </div>

        <h3 className="text-lg font-bold text-[#101828] group-hover:text-[#2563EB] transition-colors">
          {title}
        </h3>

        <p className="mt-2 text-sm text-[#667085] leading-relaxed">
          {description}
        </p>

        {benefits.length > 0 && (
          <ul className="mt-4 space-y-2">
            {benefits.slice(0, 3).map((benefit) => (
              <li key={benefit} className="flex items-start gap-2 text-xs text-[#344054]">
                <CheckCircle2
                  className="w-3.5 h-3.5 text-[#2563EB] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-6 pt-4 border-t border-[#F2F4F7]">
        <Link
          to={to}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors"
        >
          {actionLabel}
          <ArrowRight
            className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}
