import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';

const SITE_ORIGIN = 'https://maanwin.cv';
const SITE_NAME = 'Maanwin';
const LAST_MODIFIED = '2026-12-26';

interface RouteSeoMeta {
  route: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  sections: Array<{ heading: string; text: string }>;
  ogType: 'website' | 'article';
  schemaType: 'WebPage' | 'AboutPage' | 'ContactPage' | 'FAQPage' | 'TechArticle';
  breadcrumbs: Array<{ name: string; path: string }>;
}

const HOME_SSG_META: RouteSeoMeta = {
  route: '/',
  title: 'Maanwin – Maanwin Game Hub, WinGo, Login, App & Details',
  description:
    'Maanwin and Maanwin Game complete visual overview: WinGo color chart, Maanwin App, Register, Login, Deposit, Withdraw, Refer & Earn, and Gift Code.',
  h1: 'Maanwin – Maanwin Game',
  intro:
    'Maanwin brings together popular Maanwin Game categories including WinGo, K3, 5D, Aviator, Plinko, Slots, Poker, Fishing, and Sports, alongside Register, Maanwin Login, Maanwin App download, Deposit, Withdraw, Gift Codes, and Refer & Earn.',
  sections: [
    {
      heading: 'Maanwin Games Hub & Categories',
      text: 'Explore WinGo 30sec, 1Min, 3Min, 5Min, K3, 5D, Aviator, Chicken Road 2, Slots, Plinko, Limbo, Poker, Fishing, and Sports categories.',
    },
    {
      heading: 'Download & Install Maanwin App',
      text: '4-step Android APK installation overview with permission review tips and mobile browser alternatives.',
    },
    {
      heading: 'Maanwin Register, Login, Deposit & Withdraw',
      text: 'Reference screenshots and step-by-step guidance for Maanwin Register, Maanwin Login, Deposit via UPI-QR/Paytm/USDT/ARPay, Add Bank Account, and Withdrawal.',
    },
    {
      heading: 'How to Play WinGo Game & Colour Chart',
      text: 'WinGo color chart: Green (1, 3, 7, 9), Red (2, 4, 6, 8), and Violet (0, 5), plus countdown and responsible play notes.',
    },
    {
      heading: 'Refer & Earn, Agent Daily Salary & Gift Code',
      text: 'Overview of referral link dashboards, agent daily salary graphics, and reward redemption gift codes.',
    },
  ],
  ogType: 'website',
  schemaType: 'WebPage',
  breadcrumbs: [{ name: 'Home', path: '/' }],
};

