import { useEffect } from 'react';
import {
  buildStructuredData,
  getCanonicalUrl,
  PAGE_SEO,
  SITE_NAME,
  SITE_ORIGIN,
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
    const seo = PAGE_SEO[path] ?? PAGE_SEO['/'];
    const canonical = getCanonicalUrl(seo.path);

    document.title = seo.title;

    setMetaTag('meta[name="description"]', 'name', 'description', seo.description);
    setCanonicalLink(canonical);

    setMetaTag('meta[property="og:type"]', 'property', 'og:type', seo.ogType);
    setMetaTag('meta[property="og:site_name"]', 'property', 'og:site_name', SITE_NAME);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', seo.title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', seo.description);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonical);
    setMetaTag(
      'meta[property="og:image"]',
      'property',
      'og:image',
      `${SITE_ORIGIN}/assets/aistudio/maanwin-768x768_ba6b2425.jpeg`
    );

    setMetaTag('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', seo.title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', seo.description);
    setMetaTag(
      'meta[name="twitter:image"]',
      'name',
      'twitter:image',
      `${SITE_ORIGIN}/assets/aistudio/maanwin-768x768_ba6b2425.jpeg`
    );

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
    script.textContent = JSON.stringify(buildStructuredData(seo));
  }, [path]);

  return null;
}
