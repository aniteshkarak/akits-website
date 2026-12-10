import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Code2, Sparkles } from 'lucide-react';

export default function ProjectCard({ project }) {
  return (
    <article className="group bg-white border border-[#EAECF0] rounded-2xl overflow-hidden flex flex-col justify-between hover:border-[#2563EB]/40 hover:shadow-md transition-all duration-200">
      <div>
        {/* Visual Preview Header */}
        <div
          className="h-44 p-5 flex flex-col justify-between border-b border-[#EAECF0] relative"
          style={{ backgroundColor: project.palette?.bg || '#F8FAFC' }}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-[#101828] bg-white border border-[#EAECF0] px-2.5 py-1 rounded-full">
              <Sparkles className="w-3 h-3 text-[#2563EB]" aria-hidden="true" />
              {project.badgeLabel}
            </span>
            <span className="text-xs font-medium text-[#667085]">
              {project.category}
            </span>
          </div>

          {/* Minimalist UI Mockup Bar */}
          <div className="bg-white border border-[#EAECF0] rounded-xl p-3 shadow-xs">
            <div className="flex items-center gap-1.5 mb-2">
              <span className="w-2 h-2 rounded-full bg-[#EAECF0]" />
              <span className="w-2 h-2 rounded-full bg-[#EAECF0]" />
              <span className="w-2 h-2 rounded-full bg-[#EAECF0]" />
              <span className="ml-2 h-2 w-24 rounded-full bg-[#F2F4F7]" />
            </div>
            <div className="flex items-center justify-between gap-2">
              <div className="space-y-1.5 flex-1">
                <div
                  className="h-2.5 w-3/4 rounded"
                  style={{ backgroundColor: project.palette?.accent || '#2563EB', opacity: 0.85 }}
                />
                <div className="h-2 w-1/2 rounded bg-[#EAECF0]" />
              </div>
              <div className="w-8 h-8 rounded-lg bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center shrink-0">
                <Code2 className="w-4 h-4" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <p className="text-xs font-medium text-[#2563EB] mb-1.5">
            {project.industry}
          </p>
          <h3 className="text-lg font-bold text-[#101828] group-hover:text-[#2563EB] transition-colors">
            <Link to={`/portfolio/${project.slug}`}>{project.title}</Link>
          </h3>
          <p className="mt-2 text-sm text-[#667085] leading-relaxed">
            {project.shortDescription}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="text-xs font-medium text-[#344054] bg-[#F8FAFC] border border-[#EAECF0] px-2.5 py-0.5 rounded-md"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Links */}
      <div className="px-6 py-4 bg-[#F8FAFC]/60 border-t border-[#EAECF0] flex items-center justify-between gap-3">
        <Link
          to={`/portfolio/${project.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors"
        >
          View Case Concept
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>

        <div className="flex items-center gap-2 text-xs text-[#667085]">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#101828]"
            >
              Live <ExternalLink className="w-3 h-3" />
            </a>
          ) : (
            <span>Demo Blueprint</span>
          )}
        </div>
      </div>
    </article>
  );
}
