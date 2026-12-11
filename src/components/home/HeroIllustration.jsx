import { Code2, Search, Megaphone, Globe } from 'lucide-react';

/**
 * Clean, minimalist Hero card summarizing AKITS's core capabilities.
 */
export default function HeroIllustration() {
  return (
    <div className="w-full max-w-lg mx-auto lg:ml-auto">
      <div className="bg-white border border-[#EAECF0] rounded-2xl shadow-sm p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between pb-3.5 border-b border-[#EAECF0]">
          <span className="text-xs font-semibold text-[#344054]">
            AKITS Digital Stack
          </span>
          <span className="text-[11px] font-medium text-[#2563EB] bg-[#EFF6FF] px-2.5 py-0.5 rounded-full">
            End-to-End Delivery
          </span>
        </div>

        <div className="space-y-3">
          <div className="rounded-xl border border-[#EAECF0] bg-[#F8FAFC] p-4 flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-lg bg-[#101828] text-white flex items-center justify-center shrink-0">
              <Code2 className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-bold text-[#101828]">
                Websites &amp; Custom Software
              </p>
              <p className="text-xs text-[#667085] mt-1 leading-relaxed">
                Responsive React sites, e-commerce storefronts, and custom web applications.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-xl border border-[#EAECF0] bg-white p-4">
              <div className="w-8 h-8 rounded-lg bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center mb-2.5">
                <Megaphone className="w-4 h-4" aria-hidden="true" />
              </div>
              <p className="text-sm font-bold text-[#101828]">Meta &amp; Google Ads</p>
              <p className="text-xs text-[#667085] mt-1 leading-relaxed">
                Facebook, Instagram &amp; Search campaigns with tracking.
              </p>
            </div>

            <div className="rounded-xl border border-[#EAECF0] bg-white p-4">
              <div className="w-8 h-8 rounded-lg bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center mb-2.5">
                <Search className="w-4 h-4" aria-hidden="true" />
              </div>
              <p className="text-sm font-bold text-[#101828]">SEO &amp; Visibility</p>
              <p className="text-xs text-[#667085] mt-1 leading-relaxed">
                Technical SEO, schema, and Google Business Profile setup.
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-[#EAECF0] bg-[#F8FAFC] px-4 py-3 flex items-center gap-3">
            <Globe className="w-4 h-4 text-[#2563EB] shrink-0" aria-hidden="true" />
            <p className="text-xs font-medium text-[#344054]">
              Domain, SSL, Cloud Deployment &amp; Ongoing Support
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
