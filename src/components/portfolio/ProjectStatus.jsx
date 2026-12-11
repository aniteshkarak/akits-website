import { projectStatuses } from '../../data/projects';

const toneClasses = {
  emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  blue: 'bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]',
  amber: 'bg-amber-50 text-amber-800 border-amber-200',
  indigo: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  slate: 'bg-slate-100 text-slate-700 border-slate-200',
  neutral: 'bg-zinc-100 text-zinc-700 border-zinc-300',
  gray: 'bg-[#F8FAFC] text-[#475467] border-[#D0D5DD]',
};

const dotClasses = {
  emerald: 'bg-emerald-500',
  blue: 'bg-[#2563EB]',
  amber: 'bg-amber-500',
  indigo: 'bg-indigo-500',
  slate: 'bg-slate-500',
  neutral: 'bg-zinc-500',
  gray: 'bg-[#667085]',
};

export default function ProjectStatus({ status = 'to-be-confirmed', compact = false }) {
  const meta = projectStatuses[status] || projectStatuses['to-be-confirmed'];
  const badgeStyle = toneClasses[meta.tone] || toneClasses.gray;
  const dotStyle = dotClasses[meta.tone] || dotClasses.gray;

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-semibold border rounded-full ${badgeStyle} ${
        compact ? 'text-[11px] px-2.5 py-0.5' : 'text-xs px-3 py-1'
      }`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${dotStyle}`} aria-hidden="true" />
      {meta.label}
    </span>
  );
}
