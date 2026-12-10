import { Code2, Search, Megaphone, ShieldCheck, Globe } from 'lucide-react';

/**
 * Clean architectural technology & digital growth visual for the Hero right column.
 * Avoids gimmicky floating blobs while looking distinctly like an engineering-led agency.
 */
export default function HeroIllustration() {
  return (
    <div className="relative w-full max-w-lg mx-auto lg:ml-auto">
      <div className="bg-white border border-[#EAECF0] rounded-2xl shadow-lg p-5 sm:p-6">
        {/* Top Browser/System Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#EAECF0]">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#EAECF0]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#EAECF0]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#EAECF0]" />
            <span className="ml-2 text-xs font-medium text-[#667085]">
              akits-growth-architecture
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#2563EB] bg-[#EFF6FF] px-2.5 py-1 rounded-full">
            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
            MERN + Growth Stack
          </span>
        </div>

        {/* Modular Architecture Diagram Cards */}
        <div className="mt-5 space-y-3.5">
          {/* Layer 1: Web & Custom Software */}
          <div className="rounded-xl border border-[#EAECF0] bg-[#F8FAFC] p-4 flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-[#101828] text-white flex items-center justify-center shrink-0">
              <Code2 className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-bold text-[#101828]">
                  Websites &amp; Custom Software
                </p>
                <span className="text-[11px] font-medium text-[#2563EB]">Layer 01</span>
              </div>
              <p className="text-xs text-[#667085] mt-1">
                React, Tailwind CSS, Node.js, Express &amp; MongoDB architecture built for responsiveness.
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {['Business Sites', 'E-commerce', 'Web Apps', 'APIs'].map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-medium text-[#344054] bg-white border border-[#EAECF0] px-2 py-0.5 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Layer 2: Two-column SEO & Meta Ads */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="rounded-xl border border-[#EAECF0] bg-white p-4">
              <div className="w-9 h-9 rounded-lg bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center mb-3">
                <Megaphone className="w-4 h-4" aria-hidden="true" />
              </div>
              <p className="text-sm font-bold text-[#101828]">Meta &amp; Google Ads</p>
              <p className="text-xs text-[#667085] mt-1 leading-relaxed">
                Facebook, Instagram, Google Search &amp; pixel conversion tracking.
              </p>
            </div>

            <div className="rounded-xl border border-[#EAECF0] bg-white p-4">
              <div className="w-9 h-9 rounded-lg bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center mb-3">
                <Search className="w-4 h-4" aria-hidden="true" />
              </div>
              <p className="text-sm font-bold text-[#101828]">SEO &amp; Local Search</p>
              <p className="text-xs text-[#667085] mt-1 leading-relaxed">
                Technical SEO, schema markup &amp; Google Business Profile setup.
              </p>
            </div>
          </div>

          {/* Layer 3: Infrastructure Bar */}
          <div className="rounded-xl border border-[#EAECF0] bg-[#101828] text-white p-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-lg bg-[#2563EB] flex items-center justify-center shrink-0">
                <Globe className="w-4 h-4 text-white" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-white truncate">
                  Domain, SSL, Cloud Deployment &amp; Support
                </p>
                <p className="text-[11px] text-[#98A2B3] truncate">
                  End-to-end launch readiness for businesses in Kharagpur &amp; across India
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
