import ProjectVisualPlaceholder from './ProjectVisualPlaceholder';

export default function ProjectGallery({ project }) {
  const items = project.gallery || [];

  if (!items.length) return null;

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <h2 className="text-xl sm:text-2xl font-bold text-[#101828]">
          Visual Concept &amp; Gallery
        </h2>
        <span className="text-xs text-[#667085]">
          Branded architectural placeholders (distinct from live product screenshots)
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {items.map((item) => (
          <figure
            key={item.title}
            className="rounded-2xl border border-[#EAECF0] bg-white overflow-hidden"
          >
            {item.imageUrl ? (
              <img
                src={item.imageUrl}
                alt={item.title}
                loading="lazy"
                className="w-full h-56 object-cover border-b border-[#EAECF0]"
              />
            ) : (
              <ProjectVisualPlaceholder
                project={project}
                size="card"
                caption={item.title}
              />
            )}
            <figcaption className="p-4 text-xs sm:text-sm text-[#667085] leading-relaxed">
              <strong className="text-[#101828] block mb-0.5">{item.title}</strong>
              {item.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
