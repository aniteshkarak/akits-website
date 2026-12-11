import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, GitBranch } from 'lucide-react';
import ProjectStatus from './ProjectStatus';
import TechnologyTags from './TechnologyTags';
import ProjectVisualPlaceholder from './ProjectVisualPlaceholder';

export default function ProjectCard({ project }) {
  return (
    <article className="group bg-white border border-[#EAECF0] rounded-2xl overflow-hidden flex flex-col justify-between hover:border-[#2563EB]/40 hover:shadow-sm transition-all duration-200">
      <div>
        {/* Cover Image or Clearly Labeled Branded Concept Visual */}
        {project.coverImage ? (
          <div className="h-48 overflow-hidden border-b border-[#EAECF0] bg-[#F8FAFC]">
            <img
              src={project.coverImage}
              alt={`${project.title} preview`}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
        ) : (
          <ProjectVisualPlaceholder project={project} size="card" />
        )}

        {/* Card Content */}
        <div className="p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="text-xs font-semibold text-[#2563EB]">
              {project.primaryCategory}
            </span>
            <ProjectStatus status={project.status} compact />
          </div>

          <h3 className="text-lg font-bold text-[#101828] group-hover:text-[#2563EB] transition-colors">
            <Link to={`/portfolio/${project.slug}`}>{project.title}</Link>
          </h3>

          <p className="mt-2 text-sm text-[#667085] leading-relaxed line-clamp-2">
            {project.shortDescription}
          </p>

          {project.technologies?.length > 0 && (
            <div className="mt-4">
              <TechnologyTags technologies={project.technologies} limit={3} />
            </div>
          )}
        </div>
      </div>

      {/* Card Footer */}
      <div className="px-6 py-4 bg-[#F8FAFC]/70 border-t border-[#EAECF0] flex items-center justify-between gap-3">
        <Link
          to={`/portfolio/${project.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors"
        >
          View Case Study
          <ArrowRight
            className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>

        <div className="flex items-center gap-3">
          <a
            href={project.isGithubPublic && project.githubUrl ? project.githubUrl : project.githubProfileUrl || 'https://github.com/aniteshkarak'}
            target="_blank"
            rel="noreferrer"
            title={project.isGithubPublic ? `View ${project.githubRepoName} on GitHub` : `${project.githubRepoName || project.title} (View GitHub Profile)`}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#667085] hover:text-[#101828]"
          >
            <GitBranch className="w-3.5 h-3.5" aria-hidden="true" />
            <span>GitHub</span>
          </a>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
            >
              <span>Live</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
