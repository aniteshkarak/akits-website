import { useParams } from 'react-router-dom';
import SEO from '../components/common/SEO';
import Button from '../components/common/Button';
import ProjectDetails from '../components/portfolio/ProjectDetails';
import { getProjectBySlug } from '../data/projects';
import { buildProjectSchema } from '../utils/seo';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  if (!project) {
    return (
      <section className="py-20 px-4 text-center max-w-xl mx-auto">
        <SEO
          title="Project Not Found"
          description="The requested project page could not be found on AKITS."
          path={`/portfolio/${slug}`}
        />
        <h1 className="text-3xl font-bold text-[#101828]">Project Not Found</h1>
        <p className="mt-3 text-[#667085]">
          The project case study you requested could not be located. Browse our complete 11-project
          portfolio instead.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Button to="/portfolio" variant="primary">
            Back to Portfolio
          </Button>
          <Button to="/" variant="secondary">
            Home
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
        rawTitle={project.seoTitle || `${project.title} | ${project.primaryCategory} by AKITS`}
        description={project.shortDescription}
        path={`/portfolio/${project.slug}`}
        image={project.coverImage || null}
        breadcrumbs={breadcrumbs}
        extraSchemas={[buildProjectSchema(project)]}
      />

      <ProjectDetails project={project} breadcrumbs={breadcrumbs} />
    </>
  );
}
