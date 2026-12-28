export const SITE_ORIGIN = 'https://maanwin.cv';
export const SITE_NAME = 'MAANWIN';
export const SITE_LOGO_URL = `${SITE_ORIGIN}/assets/aistudio/maanwin-768x768_ba6b2425.jpeg`;
export const LAST_MODIFIED = '2026-12-27';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface PageSeo {
  path: string;
  title: string;
  description: string;
  ogType: 'website' | 'article';
  robots?: string;
  breadcrumbs: BreadcrumbItem[];
  changefreq: 'weekly' | 'monthly' | 'yearly';
  priority: string;
  schemaType?: 'WebPage' | 'AboutPage' | 'ContactPage' | 'FAQPage' | 'TechArticle';
  faqItems?: Array<{ question: string; answer: string }>;
}

export const FAQ_SCHEMA_ITEMS = [
  {
    question: 'What is MAANWIN and Maanwin Game?',
    answer:
      'MAANWIN (also searched as Maan Win or Maanwin Game) refers to mobile-first online gaming categories featuring quick-play formats such as WinGo color prediction, K3, 5D, Aviator crash rounds, Plinko, Limbo, Slots, Poker, Fishing, and Sports.',
  },
  {
    question: 'What game categories are included in MAANWIN?',
    answer:
      'Commonly listed MAANWIN game categories include WinGo (30Sec, 1Min, 3Min, 5Min), K3 and 5D draw formats, Aviator, Chicken Road 2, Slots & Casino, Plinko & Limbo, Poker & Card Games, Fishing, and Sports-themed lobbies.',
  },
  {
    question: 'How does the WinGo color and number chart work?',
    answer:
      'Standard WinGo charts map digits 0 through 9 to three colors: Green corresponds to 1, 3, 7, and 9; Red corresponds to 2, 4, 6, and 8; and Violet corresponds to 0 and 5.',
  },
  {
    question: 'How do MAANWIN login and registration workflows work?',
    answer:
      'On external gaming portals, registration typically asks for a mobile number, a unique password (8–15 characters), and confirmation, while MAANWIN login uses those saved credentials. Always check the domain name first and never share OTP codes.',
  },
  {
    question: 'What should I verify when clicking a MAANWIN link?',
    answer:
      'Numbered variations such as Maan Win 22, Maan Win 38, or Maan Win 55 often appear across mirror sites and search autocomplete. Inspect every character of the URL, confirm HTTPS, and avoid entering passwords on unfamiliar domains.',
  },
  {
    question: 'What should I check before installing a MAANWIN APK on Android?',
    answer:
      'External APK files bypass standard app store checks. Review requested permissions carefully (decline SMS inbox, contacts, or accessibility access), scan the file with a security tool, and turn off "Install from Unknown Sources" afterward.',
  },
  {
    question: 'How do MAANWIN deposit and withdrawal menus typically work?',
    answer:
      'Deposit screens generally display preset amounts alongside options such as UPI-QR, Paytm, USDT, or ARPay, while MAANWIN withdrawal screens require binding a bank account or payout address first. Always read minimum limits and turnover terms.',
  },
  {
    question: 'Does maanwin.cv host login, deposit, withdrawal, or APK downloads?',
    answer:
      'No. maanwin.cv is strictly an informational reference site. We do not collect login credentials, OTP codes, bank account numbers, or payments, and we do not host APK installers.',
  },
  {
    question: 'Are bonuses or winnings guaranteed on prediction games?',
    answer:
      'No. Quick-result formats such as WinGo, K3, and Aviator depend on chance and involve financial risk. Always read full terms and practice responsible spending limits.',
  },
  {
    question: 'What should I do if a password is forgotten on an external site?',
    answer:
      'Use only the official Forgot Password option on the verified portal where you originally registered. Avoid duplicate accounts and never pay third-party chat accounts for manual recovery.',
  },
];

export const GAME_CATEGORY_SCHEMA_ITEMS = [
  { name: 'WinGo & Colour Prediction (30Sec, 1Min, 3Min, 5Min)', url: `${SITE_ORIGIN}/features` },
  { name: 'Slots & Casino Games', url: `${SITE_ORIGIN}/features` },
  { name: 'Plinko & Limbo', url: `${SITE_ORIGIN}/features` },
  { name: 'Poker & Card Games', url: `${SITE_ORIGIN}/features` },
  { name: 'Aviator & Crash Games', url: `${SITE_ORIGIN}/features` },
  { name: 'K3 & 5D Lottery Draws', url: `${SITE_ORIGIN}/features` },
];

