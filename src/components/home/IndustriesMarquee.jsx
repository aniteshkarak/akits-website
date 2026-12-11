import { Link } from 'react-router-dom';
import { industries } from '../../data/industries';
import IconRenderer from '../common/IconRenderer';

/**
 * Ordered sector sequence as specified for the homepage infinite marquee.
 */
const orderedSectorSlugs = [
  { id: 'healthcare-clinics', displayName: 'Healthcare & Clinics' },
  { id: 'education', displayName: 'Education' },
  { id: 'real-estate', displayName: 'Real Estate' },
  { id: 'retail-ecommerce', displayName: 'Retail & E-commerce' },
  { id: 'hospitality-travel', displayName: 'Travel & Hospitality' },
  { id: 'startups', displayName: 'Startups' },
  { id: 'professional-services', displayName: 'Professional Services' },
  { id: 'local-businesses', displayName: 'Local Businesses' },
];

const orderedSectors = orderedSectorSlugs
  .map((entry, idx) => {
    const match = industries.find((ind) => ind.id === entry.id);
    if (!match) return null;
    return {
      ...match,
      displayName: entry.displayName,
      number: String(idx + 1).padStart(2, '0'),
    };
  })
  .filter(Boolean);

function SectorCard({ sector, isDuplicate = false }) {
  return (
    <Link
      to={`/industries#${sector.slug}`}
      tabIndex={isDuplicate ? -1 : undefined}
      className="group w-[248px] sm:w-[276px] lg:w-[296px] shrink-0 rounded-2xl border border-[#EAECF0] bg-[#F8FAFC] hover:bg-white hover:border-[#2563EB]/40 hover:shadow-sm p-5 transition-all duration-200 flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center justify-between gap-3 mb-3.5">
          <div className="w-10 h-10 rounded-xl bg-white border border-[#EAECF0] text-[#2563EB] flex items-center justify-center group-hover:bg-[#2563EB] group-hover:text-white group-hover:border-[#2563EB] transition-colors shrink-0">
            <IconRenderer name={sector.icon} className="w-5 h-5" />
          </div>
          <span className="text-[11px] font-bold text-[#98A2B3] group-hover:text-[#2563EB] tabular-nums transition-colors">
            {sector.number}
          </span>
        </div>

        <h3 className="text-base font-bold text-[#101828] group-hover:text-[#2563EB] transition-colors">
          {sector.displayName}
        </h3>

        <p className="mt-1.5 text-xs text-[#667085] leading-relaxed line-clamp-2">
          {sector.summary}
        </p>
      </div>
    </Link>
  );
}

/**
 * Seamless infinite right-to-left CSS marquee carousel for the homepage
 * "Digital solutions tailored to your sector." section.
 */
export default function IndustriesMarquee() {
  return (
    <div
      className="sector-marquee-viewport relative overflow-hidden"
      aria-label="Industries served carousel"
    >
      {/* Subtle Edge Fades on Desktop/Tablet */}
      <div
        className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-white to-transparent z-10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white to-transparent z-10"
        aria-hidden="true"
      />

      <div className="sector-marquee-track py-1">
        {/* Primary Accessible Track */}
        <div className="sector-marquee-group flex shrink-0 gap-4 sm:gap-5 pr-4 sm:pr-5">
          {orderedSectors.map((sector) => (
            <SectorCard key={`primary-${sector.id}`} sector={sector} />
          ))}
        </div>

        {/* Duplicated Track for Seamless Loop (Hidden from Screen Readers & Tab Order) */}
        <div
          className="sector-marquee-group sector-marquee-duplicate flex shrink-0 gap-4 sm:gap-5 pr-4 sm:pr-5"
          aria-hidden="true"
        >
          {orderedSectors.map((sector) => (
            <SectorCard
              key={`duplicate-${sector.id}`}
              sector={sector}
              isDuplicate
            />
          ))}
        </div>
      </div>
    </div>
  );
}
