export default function TechnologyTags({
  technologies = [],
  technologyNote = '',
  showEmptyNotice = false,
  limit = null,
}) {
  const visibleItems = limit ? technologies.slice(0, limit) : technologies;

  if (!visibleItems.length) {
    if (!showEmptyNotice) return null;
    return (
      <div className="rounded-xl border border-[#EAECF0] bg-[#F8FAFC] p-4 text-xs text-[#667085]">
        {technologyNote || 'Technology details to be confirmed.'}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {visibleItems.map((tech) => {
          const name = typeof tech === 'string' ? tech : tech.name;
          const note = typeof tech === 'string' ? null : tech.note;
          return (
            <div
              key={name}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#EAECF0] bg-[#F8FAFC] px-2.5 py-1 text-xs"
            >
              <span className="font-semibold text-[#101828]">{name}</span>
              {note && <span className="text-[#667085]">· {note}</span>}
            </div>
          );
        })}
      </div>

      {technologyNote && showEmptyNotice && (
        <p className="text-xs text-[#667085] leading-relaxed">{technologyNote}</p>
      )}
    </div>
  );
}
