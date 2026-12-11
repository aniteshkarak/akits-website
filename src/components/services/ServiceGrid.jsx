import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { serviceCategories } from '../../data/services';
import IconRenderer from '../common/IconRenderer';

/**
 * Desktop & large tablet categorized Core Services Grid (hidden on mobile).
 * Displays the 7 Core Service categories with descriptions, icons, key sub-links, and hover states.
 */
export default function ServiceGrid() {
  const coreCategories = serviceCategories.filter((cat) => cat.showOnHomeCore);

  return (
    <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {coreCategories.map((category, idx) => {
        const isLastSingle = idx === coreCategories.length - 1 && coreCategories.length % 3 === 1;
        return (
          <article
            key={category.id}
            className={`group bg-white border border-[#EAECF0] rounded-2xl p-6 flex flex-col justify-between hover:border-[#2563EB]/40 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#101828]/5 transition-all duration-200 ${
              isLastSingle ? 'lg:col-span-3 lg:flex-row lg:items-center lg:gap-8' : ''
            }`}
          >
            <div className={isLastSingle ? 'lg:flex-1' : ''}>
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="w-11 h-11 rounded-xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center group-hover:bg-[#2563EB] group-hover:text-white transition-colors">
                  <IconRenderer name={category.icon} className="w-5 h-5" />
                </div>
                {category.id === 'digital-marketing-advertising' && (
                  <Link
                    to="/services/meta-ads-management"
                    className="text-xs font-semibold text-[#2563EB] bg-[#EFF6FF] hover:bg-[#DBEAFE] px-2.5 py-1 rounded-full transition-colors"
                  >
                    Meta Ads Featured
                  </Link>
                )}
              </div>

              <h3 className="text-lg font-bold text-[#101828] group-hover:text-[#2563EB] transition-colors">
                <Link to={`/services/${category.slug}`}>{category.title}</Link>
              </h3>

              <p className="mt-2 text-sm text-[#667085] leading-relaxed">
                {category.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {category.services.slice(0, isLastSingle ? 6 : 4).map((srv) => (
                  <Link
                    key={srv.slug}
                    to={`/services/${srv.slug}`}
                    className="text-xs font-medium text-[#344054] bg-[#F8FAFC] hover:bg-[#EFF6FF] hover:text-[#2563EB] border border-[#EAECF0] px-2.5 py-1 rounded-md transition-colors"
                  >
                    {srv.shortName || srv.name}
                  </Link>
                ))}
              </div>
            </div>

            <div
              className={
                isLastSingle
                  ? 'mt-5 lg:mt-0 lg:shrink-0'
                  : 'mt-6 pt-4 border-t border-[#F2F4F7] flex items-center justify-between'
              }
            >
              <Link
                to={`/services/${category.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors"
              >
                Explore {category.services.length} Services
                <ArrowRight
                  className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </article>
        );
      })}
    </div>
  );
}
