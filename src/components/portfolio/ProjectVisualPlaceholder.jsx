import {
  BrainCircuit,
  Layers,
  Building2,
  Users,
  Bus,
  Utensils,
  GraduationCap,
} from 'lucide-react';

const themeConfigs = {
  ai: {
    bg: 'bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#1D4ED8]/90',
    text: 'text-white',
    muted: 'text-slate-300',
    badge: 'bg-white/10 text-blue-200 border-white/15',
    panel: 'bg-white/10 border-white/15',
    icon: BrainCircuit,
    label: 'AI & Healthcare Concept',
  },
  saas: {
    bg: 'bg-gradient-to-br from-[#101828] to-[#344054]',
    text: 'text-white',
    muted: 'text-slate-300',
    badge: 'bg-[#2563EB]/25 text-blue-100 border-blue-400/30',
    panel: 'bg-white/10 border-white/15',
    icon: Layers,
    label: 'SaaS & Retail Platform',
  },
  social: {
    bg: 'bg-gradient-to-br from-[#EFF6FF] via-white to-[#DBEAFE]',
    text: 'text-[#101828]',
    muted: 'text-[#475467]',
    badge: 'bg-white text-[#2563EB] border-[#BFDBFE]',
    panel: 'bg-white border-[#DBEAFE]',
    icon: Users,
    label: 'Campus Social Concept',
  },
  travel: {
    bg: 'bg-gradient-to-br from-[#F8FAFC] via-[#EFF6FF] to-[#E2E8F0]',
    text: 'text-[#101828]',
    muted: 'text-[#475467]',
    badge: 'bg-white text-[#101828] border-[#D0D5DD]',
    panel: 'bg-white border-[#EAECF0]',
    icon: Bus,
    label: 'Transit & Travel Concept',
  },
  'web-app': {
    bg: 'bg-gradient-to-br from-[#F8FAFC] to-[#EFF6FF]',
    text: 'text-[#101828]',
    muted: 'text-[#475467]',
    badge: 'bg-white text-[#2563EB] border-[#DBEAFE]',
    panel: 'bg-white border-[#EAECF0]',
    icon: Utensils,
    label: 'Web Discovery Concept',
  },
  edtech: {
    bg: 'bg-gradient-to-br from-[#F4F4F5] to-[#E4E4E7]',
    text: 'text-[#18181B]',
    muted: 'text-[#52525B]',
    badge: 'bg-white text-[#3F3F46] border-[#D4D4D8]',
    panel: 'bg-white border-[#D4D4D8]',
    icon: GraduationCap,
    label: 'Archived EdTech Concept',
  },
  business: {
    bg: 'bg-gradient-to-br from-[#F8FAFC] to-[#F1F5F9]',
    text: 'text-[#101828]',
    muted: 'text-[#475467]',
    badge: 'bg-white text-[#344054] border-[#D0D5DD]',
    panel: 'bg-white border-[#EAECF0]',
    icon: Building2,
    label: 'Business Web Presence',
  },
};

/**
 * Distinct editorial visual placeholder for projects without verified live screenshots.
 * Clearly distinguishes branded concept visuals from real product screenshots.
 */
export default function ProjectVisualPlaceholder({
  project,
  size = 'card',
  caption = null,
}) {
  const theme = themeConfigs[project.visualTheme] || themeConfigs.business;
  const Icon = theme.icon;

  return (
    <div
      className={`relative overflow-hidden flex flex-col justify-between ${theme.bg} ${
        size === 'hero' ? 'min-h-[260px] sm:min-h-[300px] p-6 sm:p-8 rounded-2xl border border-[#EAECF0]' : 'h-48 p-5 border-b border-[#EAECF0]'
      }`}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-2 z-10">
        <span
          className={`inline-flex items-center gap-1.5 text-[11px] font-semibold border px-2.5 py-0.5 rounded-full ${theme.badge}`}
        >
          <Icon className="w-3.5 h-3.5" aria-hidden="true" />
          {theme.label}
        </span>

        <span
          className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded border ${theme.badge}`}
        >
          Concept Visual
        </span>
      </div>

      {/* Center Abstract Wireframe Block */}
      <div
        className={`relative z-10 rounded-xl border p-3.5 backdrop-blur-xs ${theme.panel} ${
          size === 'hero' ? 'mt-6' : 'mt-3'
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className={`text-[11px] font-bold uppercase tracking-wider ${theme.muted}`}>
              Project {project.number}
            </p>
            <p className={`text-sm sm:text-base font-bold truncate ${theme.text}`}>
              {project.title}
            </p>
            {caption && (
              <p className={`text-xs mt-1 leading-relaxed ${theme.muted}`}>
                {caption}
              </p>
            )}
          </div>
          <div className="w-9 h-9 rounded-lg bg-[#2563EB] text-white flex items-center justify-center shrink-0">
            <Icon className="w-4 h-4" aria-hidden="true" />
          </div>
        </div>

        {/* Minimalist wireframe bars */}
        <div className="mt-3 grid grid-cols-3 gap-2">
          <div className="h-1.5 rounded-full bg-[#2563EB]/50" />
          <div className="h-1.5 rounded-full bg-current opacity-20" />
          <div className="h-1.5 rounded-full bg-current opacity-15" />
        </div>
      </div>
    </div>
  );
}
