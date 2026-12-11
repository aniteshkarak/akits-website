import { usePageMeta } from '../../hooks/usePageMeta';
import {
  buildOrganizationSchema,
  buildLocalBusinessSchema,
  buildBreadcrumbSchema,
} from '../../utils/seo';

export default function SEO({
  title,
  rawTitle = null,
  description,
  path = '/',
  image = null,
  breadcrumbs = null,
  includeLocalBusiness = false,
  extraSchemas = [],
}) {
  const schemas = [buildOrganizationSchema()];

  if (includeLocalBusiness) {
    schemas.push(buildLocalBusinessSchema());
  }

  if (breadcrumbs && breadcrumbs.length > 0) {
    schemas.push(buildBreadcrumbSchema(breadcrumbs));
  }

  if (extraSchemas && extraSchemas.length > 0) {
    schemas.push(...extraSchemas);
  }

  usePageMeta({
    title,
    rawTitle,
    description,
    path,
    image,
    schemas,
  });

  return null;
}
