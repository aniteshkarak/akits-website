import { useState, useMemo } from 'react';
import SEO from '../components/common/SEO';
import Breadcrumbs from '../components/common/Breadcrumbs';
import FAQAccordion from '../components/home/FAQAccordion';
import CTASection from '../components/home/CTASection';
import { faqs } from '../data/faq';

export default function FaqPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'FAQ' },
  ];

  const categories = useMemo(
    () => ['All', ...new Set(faqs.map((f) => f.category))],
    []
  );

  const filteredFaqs = useMemo(
    () =>
      selectedCategory === 'All'
        ? faqs
        : faqs.filter((f) => f.category === selectedCategory),
    [selectedCategory]
  );

  return (
    <>
      <SEO
        title="Frequently Asked Questions"
        description="Answers to common questions about AKITS web development, custom software, Meta Ads management, SEO, hosting, and project timelines."
        path="/faq"
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-subtle-grid border-b border-[#EAECF0] py-14 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2563EB] bg-[#EFF6FF] px-3 py-1 rounded-full mb-3">
            Help &amp; Clarity
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#101828]">
            Frequently Asked Questions
          </h1>
          <p className="mt-3 text-base sm:text-lg text-[#667085] leading-relaxed">
            Clear answers about our services, process, timelines, Meta Ads management, and future
            MERN backend readiness.
          </p>

          <div className="mt-7 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#101828] text-white'
                    : 'bg-white border border-[#EAECF0] text-[#344054] hover:bg-[#F8FAFC]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FAQAccordion items={filteredFaqs} />
        </div>
      </section>

      <CTASection />
    </>
  );
}
