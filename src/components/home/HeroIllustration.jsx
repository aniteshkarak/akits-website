import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Code2,
  Search,
  Megaphone,
  ShieldCheck,
  Globe,
  ArrowUpRight,
  Layers,
  CheckCircle2,
} from 'lucide-react';

const blueprintTabs = [
  {
    id: 'engineering',
    label: 'Web & Software',
    icon: Code2,
    codeLabel: 'LAYER 01 — ENGINEERING',
    title: 'Websites, E-commerce & Custom Web Apps',
    summary:
      'Modular React frontends and Node.js / Express / MongoDB-ready backends built mobile-first.',
    modules: [
      { name: 'Business & Corporate Sites', status: 'Responsive' },
      { name: 'Custom Web Applications', status: 'MERN Ready' },
      { name: 'API & Database Architecture', status: 'Scalable' },
    ],
    tags: ['React', 'Tailwind CSS', 'Node.js', 'MongoDB'],
    to: '/services/website-software-development',
  },
  {
    id: 'growth',
    label: 'Meta Ads & SEO',
    icon: Megaphone,
    codeLabel: 'LAYER 02 — VISIBILITY & ADS',
    title: 'Meta Ads (Facebook & Instagram) + SEO',
    summary:
      'Structured paid campaigns paired with technical SEO, schema markup, and Google Business Profile optimization.',
    modules: [
      { name: 'Meta Ads (FB & IG Funnel)', status: 'Pixel Tracked' },
      { name: 'Google Search & Display', status: 'Intent Focus' },
      { name: 'Technical & Local SEO', status: 'Schema Ready' },
    ],
    tags: ['Meta Ads', 'Google Ads', 'Local SEO', 'Analytics'],
    to: '/services/meta-ads-management',
  },
  {
    id: 'infra',
    label: 'Cloud & Launch',
    icon: Globe,
    codeLabel: 'LAYER 03 — INFRASTRUCTURE',
    title: 'Domain, SSL, Deployment & Support',
    summary:
      'Clean DNS configuration, HTTPS enforcement, cloud CI/CD deployment, and ongoing maintenance.',
    modules: [
      { name: 'Domain & Business Email', status: 'SPF / DKIM' },
      { name: 'Cloud & Vercel Deployment', status: 'HTTPS SSL' },
      { name: 'Backups & Maintenance', status: 'Monitored' },
    ],
    tags: ['DNS', 'SSL / HTTPS', 'Cloud Hosting', 'Support'],
    to: '/services/domain-hosting-infrastructure',
  },
];

/**
 * Interactive architectural showcase card for the Hero right column.
 * Visitors can switch between AKITS's 3 digital stack layers.
 */
export default function HeroIllustration() {
  const [activeTabId, setActiveTabId] = useState('engineering');
  const activeTab =
    blueprintTabs.find((tab) => tab.id === activeTabId) || blueprintTabs[0];

  return (
    <div className="relative w-full max-w-lg mx-auto lg:ml-auto">
      {/* Subtle architectural glow */}
      <div
        className="pointer-events-none absolute -inset-4 rounded-3xl bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.12),transparent_65%)]"
        aria-hidden="true"
      />

      <div className="relative bg-white border border-[#EAECF0] rounded-2xl shadow-xl shadow-[#101828]/5 p-5 sm:p-6">
        {/* Top Window Chrome */}
        <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#EAECF0]">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-[#101828]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#D0D5DD]" />
            <span className="ml-1.5 text-xs font-semibold text-[#344054] truncate">
              AKITS Solution Stack
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#2563EB] bg-[#EFF6FF] px-2.5 py-1 rounded-full shrink-0">
            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
            Interactive Preview
          </span>
        </div>

        {/* Interactive Layer Switcher Tabs */}
        <div
          className="mt-4 grid grid-cols-3 gap-1.5 bg-[#F8FAFC] p-1 rounded-xl border border-[#EAECF0]"
          role="tablist"
          aria-label="AKITS architecture layers"
        >
          {blueprintTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = tab.id === activeTabId;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTabId(tab.id)}
                className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-white text-[#101828] shadow-xs border border-[#EAECF0]'
                    : 'text-[#667085] hover:text-[#101828]'
                }`}
              >
                <Icon
                  className={`w-3.5 h-3.5 shrink-0 ${
                    isActive ? 'text-[#2563EB]' : 'text-[#98A2B3]'
                  }`}
                  aria-hidden="true"
                />
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Animated Active Layer Detail */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="mt-4 space-y-4"
          >
            <div className="rounded-xl border border-[#EAECF0] bg-[#F8FAFC] p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-bold tracking-wider uppercase text-[#2563EB]">
                  {activeTab.codeLabel}
                </span>
                <Layers className="w-4 h-4 text-[#98A2B3]" aria-hidden="true" />
              </div>
              <h2 className="text-base font-bold text-[#101828] mt-1">
                {activeTab.title}
              </h2>
              <p className="text-xs text-[#667085] mt-1.5 leading-relaxed">
                {activeTab.summary}
              </p>
            </div>

            {/* Module Rows */}
            <div className="space-y-2">
              {activeTab.modules.map((mod) => (
                <div
                  key={mod.name}
                  className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border border-[#EAECF0] bg-white"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <CheckCircle2
                      className="w-4 h-4 text-[#2563EB] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="text-xs sm:text-sm font-medium text-[#101828] truncate">
                      {mod.name}
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold text-[#344054] bg-[#F8FAFC] border border-[#EAECF0] px-2 py-0.5 rounded-md shrink-0">
                    {mod.status}
                  </span>
                </div>
              ))}
            </div>

            {/* Footer Tag Strip + Direct Link */}
            <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#F2F4F7]">
              <div className="flex flex-wrap gap-1.5">
                {activeTab.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-medium text-[#344054] bg-[#EFF6FF] text-[#1D4ED8] px-2 py-0.5 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <Link
                to={activeTab.to}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:underline shrink-0"
              >
                Explore Layer
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Bottom Dark Anchor Bar */}
        <div className="mt-4 rounded-xl bg-[#101828] text-white px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <Search className="w-4 h-4 text-[#60A5FA] shrink-0" aria-hidden="true" />
            <p className="text-xs text-[#D0D5DD] truncate">
              Built for startups, clinics, institutes &amp; growing businesses
            </p>
          </div>
          <Link
            to="/contact"
            className="text-xs font-semibold text-[#60A5FA] hover:text-white shrink-0"
          >
            Start &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
