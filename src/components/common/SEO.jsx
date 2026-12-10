import { usePageMeta } from '../../hooks/usePageMeta';
import {
  buildOrganizationSchema,
  buildLocalBusinessSchema,
  buildBreadcrumbSchema,
} from '../../utils/seo';

export default function SEO({
  title,
  description,
  path = '/',
  breadcrumbs = null,
  includeLocalBusiness = false,
}) {
  const schemas = [buildOrganizationSchema()];

  if (includeLocalBusiness) {
    schemas.push(buildLocalBusinessSchema());
  }

  if (breadcrumbs && breadcrumbs.length > 0) {
    schemas.push(buildBreadcrumbSchema(breadcrumbs));
  }

  usePageMeta({
    title,
    description,
    path,
    schemas,
  });

  return null;
}
