import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';

const SITE_ORIGIN = 'https://maanwin.cv';
const SITE_NAME = 'Maanwin';
const SITE_LOGO_URL = `${SITE_ORIGIN}/assets/aistudio/maanwin-768x768_ba6b2425.jpeg`;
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
  faqItems?: Array<{ question: string; answer: string }>;
}

const FAQ_SCHEMA_ITEMS: Array<{ question: string; answer: string }> = [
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

const GAME_CATEGORY_SCHEMA_ITEMS = [
  { name: 'WinGo & Colour Prediction (30Sec, 1Min, 3Min, 5Min)', url: `${SITE_ORIGIN}/features` },
  { name: 'Slots & Casino Games', url: `${SITE_ORIGIN}/features` },
  { name: 'Plinko & Limbo', url: `${SITE_ORIGIN}/features` },
  { name: 'Poker & Card Games', url: `${SITE_ORIGIN}/features` },
  { name: 'Aviator & Crash Games', url: `${SITE_ORIGIN}/features` },
  { name: 'K3 & 5D Lottery Draws', url: `${SITE_ORIGIN}/features` },
];

const HOME_SSG_EXTRA_HTML = `
<section style="margin-top:24px"><h2 style="font-size:20px;font-weight:700;color:#FF7A00;margin-bottom:8px">Maanwin Platform Details</h2><table style="width:100%;border-collapse:collapse;font-size:14px"><tbody><tr><th style="text-align:left;padding:8px;border:1px solid #e5e7eb">Platform Name</th><td style="padding:8px;border:1px solid #e5e7eb">Maanwin (Maan Win)</td></tr><tr><th style="text-align:left;padding:8px;border:1px solid #e5e7eb">Game Categories</th><td style="padding:8px;border:1px solid #e5e7eb">WinGo, K3, 5D, Aviator, Slots, Plinko, Poker, Fishing, Sports</td></tr><tr><th style="text-align:left;padding:8px;border:1px solid #e5e7eb">Access Options</th><td style="padding:8px;border:1px solid #e5e7eb">Mobile Web Browser &amp; Android APK</td></tr><tr><th style="text-align:left;padding:8px;border:1px solid #e5e7eb">Wallet Sections</th><td style="padding:8px;border:1px solid #e5e7eb">Deposit, Withdraw, Bank Binding, Transaction History</td></tr><tr><th style="text-align:left;padding:8px;border:1px solid #e5e7eb">Payment Modes Shown</th><td style="padding:8px;border:1px solid #e5e7eb">UPI-QR, PayTM, BankCard, USDT, ARPay (reference)</td></tr><tr><th style="text-align:left;padding:8px;border:1px solid #e5e7eb">Domain</th><td style="padding:8px;border:1px solid #e5e7eb">maanwin.cv</td></tr></tbody></table></section>
<section style="margin-top:24px"><h2 style="font-size:20px;font-weight:700;color:#FF7A00;margin-bottom:8px">Maanwin Deposit &amp; Withdrawal Summary (Reference Screenshots)</h2><table style="width:100%;border-collapse:collapse;font-size:14px"><thead><tr><th style="text-align:left;padding:8px;border:1px solid #e5e7eb">Action</th><th style="text-align:left;padding:8px;border:1px solid #e5e7eb">Limits Shown</th><th style="text-align:left;padding:8px;border:1px solid #e5e7eb">Methods Shown</th></tr></thead><tbody><tr><td style="padding:8px;border:1px solid #e5e7eb">Deposit</td><td style="padding:8px;border:1px solid #e5e7eb">Min ₹100 · Max ₹50,000</td><td style="padding:8px;border:1px solid #e5e7eb">UPI-QR, Innate UPI-QR, PayTM, USDT, ARPay</td></tr><tr><td style="padding:8px;border:1px solid #e5e7eb">Withdrawal</td><td style="padding:8px;border:1px solid #e5e7eb">Min ₹1,000 · Max ₹1,000,000 (Daily limit: 3)</td><td style="padding:8px;border:1px solid #e5e7eb">BankCard, UPI, USDT, ARPay</td></tr></tbody></table></section>
<section style="margin-top:24px"><h2 style="font-size:20px;font-weight:700;color:#FF7A00;margin-bottom:8px">WinGo Colour &amp; Number Chart</h2><ul><li>Green: 1, 3, 7, 9</li><li>Red: 2, 4, 6, 8</li><li>Violet: 0, 5</li></ul></section>
<section style="margin-top:24px"><h2 style="font-size:20px;font-weight:700;color:#FF7A00;margin-bottom:8px">Maanwin Agent Daily Salary Reference Table</h2><table style="width:100%;border-collapse:collapse;font-size:14px"><thead><tr><th style="text-align:left;padding:8px;border:1px solid #e5e7eb">Team Members</th><th style="text-align:left;padding:8px;border:1px solid #e5e7eb">Min Team Deposit</th><th style="text-align:left;padding:8px;border:1px solid #e5e7eb">Daily Salary Shown</th></tr></thead><tbody><tr><td style="padding:6px 8px;border:1px solid #e5e7eb">10</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹5,000</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹600</td></tr><tr><td style="padding:6px 8px;border:1px solid #e5e7eb">25</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹10,000</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹1,300</td></tr><tr><td style="padding:6px 8px;border:1px solid #e5e7eb">40</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹20,000</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹2,500</td></tr><tr><td style="padding:6px 8px;border:1px solid #e5e7eb">60</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹35,000</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹4,000</td></tr><tr><td style="padding:6px 8px;border:1px solid #e5e7eb">80</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹60,000</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹6,000</td></tr><tr><td style="padding:6px 8px;border:1px solid #e5e7eb">100</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹80,000</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹8,000</td></tr><tr><td style="padding:6px 8px;border:1px solid #e5e7eb">150</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹1,30,000</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹13,000</td></tr><tr><td style="padding:6px 8px;border:1px solid #e5e7eb">200</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹2,20,000</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹20,000</td></tr><tr><td style="padding:6px 8px;border:1px solid #e5e7eb">500</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹5,00,000</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹50,000</td></tr></tbody></table></section>
<section style="margin-top:24px"><h2 style="font-size:20px;font-weight:700;color:#FF7A00;margin-bottom:8px">Checking a Maanwin Link Safely</h2><p style="color:#374151;line-height:1.6">Verify every character of the address bar, watch for numbered mirror variations (Maan Win 22, 38, 55), confirm HTTPS, and remember that maanwin.cv is strictly an informational reference site with no login or payment forms.</p></section>
`;

const HOME_SSG_META: RouteSeoMeta = {
  route: '/',
  title: 'Maanwin – Maanwin Game 2027: WinGo Color Prediction & App',
  description:
    'Maanwin & Maanwin Game 2027 overview: WinGo color prediction chart, K3, Aviator, Maanwin login, register, APK checks, deposit, withdrawal & gift codes.',
  h1: 'Maanwin – Maanwin Game 2027',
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
      text: 'Overview of referral link dashboards, agent daily salary tiers, and reward redemption gift codes.',
    },
  ],
  ogType: 'website',
  schemaType: 'WebPage',
  breadcrumbs: [{ name: 'Home', path: '/' }],
  faqItems: FAQ_SCHEMA_ITEMS,
};

