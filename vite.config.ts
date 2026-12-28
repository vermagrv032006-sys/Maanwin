import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';

const SITE_ORIGIN = 'https://maanwin.cv';
const SITE_NAME = 'MAANWIN';
const SITE_LOGO_URL = `${SITE_ORIGIN}/assets/aistudio/maanwin-768x768_ba6b2425.jpeg`;
const LAST_MODIFIED = '2026-12-27';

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

const GAME_CATEGORY_SCHEMA_ITEMS = [
  { name: 'WinGo & Colour Prediction (30Sec, 1Min, 3Min, 5Min)', url: `${SITE_ORIGIN}/features` },
  { name: 'Slots & Casino Games', url: `${SITE_ORIGIN}/features` },
  { name: 'Plinko & Limbo', url: `${SITE_ORIGIN}/features` },
  { name: 'Poker & Card Games', url: `${SITE_ORIGIN}/features` },
  { name: 'Aviator & Crash Games', url: `${SITE_ORIGIN}/features` },
  { name: 'K3 & 5D Lottery Draws', url: `${SITE_ORIGIN}/features` },
];

const HOME_SSG_EXTRA_HTML = `
<section style="margin-top:24px"><h2 style="font-size:20px;font-weight:700;color:#FF7A00;margin-bottom:8px">MAANWIN Platform Details</h2><table style="width:100%;border-collapse:collapse;font-size:14px"><tbody><tr><th style="text-align:left;padding:8px;border:1px solid #e5e7eb">Platform Name</th><td style="padding:8px;border:1px solid #e5e7eb">Maanwin (Maan Win)</td></tr><tr><th style="text-align:left;padding:8px;border:1px solid #e5e7eb">Game Categories</th><td style="padding:8px;border:1px solid #e5e7eb">WinGo, K3, 5D, Aviator, Slots, Plinko, Poker, Fishing, Sports</td></tr><tr><th style="text-align:left;padding:8px;border:1px solid #e5e7eb">Access Options</th><td style="padding:8px;border:1px solid #e5e7eb">Mobile Web Browser &amp; Android APK</td></tr><tr><th style="text-align:left;padding:8px;border:1px solid #e5e7eb">Wallet Sections</th><td style="padding:8px;border:1px solid #e5e7eb">Deposit, Withdraw, Bank Binding, Transaction History</td></tr><tr><th style="text-align:left;padding:8px;border:1px solid #e5e7eb">Payment Modes Shown</th><td style="padding:8px;border:1px solid #e5e7eb">UPI-QR, PayTM, BankCard, USDT, ARPay (reference)</td></tr><tr><th style="text-align:left;padding:8px;border:1px solid #e5e7eb">Domain</th><td style="padding:8px;border:1px solid #e5e7eb">maanwin.cv</td></tr></tbody></table></section>
<section style="margin-top:24px"><h2 style="font-size:20px;font-weight:700;color:#FF7A00;margin-bottom:8px">MAANWIN Deposit &amp; Withdrawal Summary (Reference Screenshots)</h2><table style="width:100%;border-collapse:collapse;font-size:14px"><thead><tr><th style="text-align:left;padding:8px;border:1px solid #e5e7eb">Action</th><th style="text-align:left;padding:8px;border:1px solid #e5e7eb">Limits Shown</th><th style="text-align:left;padding:8px;border:1px solid #e5e7eb">Methods Shown</th></tr></thead><tbody><tr><td style="padding:8px;border:1px solid #e5e7eb">Deposit</td><td style="padding:8px;border:1px solid #e5e7eb">Min ₹100 · Max ₹50,000</td><td style="padding:8px;border:1px solid #e5e7eb">UPI-QR, Innate UPI-QR, PayTM, USDT, ARPay</td></tr><tr><td style="padding:8px;border:1px solid #e5e7eb">Withdrawal</td><td style="padding:8px;border:1px solid #e5e7eb">Min ₹1,000 · Max ₹1,000,000 (Daily limit: 3)</td><td style="padding:8px;border:1px solid #e5e7eb">BankCard, UPI, USDT, ARPay</td></tr></tbody></table></section>
<section style="margin-top:24px"><h2 style="font-size:20px;font-weight:700;color:#FF7A00;margin-bottom:8px">WinGo Colour &amp; Number Chart</h2><ul><li>Green: 1, 3, 7, 9</li><li>Red: 2, 4, 6, 8</li><li>Violet: 0, 5</li></ul></section>
<section style="margin-top:24px"><h2 style="font-size:20px;font-weight:700;color:#FF7A00;margin-bottom:8px">MAANWIN Agent Daily Salary Reference Table</h2><table style="width:100%;border-collapse:collapse;font-size:14px"><thead><tr><th style="text-align:left;padding:8px;border:1px solid #e5e7eb">Team Members</th><th style="text-align:left;padding:8px;border:1px solid #e5e7eb">Min Team Deposit</th><th style="text-align:left;padding:8px;border:1px solid #e5e7eb">Daily Salary Shown</th></tr></thead><tbody><tr><td style="padding:6px 8px;border:1px solid #e5e7eb">10</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹5,000</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹600</td></tr><tr><td style="padding:6px 8px;border:1px solid #e5e7eb">25</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹10,000</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹1,300</td></tr><tr><td style="padding:6px 8px;border:1px solid #e5e7eb">40</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹20,000</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹2,500</td></tr><tr><td style="padding:6px 8px;border:1px solid #e5e7eb">60</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹35,000</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹4,000</td></tr><tr><td style="padding:6px 8px;border:1px solid #e5e7eb">80</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹60,000</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹6,000</td></tr><tr><td style="padding:6px 8px;border:1px solid #e5e7eb">100</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹80,000</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹8,000</td></tr><tr><td style="padding:6px 8px;border:1px solid #e5e7eb">150</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹1,30,000</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹13,000</td></tr><tr><td style="padding:6px 8px;border:1px solid #e5e7eb">200</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹2,20,000</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹20,000</td></tr><tr><td style="padding:6px 8px;border:1px solid #e5e7eb">500</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹5,00,000</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹50,000</td></tr></tbody></table></section>
<section style="margin-top:24px"><h2 style="font-size:20px;font-weight:700;color:#FF7A00;margin-bottom:8px">Explore All MAANWIN Pages</h2><ul><li><a href="/maanwin-app">MAANWIN App</a></li><li><a href="/features">Game Categories</a></li><li><a href="/guide">Login &amp; Wallet Steps</a></li><li><a href="/faq">FAQs</a></li><li><a href="/responsible-gaming">Responsible Gaming</a></li><li><a href="/about-us">About Us</a></li><li><a href="/contact-us">Contact Us</a></li><li><a href="/terms-and-conditions">Terms &amp; Conditions</a></li><li><a href="/privacy-policy">Privacy Policy</a></li><li><a href="/disclaimer">Disclaimer</a></li><li><a href="/sitemap">HTML Sitemap</a></li></ul></section>
`;

