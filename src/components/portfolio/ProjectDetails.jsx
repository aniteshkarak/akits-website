import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  GitBranch,
  AlertTriangle,
  Info,
  Target,
  Layers,
} from 'lucide-react';
import Breadcrumbs from '../common/Breadcrumbs';
import Button from '../common/Button';
import ProjectStatus from './ProjectStatus';
import TechnologyTags from './TechnologyTags';
import ProjectGallery from './ProjectGallery';
import ProjectVisualPlaceholder from './ProjectVisualPlaceholder';
import RelatedProjects from './RelatedProjects';
import CTASection from '../home/CTASection';
import { portfolioGroups, projectStatuses } from '../../data/projects';

export default function ProjectDetails({ project, breadcrumbs = [] }) {
  const groupMeta = portfolioGroups.find((g) => g.id === project.portfolioGroup);
  const statusMeta =
    projectStatuses[project.status] || projectStatuses['to-be-confirmed'];

  return (
    <>
      {/* 1. Project Hero & Visual */}
      <section className="bg-subtle-grid border-b border-[#EAECF0] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB] bg-[#EFF6FF] px-3 py-1 rounded-full">
                  Project {project.number}
                </span>
                {project.category.map((cat) => (
                  <span
                    key={cat}
                    className="text-xs font-medium text-[#344054] bg-white border border-[#EAECF0] px-3 py-1 rounded-full"
                  >
                    {cat}
                  </span>
                ))}
                <ProjectStatus status={project.status} />
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#101828] leading-tight">
                {project.title}
              </h1>

              <p className="text-sm font-medium text-[#2563EB]">
                {project.projectType}
                {groupMeta ? ` · ${groupMeta.shortLabel}` : ''}
              </p>

              <p className="text-base sm:text-lg text-[#667085] leading-relaxed max-w-2xl">
                {project.shortDescription}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Button
                  to={`/contact?service=${encodeURIComponent(project.primaryCategory)}`}
                  variant="primary"
                >
                  Discuss a Similar Project
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#D0D5DD] bg-white hover:bg-[#F8FAFC] text-sm font-semibold text-[#101828] transition-colors"
                  >
                    Visit Live Website
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}

                <a
                  href={project.isGithubPublic && project.githubUrl ? project.githubUrl : project.githubProfileUrl || 'https://github.com/aniteshkarak'}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#EAECF0] bg-white hover:bg-[#F8FAFC] text-sm font-medium text-[#344054] transition-colors"
                >
                  <GitBranch className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
                  {project.isGithubPublic ? 'View GitHub Repo' : 'GitHub Profile'}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              {project.coverImage ? (
                <div className="rounded-2xl overflow-hidden border border-[#EAECF0] bg-white shadow-sm">
                  <img
                    src={project.coverImage}
                    alt={`${project.title} showcase`}
                    className="w-full h-72 object-cover"
                  />
                </div>
              ) : (
                <ProjectVisualPlaceholder project={project} size="hero" />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Body */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Editorial Column */}
          <div className="lg:col-span-8 space-y-10">
            {/* Safety Notice (e.g., MedReportAI / Collégé) */}
            {project.safetyNotice && (
              <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 sm:p-6 flex items-start gap-3.5">
                <AlertTriangle
                  className="w-5 h-5 text-amber-700 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p className="text-sm text-amber-950 leading-relaxed">
                  {project.safetyNotice}
                </p>
              </div>
            )}

            {/* 5. Detailed Project Overview */}
            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-[#101828]">Project Overview</h2>
              <p className="text-base text-[#344054] leading-relaxed">
                {project.overview}
              </p>
            </div>

            {/* 6. Problem or Opportunity */}
            <div className="rounded-2xl border border-[#EAECF0] bg-[#F8FAFC] p-6 sm:p-7 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                <Target className="w-4 h-4" aria-hidden="true" />
                Problem &amp; Opportunity
              </div>
              <p className="text-sm sm:text-base text-[#344054] leading-relaxed">
                {project.problemOrOpportunity}
              </p>
            </div>

            {/* 7. Project Objectives */}
            {project.objectives?.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-[#101828]">
                  Project Objectives
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {project.objectives.map((obj, idx) => (
                    <div
                      key={obj}
                      className="rounded-xl border border-[#EAECF0] bg-white p-4 flex items-start gap-3"
                    >
                      <span className="w-6 h-6 rounded-md bg-[#EFF6FF] text-[#2563EB] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        0{idx + 1}
                      </span>
                      <span className="text-sm text-[#344054] leading-relaxed">
                        {obj}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 8. Features and Capabilities */}
            {project.features?.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Layers className="w-5 h-5 text-[#2563EB]" aria-hidden="true" />
                  <h2 className="text-2xl font-bold text-[#101828]">
                    {project.featuresLabel || 'Features & Capabilities'}
                  </h2>
                </div>

                <ul className="space-y-3 rounded-2xl border border-[#EAECF0] bg-white p-6">
                  {project.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-3 text-sm sm:text-base text-[#344054]"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#2563EB] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {project.scopeNote && (
                  <div className="flex items-start gap-2.5 rounded-xl border border-[#EAECF0] bg-[#F8FAFC] p-4 text-xs sm:text-sm text-[#667085]">
                    <Info
                      className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <p>{project.scopeNote}</p>
                  </div>
                )}
              </div>
            )}

            {/* 10. Screenshots or Gallery */}
            <ProjectGallery project={project} />
          </div>

          {/* Right Sidebar Metadata Column */}
          <aside className="lg:col-span-4 space-y-6">
            {/* 11. Project Status Card */}
            <div className="rounded-2xl border border-[#EAECF0] bg-[#F8FAFC] p-6 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#667085]">
                Project Status
              </p>
              <div className="flex items-center gap-2">
                <ProjectStatus status={project.status} />
              </div>
              <p className="text-sm text-[#344054] leading-relaxed">
                {project.statusNote || statusMeta.description}
              </p>
            </div>

            {/* 9. Technology Stack (Verified Only) */}
            <div className="rounded-2xl border border-[#EAECF0] bg-white p-6 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#667085]">
                Technology Information
              </p>
              <TechnologyTags
                technologies={project.technologies}
                technologyNote={project.technologyNote}
                showEmptyNotice
              />
            </div>

            {/* 12. Verified Website Link & GitHub Information */}
            <div className="rounded-2xl border border-[#EAECF0] bg-white p-6 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#667085]">
                Links &amp; GitHub
              </p>

              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-between w-full gap-2 px-4 py-2.5 rounded-xl border border-[#D0D5DD] hover:border-[#2563EB] text-sm font-semibold text-[#101828] hover:text-[#2563EB] transition-colors"
                >
                  <span className="truncate">{project.liveUrl.replace(/^https?:\/\//, '')}</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              ) : (
                <p className="text-xs text-[#667085] leading-relaxed">
                  No external live deployment URL is published yet.
                </p>
              )}

              <div className="pt-3 border-t border-[#F2F4F7] space-y-2">
                {project.githubRepoName && (
                  <p className="text-xs text-[#667085]">
                    Repository:{' '}
                    <code className="font-mono text-[#101828]">{project.githubRepoName}</code>{' '}
                    {!project.isGithubPublic && '(Private Repo)'}
                  </p>
                )}

                <a
                  href={project.isGithubPublic && project.githubUrl ? project.githubUrl : project.githubProfileUrl || 'https://github.com/aniteshkarak'}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-between w-full gap-2 px-4 py-2.5 rounded-xl bg-[#F8FAFC] hover:bg-[#EFF6FF] border border-[#EAECF0] text-sm font-semibold text-[#101828] hover:text-[#2563EB] transition-colors"
                >
                  <span className="inline-flex items-center gap-2 truncate">
                    <GitBranch className="w-4 h-4 text-[#2563EB] shrink-0" aria-hidden="true" />
                    {project.isGithubPublic ? 'Open Repository on GitHub' : 'More on GitHub (@aniteshkarak)'}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* 13. Related Projects */}
      <RelatedProjects currentProject={project} />

      {/* 14. Contact CTA */}
      <CTASection
        title={`Interested in a solution like ${project.title}?`}
        primaryLabel="Start a Project Enquiry"
        primaryTo={`/contact?service=${encodeURIComponent(project.primaryCategory)}`}
      />
    </>
  );
}