const ROUTE_SEO_META: RouteSeoMeta[] = [
  {
    route: '/guide',
    title: 'Maanwin Login, Register, APK, Deposit & Withdrawal Info',
    description:
      'Step-by-step Maanwin overview covering Maanwin login, register, link verification, APK safety checks, deposit and withdrawal menus, and checklists.',
    h1: 'Maanwin Steps: App, Register, Login, Deposit & Withdraw',
    intro:
      'Visual step-by-step overview of Maanwin APK installation, Register, Login, Deposit, Withdraw, link verification, and pre-use safety checks.',
    sections: [
      {
        heading: 'Register & Login Steps',
        text: 'Check domain spelling, use a unique 8–15 character password, and keep OTP codes private.',
      },
      {
        heading: 'Checking a Maanwin Link Safely',
        text: 'Inspect every character of any Maanwin link, verify HTTPS, avoid unfamiliar mirror domains, and never enter passwords on suspicious clones.',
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
      { name: 'Maanwin Steps', path: '/guide' },
    ],
  },
  {
    route: '/features',
    title: 'Maanwin Game Categories – WinGo, K3, Aviator & Slots',
    description:
      'Explore Maanwin game categories including WinGo, K3, 5D, Aviator, Slots, Plinko, Limbo, and Poker, plus the WinGo color chart and APK comparison.',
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
      { name: 'Maanwin Games', path: '/features' },
    ],
  },
  {
    route: '/faq',
    title: 'Maanwin FAQ – Login, Register, APK, Deposit & Safety',
    description:
      'Get clear answers to Maanwin FAQs covering Maanwin login, register, APK checks, deposit and withdrawal basics, WinGo chart, and link verification.',
    h1: 'Frequently Asked Questions',
    intro:
      'Clear answers covering Maanwin Game, WinGo color charts, Maanwin login, register, deposit and withdrawal menus, APK checks, and link verification.',
    sections: FAQ_SCHEMA_ITEMS.map((item) => ({
      heading: item.question,
      text: item.answer,
    })),
    ogType: 'website',
    schemaType: 'FAQPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'FAQ', path: '/faq' },
    ],
    faqItems: FAQ_SCHEMA_ITEMS,
  },
  {
    route: '/about',
    title: 'About Maanwin – Editorial Standards & Site Overview',
    description:
      'Learn how Maanwin organizes clear visual references for Maanwin game formats, WinGo color charts, safety checklists, and responsible gaming notices.',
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
    title: 'Contact Maanwin – Corrections & General Inquiries',
    description:
      'Contact the Maanwin site team to report outdated details, suggest content corrections, or send general inquiries regarding published reference pages.',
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
    title: 'Privacy Policy – Maanwin Data & Cookie Practices',
    description:
      'Read the Maanwin privacy policy explaining minimal technical logs, browser-side form validation, localStorage rating data, and third-party site notices.',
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
    title: 'Disclaimer – Maanwin Non-Affiliation & Risk Notice',
    description:
      'Read the Maanwin disclaimer clarifying non-affiliation with maanwin.game, no login or payment services, financial risk notices, and 18+ awareness.',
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

  const homeFaqHtml =
    meta.route === '/' && meta.faqItems?.length
      ? `<section style="margin-top:24px"><h2 style="font-size:20px;font-weight:700;color:#FF7A00;margin-bottom:8px">Frequently Asked Questions (Maanwin FAQ)</h2>${meta.faqItems
          .map(
            (q) =>
              `<div style="margin-bottom:12px"><h3 style="font-size:16px;font-weight:700;color:#0F172A;margin-bottom:4px">${escapeHtml(q.question)}</h3><p style="color:#374151;line-height:1.5">${escapeHtml(q.answer)}</p></div>`
          )
          .join('')}</section>`
      : '';

  const extra = meta.route === '/' ? HOME_SSG_EXTRA_HTML : '';

  return `<header style="background:#0B1220;border-bottom:2px solid #FF7A00;padding:16px 24px;color:#fff"><a href="/" style="color:#fff;font-weight:800;font-size:20px;text-decoration:none">Maan.win</a> <nav style="display:inline-flex;gap:18px;margin-left:24px"><a href="/" style="color:#FF9F1C;text-decoration:none">Maanwin Game</a><a href="/features" style="color:#fff;text-decoration:none">Games</a><a href="/guide" style="color:#fff;text-decoration:none">Steps</a><a href="/faq" style="color:#fff;text-decoration:none">FAQ</a><a href="/about" style="color:#fff;text-decoration:none">About Us</a><a href="/contact" style="color:#fff;text-decoration:none">Contact Us</a><a href="/privacy-policy" style="color:#fff;text-decoration:none">Privacy Policy</a></nav></header><main style="max-width:1060px;margin:0 auto;padding:32px 20px;font-family:system-ui,sans-serif"><h1 style="font-size:32px;font-weight:700;color:#111827;margin-bottom:12px">${escapeHtml(meta.h1)}</h1><p style="font-size:16px;color:#374151;line-height:1.6">${escapeHtml(meta.intro)}</p>${extra}${sectionsHtml}${homeFaqHtml}</main>`;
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
      itemListElement: meta.breadcrumbs.map((crumb, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: crumb.name,
        item: crumb.path === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${crumb.path}`,
      })),
    },
  ];

  if (meta.schemaType === 'TechArticle') {
    schemaGraph.push({
      '@type': 'TechArticle',
      '@id': `${canonical}#article`,
      headline: meta.title,
      description: meta.description,
      url: canonical,
      datePublished: LAST_MODIFIED,
      dateModified: LAST_MODIFIED,
      author: { '@id': `${SITE_ORIGIN}/#organization` },
      publisher: { '@id': `${SITE_ORIGIN}/#organization` },
      mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
    });
    if (meta.route === '/guide') {
      schemaGraph.push({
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
    } else if (meta.route === '/features') {
      schemaGraph.push({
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
  } else if (meta.schemaType === 'FAQPage' && meta.faqItems?.length) {
    schemaGraph.push({
      '@type': 'FAQPage',
      '@id': `${canonical}#faq`,
      mainEntity: meta.faqItems.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    });
  } else if (meta.schemaType === 'AboutPage') {
    schemaGraph.push({
      '@type': 'AboutPage',
      '@id': `${canonical}#about`,
      name: meta.title,
      description: meta.description,
      url: canonical,
      isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
    });
  } else if (meta.schemaType === 'ContactPage') {
    schemaGraph.push({
      '@type': 'ContactPage',
      '@id': `${canonical}#contact`,
      name: meta.title,
      description: meta.description,
      url: canonical,
      isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
    });
  } else {
    schemaGraph.push({
      '@type': 'WebPage',
      '@id': `${canonical}#webpage`,
      name: meta.title,
      description: meta.description,
      url: canonical,
      isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
      ...(meta.route === '/'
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
    if (meta.route === '/') {
      schemaGraph.push({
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
      if (meta.faqItems?.length) {
        schemaGraph.push({
          '@type': 'FAQPage',
          '@id': `${canonical}#faq`,
          mainEntity: meta.faqItems.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: { '@type': 'Answer', text: item.answer },
          })),
        });
      }
    }
  }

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

function buildNotFoundHtml(baseHtml: string): string {
  const title = 'Page Not Found – Maanwin';
  const desc =
    'The requested page could not be found on maanwin.cv. Return to the Maanwin homepage or explore key sections.';
  const safeTitle = escapeHtml(title);
  const safeDesc = escapeHtml(desc);

  const fallback = `<header style="background:#0B1220;border-bottom:2px solid #FF7A00;padding:16px 24px;color:#fff"><a href="/" style="color:#fff;font-weight:800;font-size:20px;text-decoration:none">Maan.win</a></header><main style="max-width:720px;margin:0 auto;padding:64px 20px;text-align:center;font-family:system-ui,sans-serif"><p style="font-size:14px;font-weight:700;color:#FF7A00;letter-spacing:0.08em">404</p><h1 style="font-size:32px;font-weight:700;color:#111827;margin:12px 0">Page Not Found</h1><p style="font-size:16px;color:#374151;line-height:1.6;margin-bottom:24px">${safeDesc}</p><nav style="display:inline-flex;flex-wrap:wrap;gap:12px;justify-content:center"><a href="/" style="background:#FF7A00;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:700">Maanwin Home</a><a href="/features" style="background:#0F172A;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:600">Games</a><a href="/guide" style="background:#0F172A;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:600">Platform Steps</a><a href="/faq" style="background:#0F172A;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:600">FAQ</a></nav></main>`;

  return baseHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/,
      `<meta name="robots" content="noindex, follow" />`
    )
    .replace(/\s*<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/, '')
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(/\s*<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/, '')
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:description" content="${safeDesc}" />`
    )
    .replace(/\s*<script type="application\/ld\+json" id="static-schema">[\s\S]*?<\/script>/, '')
    .replace(/<div id="root"><\/div>/, `<div id="root">${fallback}</div>`);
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
      // and JSON-LD schema for Home (dist/index.html), all 7 inner routes, and dist/404.html.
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

          // Pre-render real 404 page (noindex, follow, no canonical)
          fs.writeFileSync(path.join(distDir, '404.html'), buildNotFoundHtml(baseHtml));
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
