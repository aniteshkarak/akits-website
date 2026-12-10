import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ChevronDown, ArrowRight, Phone, Mail } from 'lucide-react';
import { company } from '../../data/company';
import { serviceCategories } from '../../data/services';

export default function MobileMenu({ isOpen, onClose }) {
  const [servicesExpanded, setServicesExpanded] = useState(false);

  if (!isOpen) return null;

  return (
    <div
      className="lg:hidden fixed inset-x-0 top-[68px] bottom-0 z-40 bg-white border-t border-[#EAECF0] overflow-y-auto"
      role="dialog"
      aria-label="Mobile navigation"
    >
      <div className="px-4 py-5 space-y-1.5">
        {company.navLinks.map((item) => {
          if (item.hasMegaMenu) {
            return (
              <div key={item.to} className="border-b border-[#F2F4F7] pb-1.5">
                <div className="flex items-center justify-between">
                  <NavLink
                    to={item.to}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `flex-1 py-3 px-3 rounded-lg text-base font-medium min-h-[44px] flex items-center ${
                        isActive ? 'text-[#2563EB] bg-[#EFF6FF]' : 'text-[#101828]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                  <button
                    type="button"
                    onClick={() => setServicesExpanded((prev) => !prev)}
                    aria-expanded={servicesExpanded}
                    aria-label="Toggle service categories"
                    className="w-11 h-11 flex items-center justify-center rounded-lg text-[#344054] hover:bg-[#F8FAFC]"
                  >
                    <ChevronDown
                      className={`w-5 h-5 transition-transform duration-200 ${
                        servicesExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>

                {servicesExpanded && (
                  <div className="mt-1 mb-2 pl-3 space-y-1 border-l-2 border-[#EAECF0] ml-3">
                    {serviceCategories.map((cat) => (
                      <Link
                        key={cat.id}
                        to={`/services/${cat.slug}`}
                        onClick={onClose}
                        className="block py-2.5 px-3 text-sm text-[#344054] hover:text-[#2563EB] hover:bg-[#F8FAFC] rounded-lg min-h-[44px] flex items-center"
                      >
                        {cat.title}
                      </Link>
                    ))}
                    <Link
                      to="/services/meta-ads-management"
                      onClick={onClose}
                      className="block py-2.5 px-3 text-sm font-semibold text-[#2563EB] bg-[#EFF6FF] rounded-lg min-h-[44px] flex items-center"
                    >
                      Meta Ads Management (Featured)
                    </Link>
                  </div>
                )}
              </div>
            );
          }

          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={onClose}
              className={({ isActive }) =>
                `block py-3 px-3 rounded-lg text-base font-medium min-h-[44px] flex items-center ${
                  isActive
                    ? 'text-[#2563EB] bg-[#EFF6FF]'
                    : 'text-[#101828] hover:bg-[#F8FAFC]'
                }`
              }
            >
              {item.label}
            </NavLink>
          );
        })}

        <div className="pt-4 space-y-3">
          <Link
            to="/contact?intent=quote"
            onClick={onClose}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold py-3 px-5 rounded-lg min-h-[44px] transition-colors"
          >
            Get a Quote
            <ArrowRight className="w-4 h-4" />
          </Link>

          <div className="pt-3 border-t border-[#EAECF0] space-y-2 text-sm text-[#667085]">
            <a
              href={`mailto:${company.contact.email}`}
              className="flex items-center gap-2.5 py-1.5 hover:text-[#101828]"
            >
              <Mail className="w-4 h-4 text-[#2563EB]" />
              {company.contact.email}
            </a>
            <a
              href={`tel:${company.contact.phone.replace(/\s+/g, '')}`}
              className="flex items-center gap-2.5 py-1.5 hover:text-[#101828]"
            >
              <Phone className="w-4 h-4 text-[#2563EB]" />
              {company.contact.phone}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
