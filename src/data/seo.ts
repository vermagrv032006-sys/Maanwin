export const SITE_ORIGIN = 'https://maanwin.cv';
export const SITE_NAME = 'Maanwin';
export const SITE_LOGO_URL = `${SITE_ORIGIN}/assets/aistudio/maanwin-768x768_ba6b2425.jpeg`;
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
  robots?: string;
  breadcrumbs: BreadcrumbItem[];
  changefreq: 'weekly' | 'monthly' | 'yearly';
  priority: string;
  schemaType?: 'WebPage' | 'AboutPage' | 'ContactPage' | 'FAQPage' | 'TechArticle';
  faqItems?: Array<{ question: string; answer: string }>;
}

export const FAQ_SCHEMA_ITEMS = [
  {
    question: 'What is Maanwin and Maanwin Game?',
    answer:
      'Maanwin (also searched as Maan Win or Maan Win Game) refers to mobile-first online gaming categories featuring quick-play formats such as WinGo color prediction, K3, 5D, Aviator crash rounds, Plinko, Limbo, Slots, Poker, Fishing, and Sports.',
  },
  {
    question: 'What game categories are included in Maanwin?',
    answer:
      'Commonly listed Maanwin game categories include WinGo (30Sec, 1Min, 3Min, 5Min), K3 and 5D draw formats, Aviator, Chicken Road 2, Slots & Casino, Plinko & Limbo, Poker & Card Games, Fishing, and Sports-themed lobbies.',
  },
  {
    question: 'How does the WinGo color and number chart work?',
    answer:
      'Standard WinGo charts map digits 0 through 9 to three colors: Green corresponds to 1, 3, 7, and 9; Red corresponds to 2, 4, 6, and 8; and Violet corresponds to 0 and 5.',
  },
  {
    question: 'How do Maanwin login and registration workflows work?',
    answer:
      'On external gaming portals, registration typically asks for a mobile number, a unique password (8–15 characters), and confirmation, while Maanwin login uses those saved credentials. Always check the domain name first and never share OTP codes.',
  },
  {
    question: 'What should I verify when clicking a Maanwin link?',
    answer:
      'Numbered variations such as Maan Win 22, Maan Win 38, or Maan Win 55 often appear across mirror sites and search autocomplete. Inspect every character of the URL, confirm HTTPS, and avoid entering passwords on unfamiliar domains.',
  },
  {
    question: 'What should I check before installing a Maanwin APK on Android?',
    answer:
      'External APK files bypass standard app store checks. Review requested permissions carefully (decline SMS inbox, contacts, or accessibility access), scan the file with a security tool, and turn off "Install from Unknown Sources" afterward.',
  },
  {
    question: 'How do Maanwin deposit and withdrawal menus typically work?',
    answer:
      'Deposit screens generally display preset amounts alongside options such as UPI-QR, Paytm, USDT, or ARPay, while Maanwin withdrawal screens require binding a bank account or payout address first. Always read minimum limits and turnover terms.',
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
    title: 'Maanwin – Maanwin Game 2027: WinGo Color Prediction & App',
    description:
      'Maanwin & Maanwin Game 2027 overview: WinGo color prediction chart, K3, Aviator, Maanwin login, register, APK checks, deposit, withdrawal & gift codes.',
    ogType: 'website',
    breadcrumbs: [{ name: 'Home', path: '/' }],
    changefreq: 'weekly',
    priority: '1.0',
    schemaType: 'WebPage',
    faqItems: FAQ_SCHEMA_ITEMS,
  },
  '/guide': {
    path: '/guide',
    title: 'Maanwin Login, Register, APK, Deposit & Withdrawal Info',
    description:
      'Step-by-step Maanwin overview covering Maanwin login, register, link verification, APK safety checks, deposit and withdrawal menus, and checklists.',
    ogType: 'article',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Maanwin Steps', path: '/guide' },
    ],
    changefreq: 'weekly',
    priority: '0.9',
    schemaType: 'TechArticle',
  },
  '/features': {
    path: '/features',
    title: 'Maanwin Game Categories – WinGo, K3, Aviator & Slots',
    description:
      'Explore Maanwin game categories including WinGo, K3, 5D, Aviator, Slots, Plinko, Limbo, and Poker, plus the WinGo color chart and APK comparison.',
    ogType: 'article',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Maanwin Games', path: '/features' },
    ],
    changefreq: 'monthly',
    priority: '0.85',
    schemaType: 'TechArticle',
  },
  '/faq': {
    path: '/faq',
    title: 'Maanwin FAQ – Login, Register, APK, Deposit & Safety',
    description:
      'Get clear answers to Maanwin FAQs covering Maanwin login, register, APK checks, deposit and withdrawal basics, WinGo chart, and link verification.',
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
    title: 'About Maanwin – Editorial Standards & Site Overview',
    description:
      'Learn how Maanwin organizes clear visual references for Maanwin game formats, WinGo color charts, safety checklists, and responsible gaming notices.',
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
    title: 'Contact Maanwin – Corrections & General Inquiries',
    description:
      'Contact the Maanwin site team to report outdated details, suggest content corrections, or send general inquiries regarding published reference pages.',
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
    title: 'Privacy Policy – Maanwin Data & Cookie Practices',
    description:
      'Read the Maanwin privacy policy explaining minimal technical logs, browser-side form validation, localStorage rating data, and third-party site notices.',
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
    title: 'Disclaimer – Maanwin Non-Affiliation & Risk Notice',
    description:
      'Read the Maanwin disclaimer clarifying non-affiliation with maanwin.game, no login or payment services, financial risk notices, and 18+ awareness.',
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

export const NOT_FOUND_SEO: PageSeo = {
  path: '/404',
  title: 'Page Not Found – Maanwin',
  description: 'The requested page could not be found on maanwin.cv. Return to the Maanwin homepage or explore key sections.',
  ogType: 'website',
  robots: 'noindex, follow',
  breadcrumbs: [{ name: 'Home', path: '/' }],
  changefreq: 'yearly',
  priority: '0.0',
  schemaType: 'WebPage',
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
        'Visual overview of Maanwin and Maanwin Game categories, WinGo color chart, APK checks, login workflow, and responsible gaming tips.',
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
    if (seo.path === '/guide') {
      graph.push({
        '@type': 'HowTo',
        '@id': `${canonical}#howto`,
        name: 'How to Verify a Maanwin Link, Login Screen & Android APK Safely',
        description:
          'Practical steps for checking a Maanwin link, protecting login credentials, reviewing Android APK permissions, and checking wallet limits.',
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
        name: 'Maanwin Game Categories',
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
        name: 'Maanwin Game Categories',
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
