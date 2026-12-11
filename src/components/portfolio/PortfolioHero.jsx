import Breadcrumbs from '../common/Breadcrumbs';
import { getVerifiedPortfolioStats } from '../../data/projects';

export default function PortfolioHero({ breadcrumbs = [] }) {
  const stats = getVerifiedPortfolioStats();

  return (
    <section className="bg-subtle-grid border-b border-[#EAECF0] py-14 sm:py-18">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbs} />

        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2563EB] bg-[#EFF6FF] px-3 py-1 rounded-full mb-3">
            AKITS Project Showcase
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#101828] leading-tight">
            Our Work. Our Innovation. Our Impact.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#667085] leading-relaxed">
            Explore software products, digital platforms, and business solutions designed to solve
            real-world problems. Every project represents our approach to technology, creativity,
            and practical problem-solving.
          </p>
        </div>

        {/* Verified Portfolio Statistics */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white border border-[#EAECF0] rounded-2xl p-5"
            >
              <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#101828]">
                {stat.value}
              </p>
              <p className="text-sm font-semibold text-[#2563EB] mt-1">
                {stat.label}
              </p>
              <p className="text-xs text-[#667085] mt-1 leading-relaxed">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
