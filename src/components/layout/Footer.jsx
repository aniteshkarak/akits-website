import { Link } from 'react-router-dom';
import { MapPin, Mail, Phone, MessageCircle, ArrowUpRight } from 'lucide-react';
import { company } from '../../data/company';
import { serviceCategories } from '../../data/services';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#101828] text-white border-t border-[#1D2939]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <svg
                width="34"
                height="34"
                viewBox="0 0 64 64"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <rect width="64" height="64" rx="14" fill="#FFFFFF" />
                <path
                  d="M18 46L30.5 18H35.5L48 46H42.2L39.4 39.2H26.6L23.8 46H18ZM28.5 34.4H37.5L33 23.6L28.5 34.4Z"
                  fill="#101828"
                />
                <circle cx="48" cy="18" r="5" fill="#2563EB" />
              </svg>
              <div>
                <span className="font-display text-lg font-extrabold tracking-tight text-white">
                  {company.name}
                </span>
                <p className="text-[11px] text-[#98A2B3] uppercase tracking-wider">
                  Software &amp; Digital Solutions
                </p>
              </div>
            </Link>

            <p className="text-sm text-[#D0D5DD] leading-relaxed max-w-sm">
              {company.introduction}
            </p>

            <div className="flex items-start gap-2 text-sm text-[#98A2B3]">
              <MapPin className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{company.location.display}</span>
            </div>

            {/* Configurable Social Links */}
            <div className="pt-2 flex flex-wrap items-center gap-2">
              {company.socials.map((social) =>
                social.configured && social.url ? (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#D0D5DD] hover:text-white bg-[#1D2939] hover:bg-[#344054] px-3 py-1.5 rounded-md transition-colors"
                  >
                    {social.name}
                    <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                  </a>
                ) : (
                  <span
                    key={social.name}
                    title={`${social.name} link configurable in src/data/company.js`}
                    className="inline-flex items-center text-xs text-[#667085] border border-[#1D2939] px-3 py-1.5 rounded-md"
                  >
                    {social.name}
                  </span>
                )
              )}
            </div>
          </div>

          {/* Service Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#98A2B3] mb-4">
              Core Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {serviceCategories.slice(0, 7).map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/services/${cat.slug}`}
                    className="text-[#D0D5DD] hover:text-white transition-colors"
                  >
                    {cat.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/services/meta-ads-management"
                  className="text-[#60A5FA] hover:text-white font-medium transition-colors"
                >
                  Meta Ads Management
                </Link>
              </li>
            </ul>
          </div>

          {/* Useful Pages */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#98A2B3] mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="text-[#D0D5DD] hover:text-white transition-colors">
                  About AKITS
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-[#D0D5DD] hover:text-white transition-colors">
                  All Services
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="text-[#D0D5DD] hover:text-white transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link to="/industries" className="text-[#D0D5DD] hover:text-white transition-colors">
                  Industries
                </Link>
              </li>
              <li>
                <Link to="/process" className="text-[#D0D5DD] hover:text-white transition-colors">
                  Our Process
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-[#D0D5DD] hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-[#D0D5DD] hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#98A2B3]">
              Get in Touch
            </h3>
            <div className="space-y-3 text-sm text-[#D0D5DD]">
              <a
                href={`mailto:${company.contact.email}`}
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-[#60A5FA] shrink-0" aria-hidden="true" />
                <span>{company.contact.email}</span>
              </a>
              <a
                href={`tel:${company.contact.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-[#60A5FA] shrink-0" aria-hidden="true" />
                <span>{company.contact.phone}</span>
              </a>
              <a
                href={company.contact.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                WhatsApp Enquiry
              </a>
            </div>
            <p className="text-xs text-[#98A2B3]">
              {company.contact.availabilityNote}
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#1D2939] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#98A2B3]">
          <p>
            &copy; {currentYear} {company.fullName}. Serving {company.location.display}.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
