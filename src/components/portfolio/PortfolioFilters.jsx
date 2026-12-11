import { Search, X, LayoutGrid, Layers } from 'lucide-react';
import { portfolioCategories } from '../../data/projects';

export default function PortfolioFilters({
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  viewMode,
  onViewModeChange,
  resultCount,
}) {
  return (
    <div className="space-y-5">
      {/* Search + Track View Toggle */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative w-full md:max-w-sm">
          <Search
            className="w-4 h-4 text-[#667085] absolute left-3.5 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search projects by name, domain, or stack..."
            aria-label="Search portfolio projects"
            className="w-full bg-white border border-[#D0D5DD] rounded-xl pl-10 pr-10 py-2.5 text-sm text-[#101828] placeholder:text-[#98A2B3] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#667085] hover:text-[#101828] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex items-center justify-between md:justify-end gap-3">
          <span className="text-xs font-medium text-[#667085]">
            Showing <strong className="text-[#101828]">{resultCount}</strong>{' '}
            {resultCount === 1 ? 'project' : 'projects'}
          </span>

          <div
            className="inline-flex items-center rounded-xl border border-[#EAECF0] bg-[#F8FAFC] p-1"
            role="group"
            aria-label="Portfolio layout mode"
          >
            <button
              type="button"
              onClick={() => onViewModeChange('grouped')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                viewMode === 'grouped'
                  ? 'bg-white text-[#101828] shadow-2xs border border-[#EAECF0]'
                  : 'text-[#667085] hover:text-[#101828]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              By Track (A–D)
            </button>
            <button
              type="button"
              onClick={() => onViewModeChange('grid')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-white text-[#101828] shadow-2xs border border-[#EAECF0]'
                  : 'text-[#667085] hover:text-[#101828]'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
              All Grid
            </button>
          </div>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div
        className="flex flex-wrap gap-2"
        role="tablist"
        aria-label="Portfolio categories"
      >
        {portfolioCategories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onCategoryChange(cat)}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#101828] text-white'
                  : 'bg-white border border-[#EAECF0] text-[#344054] hover:bg-[#F8FAFC]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>
    </div>
  );
}
