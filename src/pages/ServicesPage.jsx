import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight, Sparkles, X } from 'lucide-react';
import SEO from '../components/common/SEO';
import Breadcrumbs from '../components/common/Breadcrumbs';
import IconRenderer from '../components/common/IconRenderer';
import ServiceCard from '../components/services/ServiceCard';
import ServiceTree from '../components/services/ServiceTree';
import Button from '../components/common/Button';
import CTASection from '../components/home/CTASection';
import { serviceCategories } from '../data/services';

export default function ServicesPage() {
  const [selectedCategoryId, setSelectedCategoryId] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'Services' },
  ];

  const totalServiceCount = useMemo(
    () => serviceCategories.reduce((acc, cat) => acc + cat.services.length, 0),
    []
  );

  const filteredCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return serviceCategories
      .filter((cat) => selectedCategoryId === 'all' || cat.id === selectedCategoryId)
      .map((cat) => {
        if (!query) return cat;
        const catMatches =
          cat.title.toLowerCase().includes(query) ||
          cat.description.toLowerCase().includes(query);
        const matchingServices = cat.services.filter(
          (srv) =>
            srv.name.toLowerCase().includes(query) ||
            srv.description.toLowerCase().includes(query)
        );
        if (catMatches && matchingServices.length === 0) {
          return cat;
        }
        return { ...cat, services: matchingServices };
      })
      .filter((cat) => cat.services.length > 0);
  }, [selectedCategoryId, searchQuery]);

  return (
    <>
      <SEO
        title="Services Directory — Software, Web, SEO & Meta Ads"
        description="Explore AKITS complete services directory across Website & Software Development, Meta Ads & Google Ads, SEO, Social Media, Branding, Hosting, Consulting, and Content."
        path="/services"
        breadcrumbs={breadcrumbs}
      />

      {/* Header */}
      <section className="bg-subtle-grid border-b border-[#EAECF0] py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2563EB] bg-[#EFF6FF] px-3 py-1 rounded-full mb-3">
                Complete Service Directory ({totalServiceCount} Services)
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#101828]">
                Everything you need to build and grow online.
              </h1>
              <p className="mt-3 text-base sm:text-lg text-[#667085] leading-relaxed">
                Browse our complete catalog across eight specialized categories—from custom MERN
                web applications and e-commerce sites to Meta Ads management and technical SEO.
              </p>
            </div>

            <div className="shrink-0">
              <Button to="/services/meta-ads-management" variant="primary">
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                Meta Ads Management
              </Button>
            </div>
          </div>

          {/* Search & Category Navigation */}
          <div className="mt-8 space-y-4">
            <div className="relative max-w-md">
              <Search
                className="w-4 h-4 text-[#667085] absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search services (e.g., Meta Ads, E-commerce, SEO)..."
                aria-label="Search services"
                className="w-full bg-white border border-[#D0D5DD] rounded-xl pl-10 pr-10 py-2.5 text-sm text-[#101828] placeholder:text-[#98A2B3] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]"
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

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Service categories">
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategoryId === 'all'}
                onClick={() => setSelectedCategoryId('all')}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  selectedCategoryId === 'all'
                    ? 'bg-[#101828] text-white'
                    : 'bg-white border border-[#EAECF0] text-[#344054] hover:bg-[#F8FAFC]'
                }`}
              >
                All Categories ({serviceCategories.length})
              </button>
              {serviceCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategoryId === cat.id}
                  onClick={() => setSelectedCategoryId(cat.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    selectedCategoryId === cat.id
                      ? 'bg-[#2563EB] text-white'
                      : 'bg-white border border-[#EAECF0] text-[#344054] hover:bg-[#F8FAFC]'
                  }`}
                >
                  {cat.code}. {cat.shortTitle}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Interactive Quick Tree on Directory */}
      <section className="md:hidden py-8 px-4 bg-[#F8FAFC] border-b border-[#EAECF0]">
        <div className="mb-3">
          <h2 className="text-base font-bold text-[#101828]">
            Quick Interactive Service Tree
          </h2>
          <p className="text-xs text-[#667085]">
            Tap any category below to jump straight to core services.
          </p>
        </div>
        <ServiceTree />
      </section>

      {/* Directory Grid */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {filteredCategories.length === 0 ? (
            <div className="text-center py-14 border border-[#EAECF0] rounded-2xl bg-[#F8FAFC] px-4">
              <p className="text-base font-semibold text-[#101828]">
                No matching services found for &ldquo;{searchQuery}&rdquo;.
              </p>
              <p className="mt-1 text-sm text-[#667085]">
                Try clearing your search or selecting All Categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategoryId('all');
                }}
                className="mt-4 inline-flex items-center px-4 py-2 rounded-lg bg-[#2563EB] text-white text-sm font-medium cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            filteredCategories.map((category) => (
              <div key={category.id} id={category.slug}>
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-8 border-b border-[#EAECF0]">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center shrink-0">
                      <IconRenderer name={category.icon} className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                        Category {category.code} • {category.services.length} Services
                      </p>
                      <h2 className="text-2xl sm:text-3xl font-bold text-[#101828] mt-0.5">
                        {category.title}
                      </h2>
                      <p className="mt-1.5 text-sm sm:text-base text-[#667085] max-w-3xl">
                        {category.description}
                      </p>
                    </div>
                  </div>

                  <Link
                    to={`/services/${category.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] shrink-0"
                  >
                    Category Overview
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.services.map((srv) => (
                    <ServiceCard
                      key={srv.slug}
                      title={srv.name}
                      description={srv.description}
                      icon={category.icon}
                      benefits={srv.benefits}
                      badge={srv.isFeaturedCore ? 'Major Core Service' : null}
                      to={`/services/${srv.slug}`}
                    />
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      <CTASection />
    </>
  );
}
