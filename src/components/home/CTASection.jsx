import { ArrowRight, MessageCircle, Phone, Mail } from 'lucide-react';
import Button from '../common/Button';
import { company } from '../../data/company';

export default function CTASection({
  title = "Let's Build Your Next Digital Success Story.",
  description = 'Whether you need a high-clarity business website, custom web software, SEO visibility, or structured Meta Ads campaigns, our team in Kharagpur is ready to help.',
  primaryLabel = 'Start Your Project',
  primaryTo = '/contact',
}) {
  return (
    <section className="py-16 sm:py-20 bg-[#F8FAFC] border-t border-[#EAECF0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#101828] rounded-3xl p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#60A5FA] mb-3">
              {company.shortTagline}
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
              {title}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#D0D5DD] leading-relaxed">
              {description}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#D0D5DD]">
              <a
                href={company.contact.telHref}
                className="inline-flex items-center gap-2 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-[#60A5FA]" aria-hidden="true" />
                <span>{company.contact.phone}</span>
              </a>
              <a
                href={company.contact.mailtoHref}
                className="inline-flex items-center gap-2 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-[#60A5FA]" aria-hidden="true" />
                <span>{company.contact.email}</span>
              </a>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <Button to={primaryTo} variant="primary" size="lg">
              {primaryLabel}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
            <a
              href={company.contact.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-[#344054] text-white hover:bg-[#1D2939] text-sm sm:text-base font-medium transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#60A5FA]" aria-hidden="true" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
