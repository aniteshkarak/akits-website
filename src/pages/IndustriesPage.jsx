import { Link } from 'react-router-dom';
import { ArrowRight, Globe, Search, Megaphone } from 'lucide-react';
import SEO from '../components/common/SEO';
import Breadcrumbs from '../components/common/Breadcrumbs';
import IconRenderer from '../components/common/IconRenderer';
import CTASection from '../components/home/CTASection';
import { industries } from '../data/industries';

export default function IndustriesPage() {
  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'Industries' },
  ];

  return (
    <>
      <SEO
        title="Industries We Serve"
        description="Discover how AKITS helps clinics, educational institutes, retail stores, real estate, hospitality, startups, professional services, and local businesses grow online."
        path="/industries"
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-subtle-grid border-b border-[#EAECF0] py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2563EB] bg-[#EFF6FF] px-3 py-1 rounded-full mb-3">
              Sector-Specific Expertise
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#101828]">
              Digital solutions adapted to how your industry works.
            </h1>
            <p className="mt-3 text-base sm:text-lg text-[#667085] leading-relaxed">
              Every industry attracts customers differently. Explore how websites, custom software,
              SEO, and Meta &amp; Google advertising work together across eight core sectors.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {industries.map((ind) => (
            <article
              key={ind.id}
              id={ind.slug}
              className="rounded-2xl border border-[#EAECF0] bg-white p-6 sm:p-8 scroll-mt-24"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#EAECF0]">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center shrink-0">
                    <IconRenderer name={ind.icon} className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#101828]">
                      {ind.name}
                    </h2>
                    <p className="mt-1 text-sm sm:text-base text-[#667085] max-w-2xl">
                      {ind.summary}
                    </p>
                  </div>
                </div>

                <Link
                  to={`/contact?service=${encodeURIComponent(ind.recommendedServices[0])}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] shrink-0"
                >
                  Discuss {ind.shortTitle} Solution
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="rounded-xl bg-[#F8FAFC] border border-[#EAECF0] p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2563EB] mb-2">
                    <Globe className="w-4 h-4" aria-hidden="true" />
                    Websites &amp; Software
                  </div>
                  <p className="text-sm text-[#344054] leading-relaxed">
                    {ind.howWeHelp.websitesSoftware}
                  </p>
                </div>

                <div className="rounded-xl bg-[#F8FAFC] border border-[#EAECF0] p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2563EB] mb-2">
                    <Search className="w-4 h-4" aria-hidden="true" />
                    SEO &amp; Visibility
                  </div>
                  <p className="text-sm text-[#344054] leading-relaxed">
                    {ind.howWeHelp.seo}
                  </p>
                </div>

                <div className="rounded-xl bg-[#F8FAFC] border border-[#EAECF0] p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2563EB] mb-2">
                    <Megaphone className="w-4 h-4" aria-hidden="true" />
                    Digital Advertising
                  </div>
                  <p className="text-sm text-[#344054] leading-relaxed">
                    {ind.howWeHelp.advertising}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-[#667085] mr-1">
                  Recommended Services:
                </span>
                {ind.recommendedServices.map((srv) => (
                  <span
                    key={srv}
                    className="text-xs font-medium text-[#344054] bg-[#EFF6FF] border border-[#DBEAFE] px-2.5 py-1 rounded-md"
                  >
                    {srv}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