const ROUTE_SEO_META: RouteSeoMeta[] = [
  {
    route: '/guide',
    title: 'Maanwin Platform Steps – Registration, Login & APK Info',
    description:
      'Step-by-step overview of Maanwin registration, login flow, Android APK installation checks, wallet deposit & withdrawal steps, and safety tips.',
    h1: 'Maanwin Steps: App, Register, Login, Deposit & Withdraw',
    intro:
      'Visual step-by-step overview of Maanwin APK installation, Register, Login, Deposit, Withdraw, and pre-use safety checks.',
    sections: [
      {
        heading: 'Register & Login Steps',
        text: 'Check domain spelling, use a unique 8–15 character password, and keep OTP codes private.',
      },
      {
        heading: 'Deposit & Withdraw Overview',
        text: 'Overview of Deposit presets, QR/UTR reference instructions, Add Bank Account, and withdrawal limits.',
      },
    ],
    ogType: 'article',
    schemaType: 'TechArticle',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Platform Steps', path: '/guide' },
    ],
  },
  {
    route: '/features',
    title: 'Maanwin Game Categories & Features – WinGo, Slots & More',
    description:
      'Browse Maanwin game categories including WinGo color prediction, K3, 5D, Aviator, Slots, Plinko, Limbo, Poker, and browser vs APK comparison.',
    h1: 'Maanwin Game Categories & Visuals',
    intro:
      'Overview of Maanwin game categories including WinGo, K3, 5D, Aviator, Chicken Road 2, Slots, Plinko, Limbo, and Poker.',
    sections: [
      {
        heading: 'WinGo Colour & Number Reference Chart',
        text: 'Green: 1, 3, 7, 9 · Red: 2, 4, 6, 8 · Violet: 0, 5.',
      },
      {
        heading: 'Web Browser vs Android APK',
        text: 'Compare installation requirements, security sandboxing, updates, device support, and URL bar visibility.',
      },
    ],
    ogType: 'article',
    schemaType: 'TechArticle',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Features', path: '/features' },
    ],
  },
  {
    route: '/faq',
    title: 'Maanwin FAQ – Login, APK, Wingo Chart & Safety Answers',
    description:
      'Quick answers to common Maanwin questions about WinGo color charts, Maanwin login, APK checks, Maan Win 22 and 38 variants, and responsible play.',
    h1: 'Frequently Asked Questions',
    intro:
      'Clear answers covering Maanwin Game, WinGo color charts, Maanwin login steps, APK checks, and related search variations.',
    sections: [
      {
        heading: 'What is Maanwin Game?',
        text: 'Maanwin refers to mobile-first quick-play gaming formats including WinGo, K3, 5D, Aviator, Plinko, Limbo, Slots, Poker, and Fishing.',
      },
      {
        heading: 'How does the WinGo color chart work?',
        text: 'Green maps to 1, 3, 7, 9; Red maps to 2, 4, 6, 8; Violet maps to 0 and 5.',
      },
    ],
    ogType: 'website',
    schemaType: 'FAQPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'FAQ', path: '/faq' },
    ],
  },
  {
    route: '/about',
    title: 'About Maanwin – Editorial Standards & Overview',
    description:
      'Learn about how we organize Maanwin game details, safety checklists, and platform information with clear editorial accuracy.',
    h1: 'About Us',
    intro:
      'How this site organizes Maanwin game categories, WinGo color charts, APK considerations, login hygiene, and responsible gaming practices.',
    sections: [
      {
        heading: 'Editorial Standards',
        text: 'Organized screenshots, clear navigation, transparent reference notice, and responsible play reminders.',
      },
    ],
    ogType: 'website',
    schemaType: 'AboutPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About Us', path: '/about' },
    ],
  },
  {
    route: '/contact',
    title: 'Contact Us – Maanwin Info & Content Corrections',
    description:
      'Send feedback, report outdated Maanwin information, or request topic updates through our contact page.',
    h1: 'Contact Us',
    intro:
      'Share corrections, suggest new topics, or ask general questions about the information published on this site.',
    sections: [
      {
        heading: 'Important Notice',
        text: 'We do not handle external logins, password resets, deposits, or withdrawals.',
      },
    ],
    ogType: 'website',
    schemaType: 'ContactPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact Us', path: '/contact' },
    ],
  },
  {
    route: '/privacy-policy',
    title: 'Privacy Policy – Maanwin Data Practices',
    description:
      'Read how this site handles minimal technical logs, browser-side form validation, cookies, and external links.',
    h1: 'Privacy Policy',
    intro: 'Overview of minimal technical logging, browser-side validation, and local storage usage.',
    sections: [
      {
        heading: 'Data Minimization',
        text: 'This website does not collect passwords, OTP codes, ID documents, or payment details.',
      },
    ],
    ogType: 'website',
    schemaType: 'WebPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Privacy Policy', path: '/privacy-policy' },
    ],
  },
  {
    route: '/disclaimer',
    title: 'Disclaimer – Maanwin Notice & Affiliation Terms',
    description:
      'Read important notices regarding third-party trademarks, non-affiliation with maanwin.game, financial risk, and responsible gaming awareness.',
    h1: 'Disclaimer',
    intro: 'Non-affiliation notice, financial risk awareness, and responsible gaming guidelines.',
    sections: [
      {
        heading: 'Non-Affiliation Notice',
        text: 'maanwin.cv is an informational resource with no official affiliation to maanwin.game or any external operator.',
      },
    ],
    ogType: 'website',
    schemaType: 'WebPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Disclaimer', path: '/disclaimer' },
    ],
  },
];

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildStaticBodyFallback(meta: RouteSeoMeta): string {
  const sectionsHtml = meta.sections
    .map(
      (sec) =>
        `<section style="margin-top:20px"><h2 style="font-size:20px;font-weight:700;color:#FF7A00;margin-bottom:6px">${escapeHtml(sec.heading)}</h2><p style="color:#374151;line-height:1.6">${escapeHtml(sec.text)}</p></section>`
    )
    .join('');

  return `<header style="background:#0B1220;border-bottom:2px solid #FF7A00;padding:16px 24px;color:#fff"><a href="/" style="color:#fff;font-weight:800;font-size:20px;text-decoration:none">Maan.win</a> <nav style="display:inline-flex;gap:18px;margin-left:24px"><a href="/" style="color:#FF9F1C;text-decoration:none">Maanwin Game</a><a href="/features" style="color:#fff;text-decoration:none">Games</a><a href="/guide" style="color:#fff;text-decoration:none">Steps</a><a href="/faq" style="color:#fff;text-decoration:none">FAQ</a><a href="/about" style="color:#fff;text-decoration:none">About Us</a><a href="/contact" style="color:#fff;text-decoration:none">Contact Us</a><a href="/privacy-policy" style="color:#fff;text-decoration:none">Privacy Policy</a></nav></header><main style="max-width:1060px;margin:0 auto;padding:32px 20px;font-family:system-ui,sans-serif"><h1 style="font-size:32px;font-weight:700;color:#111827;margin-bottom:12px">${escapeHtml(meta.h1)}</h1><p style="font-size:16px;color:#374151;line-height:1.6">${escapeHtml(meta.intro)}</p>${sectionsHtml}</main>`;
}

