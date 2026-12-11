import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Info, Cpu, Globe, Database, Smartphone, GitBranch, ExternalLink } from 'lucide-react';
import SEO from '../components/common/SEO';
import PortfolioHero from '../components/portfolio/PortfolioHero';
import PortfolioFilters from '../components/portfolio/PortfolioFilters';
import PortfolioGrid from '../components/portfolio/PortfolioGrid';
import ProjectCard from '../components/portfolio/ProjectCard';
import CTASection from '../components/home/CTASection';
import { projects, githubProfile } from '../data/projects';

const capabilityPillars = [
  {
    icon: Cpu,
    title: 'AI & OCR Exploration',
    description:
      'Document text extraction, structured parsing, and bilingual AI explanations explored in MedReportAI using Python and Tesseract OCR.',
  },
  {
    icon: Database,
    title: 'SaaS & Web App Architecture',
    description:
      'React frontends, Node.js/NestJS planning, PostgreSQL/Prisma, Redis, Docker, and Supabase integrations for structured platforms.',
  },
  {
    icon: Globe,
    title: 'Business & Client Websites',
    description:
      'Dedicated digital presence websites across recruitment, PG accommodation, real estate, engineering, and travel services.',
  },
  {
    icon: Smartphone,
    title: 'Responsive Product Design',
    description:
      'Mobile-first interfaces, clear enquiry journeys, and SEO foundations tailored for real-world regional and pan-India users.',
  },
];

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState('All Projects');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grouped');

  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'Portfolio' },
  ];

  const featuredProjects = useMemo(
    () => projects.filter((p) => p.featured),
    []
  );

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCat =
        activeCategory === 'All Projects' ||
        project.category.includes(activeCategory);
      const matchesSearch =
        !query ||
        project.title.toLowerCase().includes(query) ||
        project.shortDescription.toLowerCase().includes(query) ||
        project.projectType.toLowerCase().includes(query) ||
        project.category.some((c) => c.toLowerCase().includes(query)) ||
        project.technologies.some((t) =>
          (typeof t === 'string' ? t : t.name).toLowerCase().includes(query)
        );
      return matchesCat && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const showFeaturedSection =
    activeCategory === 'All Projects' && !searchQuery.trim();

  const handleResetFilters = () => {
    setActiveCategory('All Projects');
    setSearchQuery('');
  };

  return (
    <>
      <SEO
        title="Portfolio — Software, AI, Web Apps & Business Websites"
        description="Explore AKITS portfolio across AI & Healthcare (MedReportAI), SaaS & Retail (Deb Jewellery Management), Web Apps (Kharagpur Eats, Collégé, Route King, Maa Malti Tours), Business Websites, and TechSha."
        path="/portfolio"
        breadcrumbs={breadcrumbs}
      />

      {/* 1 & 2. Portfolio Hero & Verified Statistics */}
      <PortfolioHero breadcrumbs={breadcrumbs} />

      {/* 4. Featured Projects */}
      {showFeaturedSection && featuredProjects.length > 0 && (
        <section className="py-12 sm:py-14 bg-white border-b border-[#EAECF0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  Featured Highlights
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#101828] mt-1">
                  Selected Software, Platform &amp; Business Projects
                </h2>
              </div>
              <span className="text-xs text-[#667085]">
                Click any project to read the full case overview
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3 & 5. Category Filters & Complete 11-Project Catalog */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#101828]">
                Complete Project Catalog
              </h2>
              <p className="mt-1 text-sm sm:text-base text-[#667085]">
                Filter across all 11 projects by domain, search by name or technology, or browse by
                portfolio track.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border border-[#EAECF0] bg-[#F8FAFC] p-4 text-xs sm:text-sm text-[#667085]">
            <Info className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong className="text-[#101828]">Accuracy &amp; Status Transparency:</strong>{' '}
              Each project displays its verified status (such as <em>In Development</em>,{' '}
              <em>Prototype</em>, <em>Concept</em>, <em>Discontinued</em>, or{' '}
              <em>Status To Be Confirmed</em>). Unverified links, testimonials, and metrics are
              never fabricated.
            </p>
          </div>

          <PortfolioFilters
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
            resultCount={filteredProjects.length}
          />

          <PortfolioGrid
            projects={filteredProjects}
            viewMode={viewMode}
            onResetFilters={handleResetFilters}
          />
        </div>
      </section>

      {/* 7. Technologies and Capabilities */}
      <section className="py-14 sm:py-16 bg-[#F8FAFC] border-t border-[#EAECF0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                Technologies &amp; Capabilities
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#101828] mt-1">
                From AI &amp; OCR concepts to business websites.
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] shrink-0"
            >
              Explore All AKITS Services
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {capabilityPillars.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.title}
                  className="bg-white border border-[#EAECF0] rounded-2xl p-6"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold text-[#101828]">{cap.title}</h3>
                  <p className="mt-2 text-sm text-[#667085] leading-relaxed">
                    {cap.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Public GitHub Showcase (@aniteshkarak) */}
      <section className="py-14 sm:py-16 bg-white border-t border-[#EAECF0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                <GitBranch className="w-3.5 h-3.5" aria-hidden="true" />
                GitHub &amp; Public Builds
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#101828] mt-1">
                Explore more on GitHub (@{githubProfile.username})
              </h2>
              <p className="mt-1 text-sm text-[#667085]">
                Public repositories and live deployments from our founder&apos;s GitHub profile.
              </p>
            </div>
            <a
              href={githubProfile.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#101828] hover:bg-[#1D2939] text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors shrink-0 self-start md:self-auto"
            >
              <GitBranch className="w-4 h-4 text-[#60A5FA]" aria-hidden="true" />
              Visit GitHub Profile
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {githubProfile.publicShowcaseRepos.map((repo) => (
              <div
                key={repo.repoUrl}
                className="rounded-2xl border border-[#EAECF0] bg-[#F8FAFC] p-5 flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-base font-bold text-[#101828]">{repo.name}</h3>
                  <p className="mt-1.5 text-xs text-[#667085] leading-relaxed">
                    {repo.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#EAECF0] flex items-center justify-between gap-3 text-xs font-semibold">
                  <a
                    href={repo.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[#101828] hover:text-[#2563EB]"
                  >
                    <GitBranch className="w-3.5 h-3.5" aria-hidden="true" />
                    Repository
                  </a>
                  {repo.liveUrl && (
                    <a
                      href={repo.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[#2563EB] hover:underline"
                    >
                      Live App
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Project Enquiry CTA */}
      <CTASection
        title="Have a software product, web app, or business website in mind?"
        primaryLabel="Start Your Project"
        primaryTo="/contact"
      />
    </>
  );
}