export const PAGE_SEO: Record<string, PageSeo> = {
  '/': {
    path: '/',
    title: 'MAANWIN – Maanwin Game, WinGo, Login & App Overview',
    description:
      'Explore MAANWIN and Maanwin Game details: WinGo color chart, platform features, login and register steps, deposit and withdrawal info, and APK overview.',
    ogType: 'website',
    breadcrumbs: [{ name: 'MAANWIN', path: '/' }],
    changefreq: 'weekly',
    priority: '1.0',
    schemaType: 'WebPage',
    faqItems: FAQ_SCHEMA_ITEMS,
  },
  '/about-us': {
    path: '/about-us',
    title: 'About Us – MAANWIN Site Purpose & Editorial Standards',
    description:
      'Learn about MAANWIN on maanwin.cv, our editorial approach, how screenshots and safety notes are organized, and our non-affiliation transparency notice.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'MAANWIN', path: '/' },
      { name: 'About Us', path: '/about-us' },
    ],
    changefreq: 'monthly',
    priority: '0.75',
    schemaType: 'AboutPage',
  },
  '/contact-us': {
    path: '/contact-us',
    title: 'Contact Us – MAANWIN Feedback & Content Corrections',
    description:
      'Contact the MAANWIN website team on maanwin.cv to report outdated details, suggest content updates, or send general feedback about published pages.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'MAANWIN', path: '/' },
      { name: 'Contact Us', path: '/contact-us' },
    ],
    changefreq: 'monthly',
    priority: '0.7',
    schemaType: 'ContactPage',
  },
  '/disclaimer': {
    path: '/disclaimer',
    title: 'Disclaimer – MAANWIN Non-Affiliation & Risk Notice',
    description:
      'Read the MAANWIN disclaimer clarifying non-affiliation with maanwin.game, no login or payment services on maanwin.cv, financial risk, and 18+ notices.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'MAANWIN', path: '/' },
      { name: 'Disclaimer', path: '/disclaimer' },
    ],
    changefreq: 'yearly',
    priority: '0.5',
    schemaType: 'WebPage',
  },
  '/terms-and-conditions': {
    path: '/terms-and-conditions',
    title: 'Terms & Conditions – MAANWIN Website Usage Policy',
    description:
      'Review the MAANWIN Terms & Conditions covering informational use, acceptable behavior, third-party references, age eligibility (18+), and liability limits.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'MAANWIN', path: '/' },
      { name: 'Terms & Conditions', path: '/terms-and-conditions' },
    ],
    changefreq: 'yearly',
    priority: '0.5',
    schemaType: 'WebPage',
  },
  '/privacy-policy': {
    path: '/privacy-policy',
    title: 'Privacy Policy – MAANWIN Data & Cookie Practices',
    description:
      'Read the MAANWIN privacy policy on maanwin.cv explaining minimal technical logs, browser-side form validation, localStorage rating data, and privacy.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'MAANWIN', path: '/' },
      { name: 'Privacy Policy', path: '/privacy-policy' },
    ],
    changefreq: 'yearly',
    priority: '0.5',
    schemaType: 'WebPage',
  },
  '/responsible-gaming': {
    path: '/responsible-gaming',
    title: 'Responsible Gaming – MAANWIN Safe Play & 18+ Awareness',
    description:
      'Learn about MAANWIN responsible gaming principles: spending limits, time control, warning signs to watch for, and 18+ legal awareness before playing.',
    ogType: 'article',
    breadcrumbs: [
      { name: 'MAANWIN', path: '/' },
      { name: 'Responsible Gaming', path: '/responsible-gaming' },
    ],
    changefreq: 'monthly',
    priority: '0.75',
    schemaType: 'WebPage',
  },
  '/faq': {
    path: '/faq',
    title: 'MAANWIN FAQ – WinGo, Login, Register, APK & Safety',
    description:
      'Find clear answers to common MAANWIN questions covering WinGo color charts, login, registration, APK safety checks, deposit, withdrawal, and links.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'MAANWIN', path: '/' },
      { name: 'FAQ', path: '/faq' },
    ],
    changefreq: 'monthly',
    priority: '0.85',
    schemaType: 'FAQPage',
    faqItems: FAQ_SCHEMA_ITEMS,
  },
  '/sitemap': {
    path: '/sitemap',
    title: 'MAANWIN Sitemap – All Pages & Section Links',
    description:
      'Explore the complete MAANWIN HTML sitemap on maanwin.cv with organized links to core pages, app overview, FAQs, policies, and homepage sections.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'MAANWIN', path: '/' },
      { name: 'Sitemap', path: '/sitemap' },
    ],
    changefreq: 'monthly',
    priority: '0.6',
    schemaType: 'WebPage',
  },
  '/maanwin-app': {
    path: '/maanwin-app',
    title: 'MAANWIN App – Mobile Browser & Android APK Overview',
    description:
      'Review the MAANWIN App reference flow, Android APK permission safety checks, and mobile browser vs APK comparison on maanwin.cv. No APK files hosted.',
    ogType: 'article',
    breadcrumbs: [
      { name: 'MAANWIN', path: '/' },
      { name: 'MAANWIN App', path: '/maanwin-app' },
    ],
    changefreq: 'monthly',
    priority: '0.9',
    schemaType: 'TechArticle',
  },
  '/guide': {
    path: '/guide',
    title: 'MAANWIN Login, Register, Link & Wallet Steps',
    description:
      'Step-by-step MAANWIN overview covering login, register, link verification, APK safety checks, deposit and withdrawal menus, and checklists.',
    ogType: 'article',
    breadcrumbs: [
      { name: 'MAANWIN', path: '/' },
      { name: 'Login & Wallet Steps', path: '/guide' },
    ],
    changefreq: 'weekly',
    priority: '0.85',
    schemaType: 'TechArticle',
  },
  '/features': {
    path: '/features',
    title: 'MAANWIN Game Categories – WinGo, K3, Aviator & Slots',
    description:
      'Explore MAANWIN game categories including WinGo, K3, 5D, Aviator, Slots, Plinko, Limbo, and Poker, plus the WinGo color chart and APK comparison.',
    ogType: 'article',
    breadcrumbs: [
      { name: 'MAANWIN', path: '/' },
      { name: 'Game Categories', path: '/features' },
    ],
    changefreq: 'monthly',
    priority: '0.85',
    schemaType: 'TechArticle',
  },
};

