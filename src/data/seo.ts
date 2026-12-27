export const SITE_ORIGIN = 'https://maanwin.cv';
export const SITE_NAME = 'Maanwin';
export const LAST_MODIFIED = '2026-12-26';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface PageSeo {
  path: string;
  title: string;
  description: string;
  ogType: 'website' | 'article';
  breadcrumbs: BreadcrumbItem[];
  changefreq: 'weekly' | 'monthly' | 'yearly';
  priority: string;
  schemaType?: 'WebPage' | 'AboutPage' | 'ContactPage' | 'FAQPage' | 'TechArticle';
  faqItems?: Array<{ question: string; answer: string }>;
}

export const FAQ_SCHEMA_ITEMS = [
  {
    question: 'What is Maanwin Game?',
    answer:
      'Maanwin (also searched as Maan Win) refers to a mobile-first online gaming platform category featuring quick-play formats such as WinGo color prediction, K3, 5D, Aviator crash rounds, Plinko, Limbo, Slots, Poker, and Fishing mini-games.',
  },
  {
    question: 'What game categories are included in Maan Win?',
    answer:
      'Commonly listed categories include WinGo (30Sec, 1Min, 3Min, 5Min), K3 and 5D draw formats, Aviator, Slots & Casino games, Plinko & Limbo, Poker & Card Games, Fishing, and Sports-themed hubs.',
  },
  {
    question: 'How does the Wingo color and number chart work?',
    answer:
      'Standard Wingo charts map single digits 0–9 to three colors: Green corresponds to 1, 3, 7, and 9; Red corresponds to 2, 4, 6, and 8; and Violet corresponds to 0 and 5.',
  },
  {
    question: 'Why do search results show Maan Win 22, Maan Win 38, or Maan Win 55?',
    answer:
      'Numbered variations like Maan Win 22 login, Maan Win 38 download, or Maan Win 55 often appear from mirror pages, referral links, or search autocomplete terms. Always inspect the domain name and HTTPS certificate before entering personal details on external sites.',
  },
  {
    question: 'What should I check before installing a Maanwin APK on Android?',
    answer:
      'External APK files bypass app store screening. Verify the source domain, review requested permissions (avoid apps asking for SMS, contacts, or accessibility access), scan the file first, and turn off "Install from Unknown Sources" afterward.',
  },
  {
    question: 'Does this website handle Maanwin login, deposits, or withdrawals?',
    answer:
      'No. This website is strictly informational and does not host account login, registration, APK files, wallet balances, deposits, or withdrawal processing. Never enter passwords or OTP codes on unfamiliar pages.',
  },
  {
    question: 'Are bonuses or winnings guaranteed on prediction games?',
    answer:
      'No. Quick-result games like WinGo, K3, and Aviator depend on chance and carry financial risk. Always read full terms and wagering conditions on any external platform and play responsibly.',
  },
  {
    question: 'What if I forget a password on a gaming platform?',
    answer:
      'Use only the Forgot Password recovery flow on the original verified website where you registered. Avoid creating duplicate accounts or paying third-party chat accounts for account recovery.',
  },
];

