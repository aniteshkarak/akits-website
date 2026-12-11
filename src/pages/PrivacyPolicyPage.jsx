import SEO from '../components/common/SEO';
import Breadcrumbs from '../components/common/Breadcrumbs';
import { company } from '../data/company';

export default function PrivacyPolicyPage() {
  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'Privacy Policy' },
  ];

  return (
    <>
      <SEO
        title="Privacy Policy"
        description="Privacy Policy for AKITS — Software & Digital Solutions."
        path="/privacy-policy"
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-subtle-grid border-b border-[#EAECF0] py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#101828]">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-[#667085]">
            Applies to {company.brandName} ({company.fullName}) &bull; {company.location.display}
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base text-[#344054] leading-relaxed">
          <div>
            <h2 className="text-xl font-bold text-[#101828] mb-2">1. Information You Provide</h2>
            <p>
              When you choose to contact AKITS ({company.fullName}) through an active enquiry channel (such as email,
              phone, WhatsApp, or a connected enquiry endpoint), we collect only the contact and
              project details you voluntarily provide—such as your name, email address, phone
              number, business name, and project description.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#101828] mb-2">2. Frontend Demo Notice</h2>
            <p>
              While this website operates in its frontend-only phase without a connected backend
              database, submitting the Contact page form performs client-side validation only and
              does not transmit or store personal information on a remote server.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#101828] mb-2">3. How Information Is Used</h2>
            <p>
              Enquiry details shared with AKITS are used solely to respond to your consultation
              request, prepare project proposals, and communicate regarding requested services. We do
              not sell or rent personal contact details to third parties.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#101828] mb-2">4. Third-Party Links</h2>
            <p>
              This website may include external links (such as WhatsApp or GitHub). Once you leave
              this site, those external platforms are governed by their own privacy policies.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#101828] mb-2">5. Contact</h2>
            <p>
              For privacy questions or to request updates or deletion of shared enquiry details,
              please contact us at{' '}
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
