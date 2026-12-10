import { useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ExternalLink, GitBranch, Sparkles } from 'lucide-react';
import SEO from '../components/common/SEO';
import Breadcrumbs from '../components/common/Breadcrumbs';
import Button from '../components/common/Button';
import CTASection from '../components/home/CTASection';
import { projects } from '../data/projects';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <section className="py-20 px-4 text-center max-w-xl mx-auto">
        <SEO
          title="Project Not Found"
          description="The requested project concept could not be found."
          path={`/portfolio/${slug}`}
        />
        <h1 className="text-3xl font-bold text-[#101828]">Project Not Found</h1>
        <p className="mt-3 text-[#667085]">
          The requested project concept could not be located.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Button to="/portfolio" variant="primary">
            Back to Portfolio
          </Button>
        </div>
      </section>
    );
  }

  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'Portfolio', to: '/portfolio' },
    { label: project.title },
  ];

  return (
    <>
      <SEO
        title={project.title}
        description={project.shortDescription}
        path={`/portfolio/${project.slug}`}
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-subtle-grid border-b border-[#EAECF0] py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#101828] bg-white border border-[#EAECF0] px-3 py-1 rounded-full">
              <Sparkles className="w-3.5 h-3.5 text-[#2563EB]" aria-hidden="true" />
              {project.badgeLabel}
            </span>
            <span className="text-xs font-semibold text-[#2563EB] bg-[#EFF6FF] px-3 py-1 rounded-full">
              {project.category}
            </span>
            <span className="text-xs font-medium text-[#667085]">
              {project.industry}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#101828] max-w-4xl">
            {project.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#667085] max-w-3xl leading-relaxed">
            {project.overview}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button
              to={`/contact?service=${encodeURIComponent(project.category)}`}
              variant="primary"
            >
              Build Something Similar
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#D0D5DD] bg-white text-sm font-medium text-[#101828] hover:bg-[#F8FAFC]"
              >
                <ExternalLink className="w-4 h-4" />
                Live Preview
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#EAECF0] bg-white text-xs font-medium text-[#667085]">
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                Live link configurable on deployment
              </span>
            )}

            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#D0D5DD] bg-white text-sm font-medium text-[#101828] hover:bg-[#F8FAFC]"
              >
                <GitBranch className="w-4 h-4" />
                GitHub Repository
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#EAECF0] bg-white text-xs font-medium text-[#667085]">
                <GitBranch className="w-3.5 h-3.5" aria-hidden="true" />
                {project.repoNote}
              </span>
            )}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-8">
            <div className="rounded-2xl border border-[#EAECF0] bg-[#F8FAFC] p-6 sm:p-7">
              <h2 className="text-lg font-bold text-[#101828]">Business Challenge</h2>
              <p className="mt-2 text-sm sm:text-base text-[#344054] leading-relaxed">
                {project.challenge}
              </p>
            </div>

            <div className="rounded-2xl border border-[#EAECF0] bg-white p-6 sm:p-7">
              <h2 className="text-lg font-bold text-[#101828]">Solution Architecture</h2>
              <p className="mt-2 text-sm sm:text-base text-[#344054] leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-[#EAECF0] bg-white p-6">
              <h2 className="text-base font-bold text-[#101828] mb-4">
                Key Deliverables
              </h2>
              <ul className="space-y-3">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#344054]">
                    <CheckCircle2
                      className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#EAECF0] bg-[#F8FAFC] p-6">
              <h2 className="text-base font-bold text-[#101828] mb-3">
                Technologies &amp; Stack
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-medium text-[#101828] bg-white border border-[#EAECF0] px-3 py-1.5 rounded-lg"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