export const NOT_FOUND_SEO: PageSeo = {
  path: '/404',
  title: 'Page Not Found – MAANWIN',
  description: 'The requested page could not be found on maanwin.cv. Return to the MAANWIN homepage or browse the sitemap.',
  ogType: 'website',
  robots: 'noindex, follow',
  breadcrumbs: [{ name: 'MAANWIN', path: '/' }],
  changefreq: 'yearly',
  priority: '0.0',
  schemaType: 'WebPage',
};

export function getCanonicalUrl(path: string): string {
  if (path === '/' || path === '') {
    return `${SITE_ORIGIN}/`;
  }
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_ORIGIN}${normalized.replace(/\/+$/, '')}`;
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
        'Informational website covering MAANWIN and Maanwin Game categories, WinGo color chart, APK checks, login workflow, and responsible gaming.',
      inLanguage: 'en',
    },
    {
      '@type': 'Organization',
      '@id': `${SITE_ORIGIN}/#organization`,
      name: SITE_NAME,
      url: `${SITE_ORIGIN}/`,
      logo: {
        '@type': 'ImageObject',
        url: SITE_LOGO_URL,
        width: 768,
        height: 768,
      },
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
      author: { '@id': `${SITE_ORIGIN}/#organization` },
      publisher: { '@id': `${SITE_ORIGIN}/#organization` },
      mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
    });
    if (seo.path === '/guide' || seo.path === '/maanwin-app') {
      graph.push({
        '@type': 'HowTo',
        '@id': `${canonical}#howto`,
        name:
          seo.path === '/maanwin-app'
            ? 'How to Check an Android APK Safely Before Installing'
            : 'How to Verify a MAANWIN Link, Login Screen & Android APK Safely',
        description: seo.description,
        step: [
          {
            '@type': 'HowToStep',
            position: 1,
            name: 'Verify the exact domain spelling',
            text: 'Inspect every character in the address bar and watch for numbered mirror clones such as Maan Win 22, 38, or 55.',
          },
          {
            '@type': 'HowToStep',
            position: 2,
            name: 'Use a unique password and guard OTP codes',
            text: 'Avoid reusing banking, UPI, or email passwords and never share SMS verification codes with anyone.',
          },
          {
            '@type': 'HowToStep',
            position: 3,
            name: 'Audit Android APK permissions',
            text: 'Decline SMS inbox, contacts, or accessibility access and disable Install from Unknown Sources after review.',
          },
          {
            '@type': 'HowToStep',
            position: 4,
            name: 'Check deposit and withdrawal limits',
            text: 'Review minimum/maximum limits, wagering terms, and bank account or IFSC details carefully before transacting on any external portal.',
          },
        ],
      });
    } else if (seo.path === '/features') {
      graph.push({
        '@type': 'ItemList',
        '@id': `${canonical}#categories`,
        name: 'MAANWIN Game Categories',
        itemListElement: GAME_CATEGORY_SCHEMA_ITEMS.map((item, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: item.name,
          url: item.url,
        })),
      });
    }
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
      isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
    });
  } else if (seo.schemaType === 'ContactPage') {
    graph.push({
      '@type': 'ContactPage',
      '@id': `${canonical}#contact`,
      name: seo.title,
      description: seo.description,
      url: canonical,
      isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
    });
  } else {
    graph.push({
      '@type': 'WebPage',
      '@id': `${canonical}#webpage`,
      name: seo.title,
      description: seo.description,
      url: canonical,
      isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
      ...(seo.path === '/'
        ? {
            primaryImageOfPage: {
              '@type': 'ImageObject',
              url: SITE_LOGO_URL,
              width: 768,
              height: 768,
            },
          }
        : {}),
    });
    if (seo.path === '/') {
      graph.push({
        '@type': 'ItemList',
        '@id': `${canonical}#categories`,
        name: 'MAANWIN Game Categories',
        itemListElement: GAME_CATEGORY_SCHEMA_ITEMS.map((item, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: item.name,
          url: item.url,
        })),
      });
      if (seo.faqItems?.length) {
        graph.push({
          '@type': 'FAQPage',
          '@id': `${canonical}#faq`,
          mainEntity: seo.faqItems.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: { '@type': 'Answer', text: item.answer },
          })),
        });
      }
    }
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
