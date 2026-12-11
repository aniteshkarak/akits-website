import { company } from '../data/company';

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: company.brandName,
    legalName: company.fullName,
    url: company.siteUrl,
    description: company.introduction,
    founder: {
      '@type': 'Person',
      name: company.founder,
      jobTitle: company.designation,
    },
    email: company.email,
    telephone: company.phoneInternational,
    address: {
      '@type': 'PostalAddress',
      addressLocality: company.location.city,
      addressRegion: company.location.state,
      addressCountry: 'IN',
    },
  };
}

export function buildLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: company.brandName,
    legalName: company.fullName,
    url: company.siteUrl,
    description: company.introduction,
    founder: {
      '@type': 'Person',
      name: company.founder,
      jobTitle: company.designation,
    },
    email: company.email,
    telephone: company.phoneInternational,
    areaServed: [
      {
        '@type': 'City',
        name: company.location.city,
      },
      {
        '@type': 'State',
        name: company.location.state,
      },
      {
        '@type': 'Country',
        name: company.location.country,
      },
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: company.location.city,
      addressRegion: company.location.state,
      addressCountry: 'IN',
    },
  };
}

export function buildBreadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.label,
      item: item.to ? `${company.siteUrl}${item.to}` : undefined,
    })),
  };
}

export function buildProjectSchema(project) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: project.shortDescription,
    url: `${company.siteUrl}/portfolio/${project.slug}`,
    genre: project.category,
    creator: {
      '@type': 'Organization',
      name: company.brandName,
      legalName: company.fullName,
    },
  };
}
