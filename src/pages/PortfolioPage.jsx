import { useState, useMemo } from 'react';
import { Search, Info, X } from 'lucide-react';
import SEO from '../components/common/SEO';
import Breadcrumbs from '../components/common/Breadcrumbs';
import ProjectCard from '../components/portfolio/ProjectCard';
import CTASection from '../components/home/CTASection';
import { projects, projectCategories } from '../data/projects';

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'Portfolio' },
  ];

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCat =
        activeCategory === 'All' || project.category === activeCategory;
      const matchesSearch =
        !query ||
        project.title.toLowerCase().includes(query) ||
        project.shortDescription.toLowerCase().includes(query) ||
        project.industry.toLowerCase().includes(query) ||
        project.technologies.some((t) => t.toLowerCase().includes(query));
      return matchesCat && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <>
      <SEO
        title="Portfolio & Concept Architecture"
        description="Explore AKITS concept demos and digital solution blueprints across web development, e-commerce, custom software, and Meta Ads funnels."
        path="/portfolio"
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-subtle-grid border-b border-[#EAECF0] py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2563EB] bg-[#EFF6FF] px-3 py-1 rounded-full mb-3">
              Project Concepts &amp; Case Blueprints
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#101828]">
              Solutions designed for real business workflows.
            </h1>
            <p className="mt-3 text-base sm:text-lg text-[#667085] leading-relaxed">
              Explore our concept builds and architecture blueprints illustrating how AKITS
              approaches healthcare portals, retail e-commerce, educational platforms, custom
              software dashboards, and Meta Ads lead funnels.
            </p>
          </div>

          {/* Transparent Concept Notice */}
          <div className="mt-6 flex items-start gap-2.5 bg-white border border-[#EAECF0] rounded-xl p-4 max-w-3xl text-xs sm:text-sm text-[#667085]">
            <Info className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong className="text-[#101828]">Transparency Note:</strong> Items below are
              clearly labeled Concept Demos / Blueprints showcasing AKITS engineering and marketing
              architecture without fabricating client endorsements, live URLs, or unverified metrics.
            </p>
          </div>

          {/* Filter & Search */}
          <div className="mt-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Portfolio categories">
              {projectCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    activeCategory === cat
                      ? 'bg-[#101828] text-white'
                      : 'bg-white border border-[#EAECF0] text-[#344054] hover:bg-[#F8FAFC]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search
                className="w-4 h-4 text-[#667085] absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by tech or industry..."
                aria-label="Search portfolio projects"
                className="w-full bg-white border border-[#D0D5DD] rounded-xl pl-10 pr-9 py-2 text-sm text-[#101828] placeholder:text-[#98A2B3] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#667085] hover:text-[#101828]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredProjects.length === 0 ? (
            <div className="text-center py-14 border border-[#EAECF0] rounded-2xl bg-[#F8FAFC]">
              <p className="text-base font-semibold text-[#101828]">
                No matching projects found.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All');
                  setSearchQuery('');
                }}
                className="mt-4 px-4 py-2 rounded-lg bg-[#2563EB] text-white text-sm font-medium cursor-pointer"
              >
                Show All Projects
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          )}
        </div>
      </section>

      <CTASection />
    </>
  );
}
