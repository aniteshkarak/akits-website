import { motion } from 'framer-motion';
import ProjectCard from './ProjectCard';
import { portfolioGroups } from '../../data/projects';

export default function PortfolioGrid({
  projects = [],
  viewMode = 'grouped',
  onResetFilters,
}) {
  if (!projects.length) {
    return (
      <div className="text-center py-14 border border-[#EAECF0] rounded-2xl bg-[#F8FAFC] px-4">
        <p className="text-base font-semibold text-[#101828]">
          No projects match the current filter or search query.
        </p>
        <p className="mt-1 text-sm text-[#667085]">
          Try clearing your search or switching back to All Projects.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-4 inline-flex items-center px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-medium transition-colors cursor-pointer"
        >
          Reset Filters
        </button>
      </div>
    );
  }

  if (viewMode === 'grouped') {
    const populatedGroups = portfolioGroups
      .map((group) => ({
        ...group,
        items: projects.filter((p) => p.portfolioGroup === group.id),
      }))
      .filter((group) => group.items.length > 0);

    return (
      <div className="space-y-14">
        {populatedGroups.map((group) => (
          <section key={group.id} aria-labelledby={`group-${group.id}`}>
            <div className="pb-4 mb-6 border-b border-[#EAECF0] flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <h2
                  id={`group-${group.id}`}
                  className="text-xl sm:text-2xl font-bold text-[#101828]"
                >
                  {group.label}
                </h2>
                <p className="text-sm text-[#667085] mt-1">{group.description}</p>
              </div>
              <span className="text-xs font-semibold text-[#2563EB] bg-[#EFF6FF] px-3 py-1 rounded-full self-start sm:self-auto">
                {group.items.length} {group.items.length === 1 ? 'Project' : 'Projects'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {group.items.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </div>
          </section>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((project) => (
        <motion.div
          key={project.id}
          layout
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          <ProjectCard project={project} />
        </motion.div>
      ))}
    </div>
  );
}
