import { useEffect } from 'react';
import { company } from '../data/company';

function upsertMetaTag(attrName, attrValue, content) {
  if (!content) return;
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonicalLink(href) {
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function usePageMeta({
  title,
  rawTitle = null,
  description,
  path = '/',
  type = 'website',
  image = null,
  schemas = [],
}) {
  useEffect(() => {
    const fullTitle = rawTitle
      ? rawTitle
      : title
        ? `${title} | ${company.brandName}`
        : `${company.brandName} — ${company.brandDescriptor}`;
    const metaDesc = description || company.introduction;
    const canonicalUrl = `${company.siteUrl}${path === '/' ? '/' : path}`;

    document.title = fullTitle;

    upsertMetaTag('name', 'description', metaDesc);
    upsertMetaTag('property', 'og:title', fullTitle);
    upsertMetaTag('property', 'og:description', metaDesc);
    upsertMetaTag('property', 'og:type', type);
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('property', 'og:site_name', company.brandName);
    if (image) {
      upsertMetaTag('property', 'og:image', image);
      upsertMetaTag('name', 'twitter:image', image);
    }
    upsertMetaTag('name', 'twitter:card', 'summary_large_image');
    upsertMetaTag('name', 'twitter:title', fullTitle);
    upsertMetaTag('name', 'twitter:description', metaDesc);

    upsertCanonicalLink(canonicalUrl);

    const scriptId = 'akits-json-ld';
    let scriptEl = document.getElementById(scriptId);
    if (schemas.length > 0) {
      if (!scriptEl) {
        scriptEl = document.createElement('script');
        scriptEl.id = scriptId;
        scriptEl.type = 'application/ld+json';
        document.head.appendChild(scriptEl);
      }
      scriptEl.textContent = JSON.stringify(
        schemas.length === 1 ? schemas[0] : schemas
      );
    } else if (scriptEl) {
      scriptEl.remove();
    }
  }, [title, rawTitle, description, path, type, image, schemas]);
}
