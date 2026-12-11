import { useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronDown,
  ArrowRight,
  Phone,
  Mail,
  MessageCircle,
  X,
  Sparkles,
} from 'lucide-react';
import { company } from '../../data/company';
import { serviceCategories } from '../../data/services';

/**
 * Mobile side-panel navigation drawer rendered via portal to document.body
 * so header backdrop-filter never traps fixed positioning.
 */
export default function MobileMenu({ isOpen, onClose }) {
  const [servicesExpanded, setServicesExpanded] = useState(false);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 z-[70]"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation drawer"
        >
          {/* Dimmed Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#101828]/50 backdrop-blur-[2px]"
            aria-hidden="true"
          />

          {/* Slide-over Side Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="fixed inset-y-0 right-0 w-full max-w-[340px] bg-white shadow-2xl border-l border-[#EAECF0] flex flex-col"
          >
            {/* Drawer Header */}
            <div className="h-[68px] px-4 flex items-center justify-between border-b border-[#EAECF0] shrink-0">
              <Link
                to="/"
                onClick={onClose}
                className="flex items-center gap-2.5"
              >
                <svg
                  width="30"
                  height="30"
                  viewBox="0 0 64 64"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <rect width="64" height="64" rx="14" fill="#101828" />
                  <path
                    d="M18 46L30.5 18H35.5L48 46H42.2L39.4 39.2H26.6L23.8 46H18ZM28.5 34.4H37.5L33 23.6L28.5 34.4Z"
                    fill="#FFFFFF"
                  />
                  <circle cx="48" cy="18" r="5" fill="#2563EB" />
                </svg>
                <div className="flex flex-col leading-none">
                  <span className="font-display text-base font-extrabold tracking-tight text-[#101828]">
                    {company.brandName}
                  </span>
                  <span className="text-[9px] font-medium text-[#667085] uppercase tracking-wider">
                    {company.brandDescriptor}
                  </span>
                </div>
              </Link>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="w-11 h-11 inline-flex items-center justify-center rounded-xl border border-[#EAECF0] text-[#101828] hover:bg-[#F8FAFC] active:bg-[#F2F4F7] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Nav Items */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
              {company.navLinks.map((item) => {
                if (item.hasMegaMenu) {
                  return (
                    <div key={item.to} className="pb-1">
                      <div className="flex items-center gap-1">
                        <NavLink
                          to={item.to}
                          onClick={onClose}
                          className={({ isActive }) =>
                            `flex-1 py-2.5 px-3 rounded-xl text-[15px] font-medium min-h-[44px] flex items-center transition-colors ${
                              isActive
                                ? 'text-[#2563EB] bg-[#EFF6FF]'
                                : 'text-[#101828] hover:bg-[#F8FAFC]'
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
                          className="w-11 h-11 flex items-center justify-center rounded-xl text-[#344054] hover:bg-[#F8FAFC] border border-transparent hover:border-[#EAECF0] cursor-pointer"
                        >
                          <ChevronDown
                            className={`w-5 h-5 transition-transform duration-200 ${
                              servicesExpanded ? 'rotate-180 text-[#2563EB]' : ''
                            }`}
                          />
                        </button>
                      </div>

                      <AnimatePresence initial={false}>
                        {servicesExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden"
                          >
                            <div className="mt-1 mb-2 pl-3 space-y-0.5 border-l-2 border-[#EAECF0] ml-3">
                              {serviceCategories.map((cat) => (
                                <Link
                                  key={cat.id}
                                  to={`/services/${cat.slug}`}
                                  onClick={onClose}
                                  className="py-2 px-3 text-sm text-[#344054] hover:text-[#2563EB] hover:bg-[#F8FAFC] rounded-lg min-h-[40px] flex items-center"
                                >
                                  {cat.title}
                                </Link>
                              ))}
                              <Link
                                to="/services/meta-ads-management"
                                onClick={onClose}
                                className="py-2 px-3 text-sm font-semibold text-[#2563EB] bg-[#EFF6FF] rounded-lg min-h-[40px] flex items-center gap-1.5"
                              >
                                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                                Meta Ads Management
                              </Link>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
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
                      `py-2.5 px-3 rounded-xl text-[15px] font-medium min-h-[44px] flex items-center transition-colors ${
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

              <div className="pt-3">
                <Link
                  to="/contact?intent=quote"
                  onClick={onClose}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold py-3 px-5 rounded-xl min-h-[44px] transition-colors shadow-xs"
                >
                  Get a Quote
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Drawer Footer Contact Area */}
            <div className="p-4 bg-[#F8FAFC] border-t border-[#EAECF0] space-y-2 text-sm text-[#344054] shrink-0">
              <a
                href={company.contact.mailtoHref}
                className="flex items-center gap-2.5 py-1.5 hover:text-[#2563EB] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#2563EB] shrink-0" aria-hidden="true" />
                <span className="truncate">{company.contact.email}</span>
              </a>
              <a
                href={company.contact.telHref}
                className="flex items-center gap-2.5 py-1.5 hover:text-[#2563EB] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#2563EB] shrink-0" aria-hidden="true" />
                <span>{company.contact.phone}</span>
              </a>
              <a
                href={company.contact.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 py-1.5 font-semibold text-[#16A34A] hover:text-[#15803D] transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
