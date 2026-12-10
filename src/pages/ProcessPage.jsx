import { CheckCircle2 } from 'lucide-react';
import SEO from '../components/common/SEO';
import Breadcrumbs from '../components/common/Breadcrumbs';
import CTASection from '../components/home/CTASection';
import { processSteps } from '../data/process';

export default function ProcessPage() {
  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'Our Process' },
  ];

  return (
    <>
      <SEO
        title="Our Development & Marketing Process"
        description="See how AKITS delivers websites, custom software, SEO, and advertising campaigns through our 7-step structured workflow."
        path="/process"
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-subtle-grid border-b border-[#EAECF0] py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2563EB] bg-[#EFF6FF] px-3 py-1 rounded-full mb-3">
              7-Stage Delivery Workflow
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#101828]">
              How we take projects from idea to launch and growth.
            </h1>
            <p className="mt-3 text-base sm:text-lg text-[#667085] leading-relaxed">
              Clear milestones eliminate surprises. Every website, software build, or digital
              marketing engagement follows our structured seven-step process.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {processSteps.map((step) => (
            <article
              key={step.step}
              className="rounded-2xl border border-[#EAECF0] bg-white p-6 sm:p-8 flex flex-col md:flex-row gap-6 md:gap-8 items-start"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#EFF6FF] text-[#2563EB] font-display font-extrabold text-lg flex items-center justify-center shrink-0">
                0{step.step}
              </div>

              <div className="flex-1">
                <h2 className="text-xl font-bold text-[#101828]">
                  {step.title}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-[#344054] leading-relaxed">
                  {step.details}
                </p>

                <div className="mt-4 pt-4 border-t border-[#F2F4F7]">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#667085] mb-2.5">
                    Key Deliverables
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {step.deliverables.map((del) => (
                      <div
                        key={del}
                        className="flex items-start gap-2 text-xs sm:text-sm text-[#344054] bg-[#F8FAFC] border border-[#EAECF0] rounded-lg px-3 py-2"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{del}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
