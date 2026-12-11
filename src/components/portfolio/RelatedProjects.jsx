import ProjectCard from './ProjectCard';
import { getRelatedProjects } from '../../data/projects';

export default function RelatedProjects({ currentProject }) {
  const related = getRelatedProjects(currentProject, 3);

  if (!related.length) return null;

  return (
    <section className="py-14 sm:py-16 bg-[#F8FAFC] border-t border-[#EAECF0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
            Continue Exploring
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#101828] mt-1">
            Related Projects
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {related.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