function buildRouteHtml(baseHtml: string, meta: RouteSeoMeta): string {
  const canonical = meta.route === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${meta.route}`;
  const safeTitle = escapeHtml(meta.title);
  const safeDesc = escapeHtml(meta.description);

  const schemaGraph: Array<Record<string, unknown>> = [
    {
      '@type': 'WebSite',
      '@id': `${SITE_ORIGIN}/#website`,
      url: `${SITE_ORIGIN}/`,
      name: SITE_NAME,
      inLanguage: 'en',
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonical}#breadcrumb`,
      itemListElement: meta.breadcrumbs.map((crumb, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: crumb.name,
        item: crumb.path === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${crumb.path}`,
      })),
    },
    meta.schemaType === 'TechArticle'
      ? {
          '@type': 'TechArticle',
          '@id': `${canonical}#article`,
          headline: meta.title,
          description: meta.description,
          url: canonical,
          datePublished: LAST_MODIFIED,
          dateModified: LAST_MODIFIED,
          author: { '@type': 'Organization', name: SITE_NAME },
        }
      : {
          '@type': meta.schemaType,
          '@id': `${canonical}#page`,
          name: meta.title,
          description: meta.description,
          url: canonical,
        },
  ];

  const jsonLd = JSON.stringify({ '@context': 'https://schema.org', '@graph': schemaGraph });
  const ssgRoot = `<div id="root">${buildStaticBodyFallback(meta)}</div>`;

  return baseHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
      `<link rel="canonical" href="${canonical}" />`
    )
    .replace(
      /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:type" content="${meta.ogType}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:url" content="${canonical}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:description" content="${safeDesc}" />`
    )
    .replace(
      /<script type="application\/ld\+json" id="static-schema">[\s\S]*?<\/script>/,
      `<script type="application/ld+json" id="static-schema">${jsonLd}</script>`
    )
    .replace(/<div id="root"><\/div>/, ssgRoot);
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) return;
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
          }
        },
      },
      // True SSG pre-rendering: writes semantic HTML inside #root + unique SEO tags
      // and JSON-LD schema for Home (dist/index.html) and all 7 inner routes.
      {
        name: 'generate-ssg-route-html',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) return;
          const distDir = path.resolve(__dirname, 'dist');
          const indexPath = path.join(distDir, 'index.html');
          if (!fs.existsSync(indexPath)) return;
          const baseHtml = fs.readFileSync(indexPath, 'utf-8');

          // Pre-render homepage dist/index.html
          fs.writeFileSync(indexPath, buildRouteHtml(baseHtml, HOME_SSG_META));

          // Pre-render all 7 inner routes
          for (const meta of ROUTE_SEO_META) {
            const targetDir = path.join(distDir, meta.route.replace(/^\//, ''));
            fs.mkdirSync(targetDir, { recursive: true });
            fs.writeFileSync(path.join(targetDir, 'index.html'), buildRouteHtml(baseHtml, meta));
          }
        },
      },
    ],
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
