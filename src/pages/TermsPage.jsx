import SEO from '../components/common/SEO';
import Breadcrumbs from '../components/common/Breadcrumbs';
import { company } from '../data/company';

export default function TermsPage() {
  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'Terms & Conditions' },
  ];

  return (
    <>
      <SEO
        title="Terms & Conditions"
        description="Terms and Conditions for using the AKITS website and engaging with our services."
        path="/terms-and-conditions"
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-subtle-grid border-b border-[#EAECF0] py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#101828]">
            Terms &amp; Conditions
          </h1>
          <p className="mt-2 text-sm text-[#667085]">
            {company.brandName} ({company.fullName}) &bull; {company.location.display}
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base text-[#344054] leading-relaxed">
          <div>
            <h2 className="text-xl font-bold text-[#101828] mb-2">1. Website Purpose</h2>
            <p>
              This website provides informational overviews of software development, web design,
              SEO, creative design, and digital marketing services offered by AKITS ({company.fullName}). Submitting an
              enquiry does not create a binding service contract until scope, deliverables,
              timelines, and fees are mutually agreed upon in writing.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#101828] mb-2">
              2. Digital Marketing &amp; Advertising Disclaimers
            </h2>
            <p>
              AKITS manages Meta Ads (Facebook &amp; Instagram) and Google Ads campaigns using
              structured targeting, creative testing, and conversion tracking. Because market
              demand, platform algorithms, ad budgets, and competition vary, AKITS does not
              guarantee specific lead volumes, impressions, rankings, or sales figures. AKITS
              operates independently and does not claim official Meta Partner or Google Partner
              accreditation unless explicitly verified.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#101828] mb-2">
              3. Concept &amp; Demo Showcase Items
            </h2>
            <p>
              Projects marked as &ldquo;Concept Demo&rdquo; or &ldquo;Concept Blueprint&rdquo; in
              the portfolio illustrate architectural capabilities and design patterns created by
              AKITS and do not represent endorsed third-party client testimonials.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#101828] mb-2">4. Intellectual Property</h2>
            <p>
              Unless otherwise agreed in a specific project agreement, the brand assets, code, and
              written content published on this website belong to AKITS. Client project ownership
              and repository transfer terms are defined per project agreement.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#101828] mb-2">5. Contact</h2>
            <p>
              Questions regarding these terms may be directed to{' '}
              <a
                href={company.contact.mailtoHref}
                className="text-[#2563EB] hover:underline"
              >
                {company.contact.email}
              </a>
              {' '}or{' '}
              <a
                href={company.contact.telHref}
                className="text-[#2563EB] hover:underline"
              >
                {company.contact.phone}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