const HOME_SSG_META: RouteSeoMeta = {
  route: '/',
  title: 'MAANWIN – Maanwin Game, WinGo, Login & App Overview',
  description:
    'Explore MAANWIN and Maanwin Game details: WinGo color chart, platform features, login and register steps, deposit and withdrawal info, and APK overview.',
  h1: 'MAANWIN',
  intro:
    'What is MAANWIN? MAANWIN (also searched as Maanwin Game or Maan Win) refers to mobile-first gaming categories including WinGo, K3, 5D, Aviator, Plinko, Slots, Poker, Fishing, and Sports.',
  sections: [
    {
      heading: 'MAANWIN Games Hub & Categories',
      text: 'Explore WinGo 30sec, 1Min, 3Min, 5Min, K3, 5D, Aviator, Chicken Road 2, Slots, Plinko, Limbo, Poker, Fishing, and Sports categories.',
    },
    {
      heading: 'Download & Install MAANWIN App',
      text: '4-step Android APK installation overview with permission review tips and mobile browser alternatives.',
    },
    {
      heading: 'MAANWIN Register, Login, Deposit & Withdraw',
      text: 'Reference screenshots and step-by-step details for Register, Login, Deposit via UPI-QR/Paytm/USDT/ARPay, Add Bank Account, and Withdrawal.',
    },
    {
      heading: 'Checking a MAANWIN Link Safely',
      text: 'Verify every character of the address bar, watch for numbered mirror variations (Maan Win 22, 38, 55), confirm HTTPS, and remember that maanwin.cv is strictly an informational reference site.',
    },
  ],
  ogType: 'website',
  schemaType: 'WebPage',
  breadcrumbs: [{ name: 'MAANWIN', path: '/' }],
};

