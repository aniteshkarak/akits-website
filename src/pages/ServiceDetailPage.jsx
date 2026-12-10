import { useParams, Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, AlertCircle, Layers } from 'lucide-react';
import SEO from '../components/common/SEO';
import Breadcrumbs from '../components/common/Breadcrumbs';
import Button from '../components/common/Button';
import IconRenderer from '../components/common/IconRenderer';
import FAQAccordion from '../components/home/FAQAccordion';
import CTASection from '../components/home/CTASection';
import { findServiceOrCategoryBySlug } from '../data/services';
import { processSteps } from '../data/process';
import { faqs as generalFaqs } from '../data/faq';

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const resolved = findServiceOrCategoryBySlug(slug);

  if (!resolved) {
    return (
      <section className="py-20 px-4 text-center max-w-xl mx-auto">
        <SEO
          title="Service Not Found"
          description="The requested AKITS service page could not be found."
          path={`/services/${slug}`}
        />
        <h1 className="text-3xl font-bold text-[#101828]">Service Not Found</h1>
        <p className="mt-3 text-[#667085]">
          The service you requested could not be located. Browse our complete directory to find
          what you need.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Button to="/services" variant="primary">
            View All Services
          </Button>
          <Button to="/" variant="secondary">
            Back to Home
          </Button>
        </div>
      </section>
    );
  }

  const { type, category, item, relatedServices } = resolved;
  const pageTitle = type === 'category' ? category.title : item.name;
  const isMetaAdsPage =
    slug === 'meta-ads-management' ||
    slug === 'facebook-ads' ||
    slug === 'instagram-ads';

  const breadcrumbs =
    type === 'category'
      ? [
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          { label: category.title },
        ]
      : [
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          { label: category.title, to: `/services/${category.slug}` },
          { label: item.name },
        ];

  const offers =
    type === 'category'
      ? category.services.map((srv) => ({
          title: srv.name,
          description: srv.description,
          slug: srv.slug,
        }))
      : item.metaAdsBreakdown || [
          {
            title: `${item.name} Planning & Architecture`,
            description: `Structured scoping and discovery aligned with your ${category.shortTitle.toLowerCase()} requirements.`,
          },
          {
            title: 'Implementation & Best Practices',
            description: item.description,
          },
          {
            title: 'Responsive & Accessible Delivery',
            description:
              'Tested across mobile, tablet, and desktop environments with clean technical hygiene.',
          },
          {
            title: 'Tracking, Handover & Support',
            description:
              'Clear documentation, performance readiness, and ongoing support options from AKITS.',
          },
        ];

  const keyBenefits = item.benefits || category.benefits || [];

  const serviceFaqs =
    category.faqs && category.faqs.length > 0
      ? [...category.faqs, ...generalFaqs.slice(0, 2)]
      : generalFaqs.slice(0, 4);

  return (
    <>
      <SEO
        title={pageTitle}
        description={item.description || category.description}
        path={`/services/${slug}`}
        breadcrumbs={breadcrumbs}
      />

      {/* 1. Service Hero */}
      <section className="bg-subtle-grid border-b border-[#EAECF0] py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2563EB] bg-[#EFF6FF] px-3 py-1 rounded-full mb-4">
                <IconRenderer name={category.icon} className="w-3.5 h-3.5" />
                <span>{category.title}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#101828] leading-tight">
                {pageTitle}
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[#667085] leading-relaxed max-w-2xl">
                {item.description || category.tagline}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Button to={`/contact?service=${encodeURIComponent(pageTitle)}`} variant="primary" size="lg">
                  Discuss {type === 'category' ? 'This Category' : 'This Service'}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
                <Button to="/services" variant="secondary" size="lg">
                  All Services
                </Button>
              </div>
            </div>

            <div className="lg:col-span-4 bg-white border border-[#EAECF0] rounded-2xl p-6 shadow-xs">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB] mb-3">
                Quick Highlights
              </p>
              <ul className="space-y-3">
                {keyBenefits.slice(0, 4).map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm text-[#344054]">
                    <CheckCircle2
                      className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Service Introduction */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#101828]">
              Overview
            </h2>
            <p className="text-base text-[#344054] leading-relaxed">
              {item.intro || category.intro}
            </p>
            {isMetaAdsPage && (
              <p className="text-base text-[#344054] leading-relaxed">
                Through Meta&apos;s unified advertising ecosystem, Meta Ads lets your business run
                targeted campaigns across <strong>Facebook</strong> and <strong>Instagram</strong>{' '}
                (Feeds, Stories, Reels, and Messenger) from a structured Business Manager setup.
              </p>
            )}
          </div>

          {(isMetaAdsPage || category.id === 'digital-marketing-advertising') && (
            <div className="mt-6 max-w-3xl flex items-start gap-3 bg-[#F8FAFC] border border-[#EAECF0] rounded-xl p-4 text-xs sm:text-sm text-[#667085]">
              <AlertCircle className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                <strong className="text-[#101828]">Transparent Advertising Policy:</strong>{' '}
                AKITS is an independent software and digital marketing agency and does not claim
                official Meta Partner or Google Partner status. Campaign outcomes depend on budget,
                product/service demand, creative testing, and landing page conversion—we never make
                unrealistic guarantees of specific lead volumes, reach, or sales.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 3. What We Offer */}
      <section className="py-14 sm:py-16 bg-[#F8FAFC] border-y border-[#EAECF0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#101828] mb-2">
            What We Offer
          </h2>
          <p className="text-sm sm:text-base text-[#667085] mb-8 max-w-2xl">
            {isMetaAdsPage
              ? 'Structured Meta Ads execution across Facebook and Instagram placements.'
              : `Key deliverables and capabilities included under ${pageTitle}.`}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {offers.map((offer) => (
              <div
                key={offer.title}
                className="bg-white border border-[#EAECF0] rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="w-9 h-9 rounded-lg bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center mb-3">
                    <Layers className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold text-[#101828]">
                    {offer.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#667085] leading-relaxed">
                    {offer.description}
                  </p>
                </div>
                {offer.slug && (
                  <div className="mt-4 pt-3 border-t border-[#F2F4F7]">
                    <Link
                      to={`/services/${offer.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:underline"
                    >
                      View Service Details
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Key Benefits */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#101828]">
              Key Benefits
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#667085]">
              Practical business advantages designed into our {pageTitle.toLowerCase()} delivery.
            </p>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {keyBenefits.map((benefit) => (
              <div
                key={benefit}
                className="rounded-xl border border-[#EAECF0] bg-[#F8FAFC] p-4 flex items-start gap-3"
              >
                <CheckCircle2
                  className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="text-sm font-medium text-[#101828]">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Our Process */}
      <section className="py-14 sm:py-16 bg-[#F8FAFC] border-y border-[#EAECF0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#101828]">
                Our Process
              </h2>
              <p className="mt-1 text-sm sm:text-base text-[#667085]">
                How we plan, build, launch, and support {pageTitle.toLowerCase()}.
              </p>
            </div>
            <Link
              to="/process"
              className="inline-flex items-center gap-1 text-sm font-semibold text-[#2563EB] hover:underline"
            >
              Full Process Details
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {processSteps.slice(0, 4).map((step) => (
              <div key={step.step} className="bg-white border border-[#EAECF0] rounded-xl p-5">
                <span className="text-xs font-bold text-[#2563EB]">Step 0{step.step}</span>
                <h3 className="text-base font-bold text-[#101828] mt-1">{step.title}</h3>
                <p className="mt-1.5 text-xs text-[#667085] leading-relaxed">
                  {step.shortDesc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Frequently Asked Questions */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#101828] mb-6">
            Frequently Asked Questions
          </h2>
          <FAQAccordion items={serviceFaqs} />
        </div>
      </section>

      {/* 7. Related Services */}
      {relatedServices.length > 0 && (
        <section className="py-14 bg-[#F8FAFC] border-t border-[#EAECF0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-[#101828] mb-6">
              Related Services
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/services/${rel.slug}`}
                  className="group bg-white border border-[#EAECF0] hover:border-[#2563EB]/40 rounded-xl p-5 transition-colors"
                >
                  <h3 className="text-sm font-bold text-[#101828] group-hover:text-[#2563EB] transition-colors">
                    {rel.name}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#667085] line-clamp-2">
                    {rel.description}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB]">
                    Learn More
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. Contact CTA */}
      <CTASection
        title={`Ready to get started with ${pageTitle}?`}
        primaryLabel="Request a Consultation"
        primaryTo={`/contact?service=${encodeURIComponent(pageTitle)}`}
      />
    </>
  );
}
