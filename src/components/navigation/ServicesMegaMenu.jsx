import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { serviceCategories } from '../../data/services';
import IconRenderer from '../common/IconRenderer';

export default function ServicesMegaMenu({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      className="absolute left-0 right-0 top-full pt-2 z-50"
      onMouseLeave={onClose}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-[#EAECF0] rounded-2xl shadow-xl p-6 lg:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-6 border-b border-[#EAECF0]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                Complete Service Catalog
              </p>
              <h3 className="text-base font-bold text-[#101828] mt-0.5">
                Software, Digital Marketing, SEO &amp; Growth Solutions
              </h3>
            </div>
            <div className="flex items-center gap-3">
              <Link
                to="/services/meta-ads-management"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] bg-[#EFF6FF] hover:bg-[#DBEAFE] px-3 py-1.5 rounded-full transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                Meta Ads Management
              </Link>
              <Link
                to="/services"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#101828] hover:text-[#2563EB] transition-colors"
              >
                View All Services
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {serviceCategories.map((category) => (
              <div
                key={category.id}
                className="group rounded-xl p-3.5 hover:bg-[#F8FAFC] border border-transparent hover:border-[#EAECF0] transition-colors"
              >
                <Link
                  to={`/services/${category.slug}`}
                  onClick={onClose}
                  className="flex items-center gap-2.5 mb-2"
                >
                  <span className="w-8 h-8 rounded-lg bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center shrink-0">
                    <IconRenderer name={category.icon} className="w-4 h-4" />
                  </span>
                  <span className="text-sm font-semibold text-[#101828] group-hover:text-[#2563EB] transition-colors leading-snug">
                    {category.title}
                  </span>
                </Link>

                <ul className="space-y-1 pl-10">
                  {category.services.slice(0, 4).map((srv) => (
                    <li key={srv.slug}>
                      <Link
                        to={`/services/${srv.slug}`}
                        onClick={onClose}
                        className="block text-xs text-[#667085] hover:text-[#2563EB] py-0.5 transition-colors truncate"
                      >
                        {srv.shortName || srv.name}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link
                      to={`/services/${category.slug}`}
                      onClick={onClose}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#2563EB] pt-1 hover:underline"
                    >
                      All {category.services.length} services
                      <ArrowRight className="w-3 h-3" aria-hidden="true" />
                    </Link>
                  </li>
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