const ROUTE_SEO_META: RouteSeoMeta[] = [
  {
    route: '/about-us',
    title: 'About Us – MAANWIN Site Purpose & Editorial Standards',
    description:
      'Learn about MAANWIN on maanwin.cv, our editorial approach, how screenshots and safety notes are organized, and our non-affiliation transparency notice.',
    h1: 'About Us',
    intro:
      'MAANWIN on maanwin.cv organizes practical visual details around MAANWIN topics—covering game categories, the WinGo color chart, mobile browser vs APK considerations, login hygiene, and responsible gaming practices.',
    sections: [
      {
        heading: 'Editorial & Transparency Note',
        text: 'We do not own or operate maanwin.game, nor do we distribute third-party APK packages or process deposits and withdrawals.',
      },
    ],
    ogType: 'website',
    schemaType: 'AboutPage',
    breadcrumbs: [
      { name: 'MAANWIN', path: '/' },
      { name: 'About Us', path: '/about-us' },
    ],
  },
  {
    route: '/contact-us',
    title: 'Contact Us – MAANWIN Feedback & Content Corrections',
    description:
      'Contact the MAANWIN website team on maanwin.cv to report outdated details, suggest content updates, or send general feedback about published pages.',
    h1: 'Contact Us',
    intro:
      'Share corrections, suggest new topics, or ask general questions about the MAANWIN information published on maanwin.cv.',
    sections: [
      {
        heading: 'Important Notice',
        text: 'We cannot assist with account logins, password resets, deposits, or withdrawals on external sites. Never share passwords, OTP codes, or bank details.',
      },
    ],
    ogType: 'website',
    schemaType: 'ContactPage',
    breadcrumbs: [
      { name: 'MAANWIN', path: '/' },
      { name: 'Contact Us', path: '/contact-us' },
    ],
  },
  {
    route: '/disclaimer',
    title: 'Disclaimer – MAANWIN Non-Affiliation & Risk Notice',
    description:
      'Read the MAANWIN disclaimer clarifying non-affiliation with maanwin.game, no login or payment services on maanwin.cv, financial risk, and 18+ notices.',
    h1: 'Disclaimer',
    intro: 'Non-affiliation notice, financial risk awareness, and 18+ responsible gaming guidelines for maanwin.cv.',
    sections: [
      {
        heading: 'Non-Affiliation Notice',
        text: 'maanwin.cv is not affiliated with, endorsed by, or operated by maanwin.game or any third-party gaming operator.',
      },
      {
        heading: 'Financial Risk & Local Laws',
        text: 'Online prediction and quick-play gaming formats carry significant financial risk, and profits are never guaranteed.',
      },
    ],
    ogType: 'website',
    schemaType: 'WebPage',
    breadcrumbs: [
      { name: 'MAANWIN', path: '/' },
      { name: 'Disclaimer', path: '/disclaimer' },
    ],
  },
  {
    route: '/terms-and-conditions',
    title: 'Terms & Conditions – MAANWIN Website Usage Policy',
    description:
      'Review the MAANWIN Terms & Conditions covering informational use, acceptable behavior, third-party references, age eligibility (18+), and liability limits.',
    h1: 'Terms & Conditions',
    intro:
      'By accessing or browsing maanwin.cv, you agree to these terms covering informational use, non-affiliation, age eligibility (18+), and external platform liability limits.',
    sections: [
      {
        heading: 'Informational Purpose Only',
        text: 'This website does not operate real-money games, accept bets, host downloadable APK installers, or process financial transactions.',
      },
      {
        heading: 'Age Eligibility & Legal Compliance',
        text: 'Content discussing prediction or real-money gaming formats is intended strictly for adults aged 18 years and older.',
      },
    ],
    ogType: 'website',
    schemaType: 'WebPage',
    breadcrumbs: [
      { name: 'MAANWIN', path: '/' },
      { name: 'Terms & Conditions', path: '/terms-and-conditions' },
    ],
  },
  {
    route: '/privacy-policy',
    title: 'Privacy Policy – MAANWIN Data & Cookie Practices',
    description:
      'Read the MAANWIN privacy policy on maanwin.cv explaining minimal technical logs, browser-side form validation, localStorage rating data, and privacy.',
    h1: 'Privacy Policy',
    intro: 'Overview of minimal technical logging, browser-side validation, and local storage usage on maanwin.cv.',
    sections: [
      {
        heading: 'Information We Do Not Collect',
        text: 'This website does not request or store passwords, OTP codes, ID documents, or bank/payment details.',
      },
    ],
    ogType: 'website',
    schemaType: 'WebPage',
    breadcrumbs: [
      { name: 'MAANWIN', path: '/' },
      { name: 'Privacy Policy', path: '/privacy-policy' },
    ],
  },
  {
    route: '/responsible-gaming',
    title: 'Responsible Gaming – MAANWIN Safe Play & 18+ Awareness',
    description:
      'Learn about MAANWIN responsible gaming principles: spending limits, time control, warning signs to watch for, and 18+ legal awareness before playing.',
    h1: 'Responsible Gaming',
    intro:
      'Online quick-play and prediction formats carry real financial risk and are never guaranteed sources of income. Responsible gaming keeps participation controlled, informed, and strictly 18+.',
    sections: [
      {
        heading: 'Set Spending & Time Limits',
        text: 'Decide your budget before playing, take regular breaks, never chase losses, and ignore guaranteed-signal channels.',
      },
      {
        heading: 'Common Warning Signs',
        text: 'Watch for increasing amounts after losses, borrowing money, or losing track of time on fast-timer rounds.',
      },
    ],
    ogType: 'article',
    schemaType: 'WebPage',
    breadcrumbs: [
      { name: 'MAANWIN', path: '/' },
      { name: 'Responsible Gaming', path: '/responsible-gaming' },
    ],
  },
  {
    route: '/faq',
    title: 'MAANWIN FAQ – WinGo, Login, Register, APK & Safety',
    description:
      'Find clear answers to common MAANWIN questions covering WinGo color charts, login, registration, APK safety checks, deposit, withdrawal, and links.',
    h1: 'Frequently Asked Questions',
    intro:
      'Clear answers covering MAANWIN, WinGo color charts, login, register, deposit and withdrawal menus, APK checks, and link verification.',
    sections: FAQ_SCHEMA_ITEMS.map((item) => ({
      heading: item.question,
      text: item.answer,
    })),
    ogType: 'website',
    schemaType: 'FAQPage',
    breadcrumbs: [
      { name: 'MAANWIN', path: '/' },
      { name: 'FAQ', path: '/faq' },
    ],
    faqItems: FAQ_SCHEMA_ITEMS,
  },
  {
    route: '/sitemap',
    title: 'MAANWIN Sitemap – All Pages & Section Links',
    description:
      'Explore the complete MAANWIN HTML sitemap on maanwin.cv with organized links to core pages, app overview, FAQs, policies, and homepage sections.',
    h1: 'MAANWIN Sitemap',
    intro:
      'Organized directory of every core page, policy page, and section on maanwin.cv.',
    sections: [
      {
        heading: 'Core Pages',
        text: 'MAANWIN Homepage, MAANWIN App, Game Categories, Login & Wallet Steps, and FAQs.',
      },
      {
        heading: 'Info & Policy Pages',
        text: 'About Us, Contact Us, Responsible Gaming, Terms & Conditions, Privacy Policy, and Disclaimer.',
      },
    ],
    ogType: 'website',
    schemaType: 'WebPage',
    breadcrumbs: [
      { name: 'MAANWIN', path: '/' },
      { name: 'Sitemap', path: '/sitemap' },
    ],
  },
  {
    route: '/maanwin-app',
    title: 'MAANWIN App – Mobile Browser & Android APK Overview',
    description:
      'Review the MAANWIN App reference flow, Android APK permission safety checks, and mobile browser vs APK comparison on maanwin.cv. No APK files hosted.',
    h1: 'MAANWIN App – Mobile & Android APK Overview',
    intro:
      'Reference overview of the MAANWIN App 4-step Android APK flow, permission safety checks, and mobile browser vs APK comparison. No APK installers are hosted here.',
    sections: [
      {
        heading: '4 Safety Checks Before Installing Any Android APK',
        text: 'Confirm exact source domain, note external APKs bypass Play Store review, review requested permissions carefully, and disable Install unknown apps afterward.',
      },
      {
        heading: 'Mobile Browser vs Android APK',
        text: 'Compare installation requirements, security sandboxing, updates, device compatibility, and address bar visibility.',
      },
    ],
    ogType: 'article',
    schemaType: 'TechArticle',
    breadcrumbs: [
      { name: 'MAANWIN', path: '/' },
      { name: 'MAANWIN App', path: '/maanwin-app' },
    ],
  },
  {
    route: '/guide',
    title: 'MAANWIN Login, Register, Link & Wallet Steps',
    description:
      'Step-by-step MAANWIN overview covering login, register, link verification, APK safety checks, deposit and withdrawal menus, and checklists.',
    h1: 'Maanwin Steps: App, Register, Login, Deposit & Withdraw',
    intro:
      'Visual step-by-step overview of MAANWIN APK checks, Register, Login, Deposit, Withdraw, link verification, and safety checklists.',
    sections: [
      {
        heading: 'Register & Login Steps',
        text: 'Check domain spelling, use a unique 8–15 character password, and keep OTP codes private.',
      },
      {
        heading: 'Checking a MAANWIN Link Safely',
        text: 'Inspect every character of any MAANWIN link, verify HTTPS, avoid unfamiliar mirror domains, and never enter passwords on suspicious clones.',
      },
    ],
    ogType: 'article',
    schemaType: 'TechArticle',
    breadcrumbs: [
      { name: 'MAANWIN', path: '/' },
      { name: 'Login & Wallet Steps', path: '/guide' },
    ],
  },
  {
    route: '/features',
    title: 'MAANWIN Game Categories – WinGo, K3, Aviator & Slots',
    description:
      'Explore MAANWIN game categories including WinGo, K3, 5D, Aviator, Slots, Plinko, Limbo, and Poker, plus the WinGo color chart and APK comparison.',
    h1: 'Maanwin Game Categories & Visuals',
    intro:
      'Overview of MAANWIN game categories including WinGo, K3, 5D, Aviator, Chicken Road 2, Slots, Plinko, Limbo, and Poker.',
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
      { name: 'MAANWIN', path: '/' },
      { name: 'Game Categories', path: '/features' },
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
    meta.route === '/' && FAQ_SCHEMA_ITEMS.length
      ? `<section style="margin-top:24px"><h2 style="font-size:20px;font-weight:700;color:#FF7A00;margin-bottom:8px">Frequently Asked Questions (MAANWIN FAQ)</h2>${FAQ_SCHEMA_ITEMS
          .map(
            (q) =>
              `<div style="margin-bottom:12px"><h3 style="font-size:16px;font-weight:700;color:#0F172A;margin-bottom:4px">${escapeHtml(q.question)}</h3><p style="color:#374151;line-height:1.5">${escapeHtml(q.answer)}</p></div>`
          )
          .join('')}</section>`
      : '';

  const extra = meta.route === '/' ? HOME_SSG_EXTRA_HTML : '';

  const headerNav = `<header style="background:#0B1220;border-bottom:2px solid #FF7A00;padding:16px 24px;color:#fff"><a href="/" style="color:#fff;font-weight:800;font-size:20px;text-decoration:none">Maan.win</a> <nav style="display:inline-flex;flex-wrap:wrap;gap:14px;margin-left:20px"><a href="/" style="color:#FF9F1C;text-decoration:none">MAANWIN</a><a href="/maanwin-app" style="color:#fff;text-decoration:none">MAANWIN App</a><a href="/about-us" style="color:#fff;text-decoration:none">About Us</a><a href="/contact-us" style="color:#fff;text-decoration:none">Contact Us</a><a href="/responsible-gaming" style="color:#fff;text-decoration:none">Responsible Gaming</a><a href="/faq" style="color:#fff;text-decoration:none">FAQ</a><a href="/sitemap" style="color:#fff;text-decoration:none">Sitemap</a></nav></header>`;

  const footerNav = `<footer style="background:#0B1220;border-top:2px solid #FF7A00;padding:24px;margin-top:40px;color:#d1d5db;font-size:13px"><nav style="display:flex;flex-wrap:wrap;gap:14px;max-width:1060px;margin:0 auto"><a href="/" style="color:#FF9F1C;text-decoration:none">MAANWIN</a><a href="/maanwin-app" style="color:#fff;text-decoration:none">MAANWIN App</a><a href="/features" style="color:#fff;text-decoration:none">Games</a><a href="/guide" style="color:#fff;text-decoration:none">Steps</a><a href="/faq" style="color:#fff;text-decoration:none">FAQ</a><a href="/about-us" style="color:#fff;text-decoration:none">About Us</a><a href="/contact-us" style="color:#fff;text-decoration:none">Contact Us</a><a href="/responsible-gaming" style="color:#fff;text-decoration:none">Responsible Gaming</a><a href="/terms-and-conditions" style="color:#fff;text-decoration:none">Terms &amp; Conditions</a><a href="/privacy-policy" style="color:#fff;text-decoration:none">Privacy Policy</a><a href="/disclaimer" style="color:#fff;text-decoration:none">Disclaimer</a><a href="/sitemap" style="color:#fff;text-decoration:none">Sitemap</a></nav></footer>`;

  return `${headerNav}<main style="max-width:1060px;margin:0 auto;padding:32px 20px;font-family:system-ui,sans-serif"><h1 style="font-size:32px;font-weight:700;color:#111827;margin-bottom:12px">${escapeHtml(meta.h1)}</h1><p style="font-size:16px;color:#374151;line-height:1.6">${escapeHtml(meta.intro)}</p>${extra}${sectionsHtml}${homeFaqHtml}</main>${footerNav}`;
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
    if (meta.route === '/guide' || meta.route === '/maanwin-app') {
      schemaGraph.push({
        '@type': 'HowTo',
        '@id': `${canonical}#howto`,
        name:
          meta.route === '/maanwin-app'
            ? 'How to Check an Android APK Safely Before Installing'
            : 'How to Verify a MAANWIN Link, Login Screen & Android APK Safely',
        description: meta.description,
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
        name: 'MAANWIN Game Categories',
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
        name: 'MAANWIN Game Categories',
        itemListElement: GAME_CATEGORY_SCHEMA_ITEMS.map((item, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: item.name,
          url: item.url,
        })),
      });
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
  const title = 'Page Not Found – MAANWIN';
  const desc =
    'The requested page could not be found on maanwin.cv. Return to the MAANWIN homepage or browse the sitemap.';
  const safeTitle = escapeHtml(title);
  const safeDesc = escapeHtml(desc);

  const fallback = `<header style="background:#0B1220;border-bottom:2px solid #FF7A00;padding:16px 24px;color:#fff"><a href="/" style="color:#fff;font-weight:800;font-size:20px;text-decoration:none">Maan.win</a></header><main style="max-width:720px;margin:0 auto;padding:64px 20px;text-align:center;font-family:system-ui,sans-serif"><p style="font-size:14px;font-weight:700;color:#FF7A00;letter-spacing:0.08em">404</p><h1 style="font-size:32px;font-weight:700;color:#111827;margin:12px 0">Page Not Found</h1><p style="font-size:16px;color:#374151;line-height:1.6;margin-bottom:24px">${safeDesc}</p><nav style="display:inline-flex;flex-wrap:wrap;gap:12px;justify-content:center"><a href="/" style="background:#FF7A00;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:700">MAANWIN Home</a><a href="/maanwin-app" style="background:#0F172A;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:600">MAANWIN App</a><a href="/faq" style="background:#0F172A;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:600">FAQ</a><a href="/sitemap" style="background:#0F172A;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:600">Sitemap</a></nav></main>`;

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
      // and JSON-LD schema for Home (dist/index.html), all 11 inner routes, and dist/404.html.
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

          // Pre-render all 11 inner routes
          for (const meta of ROUTE_SEO_META) {
            const targetDir = path.join(distDir, meta.route.replace(/^\//, ''));
            fs.mkdirSync(targetDir, { recursive: true });
            fs.writeFileSync(path.join(targetDir, 'index.html'), buildRouteHtml(baseHtml, meta));
          }

          // Pre-render real 404 page (noindex, follow, no canonical)
          fs.writeFileSync(path.join(distDir, '404.html'), buildNotFoundHtml(baseHtml));
        },
      },
      // Prune unused source uploads (.mp4, Screenshot_*.png, and originals replaced by /assets/opt/*.webp)
      // ONLY from dist/assets/aistudio so public/assets/aistudio stays untouched while keeping deployment lean.
      {
        name: 'prune-unused-dist-aistudio-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) return;
          const distUploadDir = path.resolve(__dirname, 'dist/assets/aistudio');
          if (!fs.existsSync(distUploadDir)) return;
          const keepFiles = new Set(['maanwin-768x768_ba6b2425.jpeg']);
          for (const entry of fs.readdirSync(distUploadDir)) {
            if (!keepFiles.has(entry)) {
              const target = path.join(distUploadDir, entry);
              fs.rmSync(target, { recursive: true, force: true });
            }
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
