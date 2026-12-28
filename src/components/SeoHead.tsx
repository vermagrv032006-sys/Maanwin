import { useEffect } from 'react';
import {
  buildStructuredData,
  getCanonicalUrl,
  NOT_FOUND_SEO,
  PAGE_SEO,
  SITE_LOGO_URL,
  SITE_NAME,
} from '../data/seo';

interface SeoHeadProps {
  path: string;
}

function setMetaTag(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let tag = document.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function setCanonicalLink(href: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function SeoHead({ path }: SeoHeadProps) {
  useEffect(() => {
    const normalizedPath =
      path.length > 1 && path.endsWith('/') ? path.replace(/\/+$/, '') : path;
    const seo = PAGE_SEO[normalizedPath] ?? NOT_FOUND_SEO;
    const isNotFound = !PAGE_SEO[normalizedPath];
    const canonical = getCanonicalUrl(seo.path);

    document.title = seo.title;

    setMetaTag('meta[name="description"]', 'name', 'description', seo.description);
    setMetaTag(
      'meta[name="robots"]',
      'name',
      'robots',
      seo.robots ?? 'index, follow, max-image-preview:large, max-snippet:-1'
    );

    if (isNotFound) {
      document.querySelector('link[rel="canonical"]')?.remove();
    } else {
      setCanonicalLink(canonical);
    }

    setMetaTag('meta[property="og:type"]', 'property', 'og:type', seo.ogType);
    setMetaTag('meta[property="og:locale"]', 'property', 'og:locale', 'en_IN');
    setMetaTag('meta[property="og:site_name"]', 'property', 'og:site_name', SITE_NAME);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', seo.title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', seo.description);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonical);
    setMetaTag('meta[property="og:image"]', 'property', 'og:image', SITE_LOGO_URL);
    setMetaTag('meta[property="og:image:alt"]', 'property', 'og:image:alt', 'Maanwin logo icon');

    setMetaTag('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', seo.title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', seo.description);
    setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', SITE_LOGO_URL);
    setMetaTag('meta[name="twitter:image:alt"]', 'name', 'twitter:image:alt', 'Maanwin logo icon');

    const schemaId = 'dynamic-route-schema';
    const existingStatic = document.getElementById('static-schema');
    if (existingStatic) {
      existingStatic.remove();
    }

    let script = document.getElementById(schemaId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = schemaId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = isNotFound ? '' : JSON.stringify(buildStructuredData(seo));
  }, [path]);

  return null;
}