export const PAGE_SEO: Record<string, PageSeo> = {
  '/': {
    path: '/',
    title: 'Maanwin – Maanwin Game Hub, WinGo, Login, App & Details',
    description:
      'Maanwin and Maanwin Game complete visual overview: WinGo color chart, Maanwin App, Register, Login, Deposit, Withdraw, Refer & Earn, and Gift Code.',
    ogType: 'website',
    breadcrumbs: [{ name: 'Home', path: '/' }],
    changefreq: 'weekly',
    priority: '1.0',
    schemaType: 'WebPage',
  },
  '/guide': {
    path: '/guide',
    title: 'Maanwin Platform Steps – Registration, Login & APK Info',
    description:
      'Step-by-step overview of Maanwin registration, login flow, Android APK installation checks, wallet deposit & withdrawal steps, and safety tips.',
    ogType: 'article',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Platform Steps', path: '/guide' },
    ],
    changefreq: 'weekly',
    priority: '0.9',
    schemaType: 'TechArticle',
  },
  '/features': {
    path: '/features',
    title: 'Maanwin Game Categories & Features – WinGo, Slots & More',
    description:
      'Browse Maanwin game categories including WinGo color prediction, K3, 5D, Aviator, Slots, Plinko, Limbo, Poker, and browser vs APK comparison.',
    ogType: 'article',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Features', path: '/features' },
    ],
    changefreq: 'monthly',
    priority: '0.85',
    schemaType: 'TechArticle',
  },
  '/faq': {
    path: '/faq',
    title: 'Maanwin FAQ – Login, APK, Wingo Chart & Safety Answers',
    description:
      'Quick answers to common Maanwin questions about WinGo color charts, Maanwin login, APK checks, Maan Win 22 and 38 variants, and responsible play.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'FAQ', path: '/faq' },
    ],
    changefreq: 'monthly',
    priority: '0.85',
    schemaType: 'FAQPage',
    faqItems: FAQ_SCHEMA_ITEMS,
  },
  '/about': {
    path: '/about',
    title: 'About Maan Win Info – Editorial Standards & Overview',
    description:
      'Learn about how we organize Maan Win game details, safety checklists, and platform information with clear editorial accuracy.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About Us', path: '/about' },
    ],
    changefreq: 'monthly',
    priority: '0.7',
    schemaType: 'AboutPage',
  },
  '/contact': {
    path: '/contact',
    title: 'Contact Us – Maan Win Info & Content Corrections',
    description:
      'Send feedback, report outdated Maan Win information, or request topic updates through our contact page.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact Us', path: '/contact' },
    ],
    changefreq: 'monthly',
    priority: '0.65',
    schemaType: 'ContactPage',
  },
  '/privacy-policy': {
    path: '/privacy-policy',
    title: 'Privacy Policy – Maan Win Info Data Practices',
    description:
      'Read how this site handles minimal technical logs, browser-side form validation, cookies, and external links.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Privacy Policy', path: '/privacy-policy' },
    ],
    changefreq: 'yearly',
    priority: '0.4',
    schemaType: 'WebPage',
  },
  '/disclaimer': {
    path: '/disclaimer',
    title: 'Disclaimer – Maan Win Info Notice & Affiliation Terms',
    description:
      'Read important notices regarding third-party trademarks, non-affiliation with maanwin.game, financial risk, and responsible gaming awareness.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Disclaimer', path: '/disclaimer' },
    ],
    changefreq: 'yearly',
    priority: '0.45',
    schemaType: 'WebPage',
  },
};

export function getCanonicalUrl(path: string): string {
  if (path === '/' || path === '') {
    return `${SITE_ORIGIN}/`;
  }
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_ORIGIN}${normalized}`;
}

export function buildStructuredData(seo: PageSeo): Record<string, unknown> {
  const canonical = getCanonicalUrl(seo.path);

  const graph: Array<Record<string, unknown>> = [
    {
      '@type': 'WebSite',
      '@id': `${SITE_ORIGIN}/#website`,
      url: `${SITE_ORIGIN}/`,
      name: SITE_NAME,
      description:
        'Overview of Maan Win game categories, app specs, Wingo color chart, login workflow, and responsible gaming tips.',
      inLanguage: 'en',
    },
    {
      '@type': 'Organization',
      '@id': `${SITE_ORIGIN}/#organization`,
      name: 'Maan Win Info',
      url: `${SITE_ORIGIN}/`,
      logo: `${SITE_ORIGIN}/favicon.svg`,
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonical}#breadcrumb`,
      itemListElement: seo.breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: getCanonicalUrl(crumb.path),
      })),
    },
  ];

  if (seo.schemaType === 'TechArticle') {
    graph.push({
      '@type': 'TechArticle',
      '@id': `${canonical}#article`,
      headline: seo.title,
      description: seo.description,
      url: canonical,
      datePublished: LAST_MODIFIED,
      dateModified: LAST_MODIFIED,
      author: { '@type': 'Organization', name: 'Maan Win Info' },
      publisher: { '@id': `${SITE_ORIGIN}/#organization` },
      mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
    });
  } else if (seo.schemaType === 'FAQPage' && seo.faqItems?.length) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${canonical}#faq`,
      mainEntity: seo.faqItems.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    });
  } else if (seo.schemaType === 'AboutPage') {
    graph.push({
      '@type': 'AboutPage',
      '@id': `${canonical}#about`,
      name: seo.title,
      description: seo.description,
      url: canonical,
    });
  } else if (seo.schemaType === 'ContactPage') {
    graph.push({
      '@type': 'ContactPage',
      '@id': `${canonical}#contact`,
      name: seo.title,
      description: seo.description,
      url: canonical,
    });
  } else {
    graph.push({
      '@type': 'WebPage',
      '@id': `${canonical}#webpage`,
      name: seo.title,
      description: seo.description,
      url: canonical,
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
