import { MapPin, CheckCircle2, ArrowRight, UserCheck } from 'lucide-react';
import SEO from '../components/common/SEO';
import Breadcrumbs from '../components/common/Breadcrumbs';
import SectionHeader from '../components/common/SectionHeader';
import Button from '../components/common/Button';
import IconRenderer from '../components/common/IconRenderer';
import CTASection from '../components/home/CTASection';
import { company } from '../data/company';

const values = [
  {
    title: 'Honesty & Transparency',
    description:
      'We communicate clearly about timelines, costs, technical trade-offs, and realistic digital marketing expectations—never making unsupported promises.',
  },
  {
    title: 'Practical Craftsmanship',
    description:
      'Clean code, accessible interfaces, mobile-first responsiveness, and structured documentation ensure your digital assets stay reliable over time.',
  },
  {
    title: 'Business Alignment',
    description:
      'Technology should solve real problems—whether helping patients book a clinic visit, organizing leads, or improving local search visibility.',
  },
  {
    title: 'Continuous Learning',
    description:
      'From modern React and MERN architecture to Meta Ads and Technical SEO standards, we keep our methods aligned with current best practices.',
  },
];

export default function AboutPage() {
  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'About AKITS' },
  ];

  return (
    <>
      <SEO
        title="About AKITS"
        description="Learn about AKITS, a software development and digital marketing company in Kharagpur, West Bengal, India helping businesses build their online presence."
        path="/about"
        breadcrumbs={breadcrumbs}
        includeLocalBusiness
      />

      {/* About Header */}
      <section className="bg-subtle-grid border-b border-[#EAECF0] py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#2563EB] bg-[#EFF6FF] px-3 py-1 rounded-full mb-4">
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              {company.location.display}
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#101828] leading-tight">
              About {company.name}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#667085] leading-relaxed">
              {company.introduction}
            </p>
            <p className="mt-3 text-sm sm:text-base font-medium text-[#344054]">
              {company.shortTagline}
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-[#EAECF0] bg-[#F8FAFC] p-7 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
              Our Mission
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-[#101828] mt-2">
              Make reliable technology and digital growth accessible to growing businesses.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#667085] leading-relaxed">
              Many startups, clinics, institutes, and local enterprises struggle with fragmented
              freelancers, generic templates, or confusing marketing jargon. Our mission is to
              provide one dependable partner for websites, software, SEO, and digital advertising.
            </p>
          </div>

          <div className="rounded-2xl border border-[#EAECF0] bg-[#F8FAFC] p-7 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
              Our Vision
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-[#101828] mt-2">
              Become a trusted long-term technology and digital partner from Kharagpur to pan-India.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#667085] leading-relaxed">
              We aim to grow alongside the businesses we serve—building maintainable digital
              platforms today that seamlessly scale into full custom software, automation, and
              multi-channel customer acquisition systems tomorrow.
            </p>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-14 sm:py-16 bg-[#F8FAFC] border-t border-[#EAECF0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-[#EAECF0] rounded-2xl p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center gap-7 sm:gap-10">
            {/* Typographic Emblem (No fabricated photo) */}
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-[#101828] text-white flex flex-col items-center justify-center shrink-0 border border-[#EAECF0] shadow-xs">
              <span className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
                AK
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-widest text-[#60A5FA] mt-1">
                {company.brandName}
              </span>
            </div>

            <div className="flex-1 space-y-3">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#2563EB] bg-[#EFF6FF] px-3 py-1 rounded-full">
                <UserCheck className="w-3.5 h-3.5" aria-hidden="true" />
                Leadership
              </div>

              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#101828]">
                  {company.founder}
                </h2>
                <p className="text-sm font-semibold text-[#344054] mt-1">
                  {company.designation}, {company.brandName}{' '}
                  <span className="font-normal text-[#667085]">
                    ({company.fullName})
                  </span>
                </p>
              </div>

              <p className="text-sm sm:text-base text-[#667085] leading-relaxed max-w-3xl">
                {company.introduction} Based in {company.location.display}, {company.brandName}{' '}
                focuses on clear communication, clean software architecture, and practical digital
                marketing built around real business goals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-[#F8FAFC] border-y border-[#EAECF0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Our Values"
            title="Principles that guide every project."
            className="mb-10"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((val, idx) => (
              <div
                key={val.title}
                className="bg-white border border-[#EAECF0] rounded-2xl p-6"
              >
                <span className="text-xs font-bold text-[#2563EB]">0{idx + 1}</span>
                <h3 className="text-base font-bold text-[#101828] mt-1">{val.title}</h3>
                <p className="mt-2 text-sm text-[#667085] leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach & Technology */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-5">
            <SectionHeader
              eyebrow="Our Approach"
              title="Connecting engineering with digital marketing."
              description="A website without visibility rarely generates enquiries, and paid ads pointing to a slow or confusing website waste budget. We bridge both sides."
            />
            <ul className="space-y-3 pt-2">
              {[
                'Discovery-first planning before design or development begins',
                'Mobile-first UI/UX engineered for real-world smartphones and connections',
                'Built-in technical SEO, schema markup, and analytics readiness',
                'Integrated Meta Ads, Google Ads, and creative strategy when you are ready to promote',
              ].map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-[#344054]">
                  <CheckCircle2
                    className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <Button to="/process" variant="secondary">
                View Our 7-Step Process
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#F8FAFC] border border-[#EAECF0] rounded-2xl p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB] mb-2">
              Our Technology
            </p>
            <h3 className="text-xl font-bold text-[#101828] mb-3">
              Modern Full-Stack &amp; Cloud Foundations
            </h3>
            <p className="text-sm text-[#667085] leading-relaxed mb-5">
              We build frontend experiences with React, Vite, and Tailwind CSS, and architect
              applications ready for Node.js, Express.js, MongoDB, MySQL, and Python automation.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {company.techStack.map((tech) => (
                <div
                  key={tech.name}
                  className="bg-white border border-[#EAECF0] rounded-xl px-3.5 py-2.5"
                >
                  <p className="text-xs font-bold text-[#101828]">{tech.name}</p>
                  <p className="text-[11px] text-[#667085]">{tech.category}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="py-16 bg-[#F8FAFC] border-t border-[#EAECF0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Why Work With Us"
            title="What you can expect when partnering with AKITS."
            className="mb-10"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {company.whyChoose.slice(0, 6).map((item) => (
              <div
                key={item.title}
                className="bg-white border border-[#EAECF0] rounded-2xl p-6"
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

      <CTASection />
    </>
  );
}
