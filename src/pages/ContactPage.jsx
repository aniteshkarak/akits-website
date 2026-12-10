import { useSearchParams } from 'react-router-dom';
import { MapPin, Mail, Phone, MessageCircle, Clock } from 'lucide-react';
import SEO from '../components/common/SEO';
import Breadcrumbs from '../components/common/Breadcrumbs';
import ContactForm from '../components/forms/ContactForm';
import { company } from '../data/company';

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get('service') || '';

  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'Contact' },
  ];

  return (
    <>
      <SEO
        title="Contact & Request a Quote"
        description="Contact AKITS in Kharagpur, West Bengal, India for website development, custom software, SEO, or Meta Ads management."
        path="/contact"
        breadcrumbs={breadcrumbs}
        includeLocalBusiness
      />

      <section className="bg-subtle-grid border-b border-[#EAECF0] py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2563EB] bg-[#EFF6FF] px-3 py-1 rounded-full mb-3">
              Start a Conversation
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#101828]">
              Discuss your project with AKITS.
            </h1>
            <p className="mt-3 text-base sm:text-lg text-[#667085] leading-relaxed">
              Share your requirements using the enquiry form below or reach out directly via
              WhatsApp, email, or phone.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Contact Info Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl border border-[#EAECF0] bg-[#F8FAFC] p-6 space-y-5">
              <h2 className="text-lg font-bold text-[#101828]">
                Direct Contact Details
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-white border border-[#EAECF0] text-[#2563EB] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#101828]">Location</p>
                    <p className="text-[#667085]">{company.location.display}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-white border border-[#EAECF0] text-[#2563EB] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#101828]">Email</p>
                    <a
                      href={`mailto:${company.contact.email}`}
                      className="text-[#2563EB] hover:underline break-all"
                    >
                      {company.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-white border border-[#EAECF0] text-[#2563EB] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#101828]">Phone</p>
                    <a
                      href={`tel:${company.contact.phone.replace(/\s+/g, '')}`}
                      className="text-[#344054] hover:text-[#2563EB]"
                    >
                      {company.contact.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-white border border-[#EAECF0] text-[#2563EB] flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#101828]">Availability</p>
                    <p className="text-[#667085]">{company.contact.availabilityNote}</p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={company.contact.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#101828] hover:bg-[#1D2939] text-white text-sm font-semibold px-4 py-3 rounded-xl transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#60A5FA]" aria-hidden="true" />
                  Message on WhatsApp
                </a>
              </div>
            </div>

            {company.contact.isPlaceholderContact && (
              <p className="text-xs text-[#667085] px-1">
                Note: Contact phone, email, and WhatsApp number are configurable via{' '}
                <code>.env</code> or <code>src/data/company.js</code>.
              </p>
            )}
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-8">
            <ContactForm defaultService={preselectedService} />
          </div>
        </div>
      </section>
    </>
  );
}
