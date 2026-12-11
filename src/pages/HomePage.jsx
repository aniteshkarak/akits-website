import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, CheckCircle2, Sparkles } from 'lucide-react';
import SEO from '../components/common/SEO';
import Button from '../components/common/Button';
import SectionHeader from '../components/common/SectionHeader';
import IconRenderer from '../components/common/IconRenderer';
import HeroIllustration from '../components/home/HeroIllustration';
import ServiceTree from '../components/services/ServiceTree';
import ServiceGrid from '../components/services/ServiceGrid';
import ProjectCard from '../components/portfolio/ProjectCard';
import FAQAccordion from '../components/home/FAQAccordion';
import CTASection from '../components/home/CTASection';
import { company } from '../data/company';
import { projects } from '../data/projects';
import { industries } from '../data/industries';
import { processSteps } from '../data/process';
import { faqs } from '../data/faq';

export default function HomePage() {
  const featuredProjects = projects.slice(0, 3);
  const homeFaqs = faqs.slice(0, 5);

  return (
    <>
      <SEO
        title="Software, Digital Marketing & Business Growth Solutions"
        description="AKITS is a software and digital solutions company in Kharagpur, West Bengal, offering website development, custom software, SEO, and Meta Ads management."
        path="/"
        includeLocalBusiness
      />

      {/* 7.2 Hero */}
      <section className="relative bg-subtle-grid border-b border-[#EAECF0] overflow-hidden">
        <div
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] h-[420px] bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.08),transparent_70%)]"
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-12 sm:py-20 lg:py-22">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 bg-white border border-[#EAECF0] px-3.5 py-1.5 rounded-full text-xs font-medium text-[#344054] shadow-2xs">
                <MapPin className="w-3.5 h-3.5 text-[#2563EB]" aria-hidden="true" />
                <span>{company.location.display}</span>
                <span className="text-[#D0D5DD]">•</span>
                <span className="text-[#2563EB] font-semibold">Software &amp; Digital Growth</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[3.25rem] font-extrabold text-[#101828] leading-[1.1] tracking-tight">
                Building{' '}
                <span className="text-[#2563EB]">Digital Experiences</span>{' '}
                That Grow Businesses.
              </h1>

              <p className="text-base sm:text-lg text-[#667085] leading-relaxed max-w-xl">
                {company.heroSupportingText}
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
                <Button to="/services" variant="primary" size="lg">
                  Explore Our Services
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
                <Button to="/contact" variant="secondary" size="lg">
                  Discuss Your Project
                </Button>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#667085]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
                  Websites &amp; Custom Software
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
                  Meta Ads &amp; Google Ads
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
                  Technical &amp; Local SEO
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroIllustration />
            </div>
          </div>
        </div>

        {/* Bottom Capability Strip */}
        <div className="relative bg-white/85 backdrop-blur-xs border-t border-[#EAECF0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-xs font-medium text-[#344054]">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
              {company.brandName} Core Capabilities
            </span>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-[#667085]">
              <span>React &amp; MERN Engineering</span>
              <span aria-hidden="true" className="text-[#D0D5DD]">/</span>
              <span>Custom Business Software</span>
              <span aria-hidden="true" className="text-[#D0D5DD]">/</span>
              <span>Meta Ads (FB &amp; IG)</span>
              <span aria-hidden="true" className="text-[#D0D5DD]">/</span>
              <span>Google Ads &amp; SEO</span>
              <span aria-hidden="true" className="text-[#D0D5DD]">/</span>
              <span>Brand &amp; Creative Design</span>
            </div>
          </div>
        </div>
      </section>

      {/* 7.3 Introduction */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow="Who We Are"
                title="Technology and digital marketing built around real business goals."
                description={company.introduction}
              />
              <div className="mt-6">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                >
                  Learn more about AKITS
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {company.pillars.map((pillar, idx) => (
                <div
                  key={pillar.title}
                  className="group rounded-2xl border border-[#EAECF0] bg-[#F8FAFC] hover:bg-white hover:border-[#2563EB]/40 hover:shadow-md hover:shadow-[#101828]/5 p-6 transition-all duration-200"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#EFF6FF] text-[#2563EB] text-xs font-bold">
                      0{idx + 1}
                    </span>
                    <span className="h-1 w-8 rounded-full bg-[#EAECF0] group-hover:bg-[#2563EB] transition-colors" />
                  </div>
                  <h3 className="text-base font-bold text-[#101828] mt-1">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#667085] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7.4 Core Services (Desktop Grid + Mobile Interactive Tree) */}
      <section id="core-services" className="py-16 sm:py-20 bg-[#F8FAFC] border-y border-[#EAECF0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <SectionHeader
              eyebrow="Core Services"
              title="Structured digital solutions under one roof."
              description="Explore our seven core service pillars—from responsive websites and custom software to Meta Ads, SEO, and brand design."
            />
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] shrink-0"
            >
              View Complete Service Directory
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Mobile Interactive Expandable Tree (< 768px) */}
          <ServiceTree />

          {/* Desktop Categorized Service Grid (>= 768px) */}
          <ServiceGrid />

          {/* Meta Ads Highlight Banner */}
          <div className="mt-8 bg-white border border-[#EAECF0] rounded-2xl p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                  Major Core Service
                </p>
                <h3 className="text-lg font-bold text-[#101828] mt-0.5">
                  Meta Ads Management (Facebook &amp; Instagram Ecosystem)
                </h3>
                <p className="mt-1 text-sm text-[#667085] max-w-2xl">
                  Structured Facebook and Instagram ad campaigns covering campaign objectives,
                  audience targeting, creative strategy, lead generation, pixel tracking, and
                  transparent reporting.
                </p>
              </div>
            </div>
            <Button
              to="/services/meta-ads-management"
              variant="primary"
              className="shrink-0"
            >
              Explore Meta Ads
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>

      {/* 7.5 Why Choose AKITS? */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Why Choose AKITS"
            title="Built with engineering discipline and business clarity."
            description="We focus on dependable execution, clean design, transparent communication, and measurable technical quality."
            align="center"
            className="mb-12"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {company.whyChoose.map((item, idx) => (
              <div
                key={item.title}
                className={`rounded-2xl border border-[#EAECF0] p-6 bg-white hover:border-[#D0D5DD] transition-colors ${
                  idx === company.whyChoose.length - 1 && company.whyChoose.length % 3 === 1
                    ? 'sm:col-span-2 lg:col-span-3'
                    : ''
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center mb-4">
                  <IconRenderer name={item.icon} className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#101828]">{item.title}</h3>
                <p className="mt-2 text-sm text-[#667085] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7.6 Featured Projects */}
      <section className="py-16 sm:py-20 bg-[#F8FAFC] border-y border-[#EAECF0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <SectionHeader
              eyebrow="Featured Concepts"
              title="Architecture and project concepts."
              description="Representative demo and concept blueprints demonstrating our web development, custom software, and digital marketing workflows."
            />
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] shrink-0"
            >
              Explore All Projects
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* 7.7 Industries We Serve */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <SectionHeader
              eyebrow="Industries We Serve"
              title="Digital solutions tailored to your sector."
              description="From clinics and educational institutes to retail stores, startups, and local businesses across Kharagpur and India."
            />
            <Link
              to="/industries"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] shrink-0"
            >
              See Industry Solutions
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {industries.map((ind) => (
              <Link
                key={ind.id}
                to={`/industries#${ind.slug}`}
                className="group rounded-2xl border border-[#EAECF0] bg-[#F8FAFC] hover:bg-white hover:border-[#2563EB]/40 hover:shadow-sm p-5 transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-white border border-[#EAECF0] text-[#2563EB] flex items-center justify-center mb-3 group-hover:bg-[#2563EB] group-hover:text-white group-hover:border-[#2563EB] transition-colors">
                  <IconRenderer name={ind.icon} className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#101828] group-hover:text-[#2563EB] transition-colors">
                  {ind.name}
                </h3>
                <p className="mt-1.5 text-xs text-[#667085] leading-relaxed">
                  {ind.summary}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7.8 Development Process */}
      <section className="py-16 sm:py-20 bg-[#F8FAFC] border-y border-[#EAECF0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <SectionHeader
              eyebrow="Our Process"
              title="A clear 7-stage delivery workflow."
              description="Structured execution from initial consultation through launch and ongoing support."
            />
            <Link
              to="/process"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] shrink-0"
            >
              Explore Detailed Process
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="relative">
            <div
              className="hidden lg:block absolute top-8 left-8 right-8 h-px bg-[#D0D5DD]"
              aria-hidden="true"
            />
            <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-4">
              {processSteps.map((item) => (
                <div
                  key={item.step}
                  className="bg-white border border-[#EAECF0] hover:border-[#2563EB]/40 rounded-2xl p-4 flex flex-col justify-between shadow-2xs hover:shadow-md transition-all"
                >
                  <div>
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#EFF6FF] border border-[#DBEAFE] text-[#2563EB] text-xs font-bold mb-3">
                      0{item.step}
                    </span>
                    <h3 className="text-sm font-bold text-[#101828]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#667085] leading-relaxed">
                      {item.shortDesc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7.9 Technology Stack */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Technology Stack"
            title="Modern tools for reliable web and software delivery."
            description="We build with battle-tested frontend, backend, database, and cloud technologies."
            align="center"
            className="mb-10"
          />

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
            {company.techStack.map((tech) => (
              <div
                key={tech.name}
                className="rounded-xl border border-[#EAECF0] bg-[#F8FAFC] px-4 py-3.5 text-center"
              >
                <p className="text-sm font-bold text-[#101828]">{tech.name}</p>
                <p className="text-[11px] text-[#667085] mt-0.5">{tech.category}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7.10 FAQ */}
      <section className="py-16 sm:py-20 bg-[#F8FAFC] border-t border-[#EAECF0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <SectionHeader
              eyebrow="FAQ"
              title="Frequently asked questions."
              description="Quick answers about working with AKITS."
            />
            <Link
              to="/faq"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] shrink-0"
            >
              View All FAQs
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <FAQAccordion items={homeFaqs} />
        </div>
      </section>

      {/* 7.11 Final CTA */}
      <CTASection />
    </>
  );
}
