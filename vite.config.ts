import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';

const SITE_ORIGIN = 'https://maanwin.cv';
const SITE_NAME = 'MAANWIN';
const SITE_LOGO_URL = `${SITE_ORIGIN}/assets/aistudio/maanwin-768x768_ba6b2425.jpeg`;
const LAST_MODIFIED = '2027-01-01';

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
      'MAANWIN (Maanwin) and Maanwin Game refer to mobile-first online gaming categories featuring quick-play formats such as WinGo color prediction, K3, 5D, Aviator, Plinko, Limbo, Slots, Poker, Fishing, and Sports.',
  },
  {
    question: 'What game categories are included in Maanwin Game?',
    answer:
      'Commonly listed Maanwin Game categories include WinGo (30Sec, 1Min, 3Min, 5Min), K3 and 5D draws, Aviator, Slots & Casino, Plinko & Limbo, Poker & Card Games, Fishing, and Sports lobbies.',
  },
  {
    question: 'How does the WinGo color and number chart work?',
    answer:
      'Standard WinGo charts map digits 0 through 9 to three colors: Green corresponds to 1, 3, 7, and 9; Red corresponds to 2, 4, 6, and 8; and Violet corresponds to 0 and 5.',
  },
  {
    question: 'How do Maanwin Register and Maanwin Login work?',
    answer:
      'On external gaming portals, Maanwin Register typically asks for a mobile number, a unique password (8–15 characters), and confirmation, while Maanwin Login uses those saved credentials. Always check the domain name first and never share OTP codes.',
  },
  {
    question: 'What should I verify when opening a Maanwin link?',
    answer:
      'Unfamiliar lookalike domains and shortened URLs often appear in search results or forwards. Inspect every character of the URL, confirm HTTPS, and avoid entering Maanwin Login passwords on untrusted sites.',
  },
  {
    question: 'What should I check before installing a Maanwin APK on Android?',
    answer:
      'An external Maanwin APK file bypasses standard app store checks. Review requested permissions carefully (decline SMS inbox, contacts, or accessibility access), scan the file with a security tool, and turn off "Install from Unknown Sources" afterward.',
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
<figure style="margin:20px 0"><img src="/assets/opt/logo.webp" alt="MAANWIN logo icon" width="512" height="512" style="width:160px;height:160px;border-radius:20px;object-fit:cover" /></figure>
<section style="margin-top:24px"><h2 style="font-size:20px;font-weight:700;color:#FF7A00;margin-bottom:8px">MAANWIN Platform Details</h2><table style="width:100%;border-collapse:collapse;font-size:14px"><tbody><tr><th style="text-align:left;padding:8px;border:1px solid #e5e7eb">Platform Name</th><td style="padding:8px;border:1px solid #e5e7eb">MAANWIN (Maanwin)</td></tr><tr><th style="text-align:left;padding:8px;border:1px solid #e5e7eb">Game Categories</th><td style="padding:8px;border:1px solid #e5e7eb">WinGo, K3, 5D, Aviator, Slots, Plinko, Poker, Fishing, Sports</td></tr><tr><th style="text-align:left;padding:8px;border:1px solid #e5e7eb">Access Options</th><td style="padding:8px;border:1px solid #e5e7eb">Mobile Web Browser &amp; Maanwin APK (Android)</td></tr><tr><th style="text-align:left;padding:8px;border:1px solid #e5e7eb">Account Workflows</th><td style="padding:8px;border:1px solid #e5e7eb">Maanwin Register, Maanwin Login, Password Recovery</td></tr><tr><th style="text-align:left;padding:8px;border:1px solid #e5e7eb">Wallet Sections</th><td style="padding:8px;border:1px solid #e5e7eb">Deposit, Withdraw, Bank Binding, Transaction History</td></tr><tr><th style="text-align:left;padding:8px;border:1px solid #e5e7eb">Domain</th><td style="padding:8px;border:1px solid #e5e7eb">maanwin.cv</td></tr></tbody></table></section>
<section style="margin-top:24px"><h2 style="font-size:20px;font-weight:700;color:#FF7A00;margin-bottom:8px">Maanwin Game, Maanwin APK, Register &amp; Login Screenshots</h2><div style="display:flex;flex-wrap:wrap;gap:12px"><img src="/assets/opt/hub-lottery.webp" alt="Maanwin Game hub showing WinGo and lottery categories" width="687" height="1675" loading="lazy" style="width:180px;height:auto" /><img src="/assets/opt/download-banner.webp" alt="Maanwin APK 4-step Android download and install overview" width="1200" height="600" loading="lazy" style="width:320px;height:auto" /><img src="/assets/opt/register.webp" alt="Maanwin Register screen reference" width="688" height="1140" loading="lazy" style="width:180px;height:auto" /><img src="/assets/opt/login.webp" alt="Maanwin Login screen reference" width="690" height="1141" loading="lazy" style="width:180px;height:auto" /><img src="/assets/opt/wingo-game.webp" alt="Maanwin WinGo 30sec game screen reference" width="768" height="1410" loading="lazy" style="width:180px;height:auto" /></div></section>
<section style="margin-top:24px"><h2 style="font-size:20px;font-weight:700;color:#FF7A00;margin-bottom:8px">MAANWIN Deposit &amp; Withdrawal Summary (Reference Screenshots)</h2><table style="width:100%;border-collapse:collapse;font-size:14px"><thead><tr><th style="text-align:left;padding:8px;border:1px solid #e5e7eb">Action</th><th style="text-align:left;padding:8px;border:1px solid #e5e7eb">Limits Shown</th><th style="text-align:left;padding:8px;border:1px solid #e5e7eb">Methods Shown</th></tr></thead><tbody><tr><td style="padding:8px;border:1px solid #e5e7eb">Deposit</td><td style="padding:8px;border:1px solid #e5e7eb">Min ₹100 · Max ₹50,000</td><td style="padding:8px;border:1px solid #e5e7eb">UPI-QR, Innate UPI-QR, PayTM, USDT, ARPay</td></tr><tr><td style="padding:8px;border:1px solid #e5e7eb">Withdrawal</td><td style="padding:8px;border:1px solid #e5e7eb">Min ₹1,000 · Max ₹1,000,000 (Daily limit: 3)</td><td style="padding:8px;border:1px solid #e5e7eb">BankCard, UPI, USDT, ARPay</td></tr></tbody></table></section>
<section style="margin-top:24px"><h2 style="font-size:20px;font-weight:700;color:#FF7A00;margin-bottom:8px">WinGo Colour &amp; Number Chart</h2><ul><li>Green: 1, 3, 7, 9</li><li>Red: 2, 4, 6, 8</li><li>Violet: 0, 5</li></ul></section>
<section style="margin-top:24px"><h2 style="font-size:20px;font-weight:700;color:#FF7A00;margin-bottom:8px">MAANWIN Agent Daily Salary Reference Table</h2><table style="width:100%;border-collapse:collapse;font-size:14px"><thead><tr><th style="text-align:left;padding:8px;border:1px solid #e5e7eb">Team Members</th><th style="text-align:left;padding:8px;border:1px solid #e5e7eb">Min Team Deposit</th><th style="text-align:left;padding:8px;border:1px solid #e5e7eb">Daily Salary Shown</th></tr></thead><tbody><tr><td style="padding:6px 8px;border:1px solid #e5e7eb">10</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹5,000</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹600</td></tr><tr><td style="padding:6px 8px;border:1px solid #e5e7eb">25</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹10,000</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹1,300</td></tr><tr><td style="padding:6px 8px;border:1px solid #e5e7eb">40</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹20,000</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹2,500</td></tr><tr><td style="padding:6px 8px;border:1px solid #e5e7eb">60</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹35,000</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹4,000</td></tr><tr><td style="padding:6px 8px;border:1px solid #e5e7eb">80</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹60,000</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹6,000</td></tr><tr><td style="padding:6px 8px;border:1px solid #e5e7eb">100</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹80,000</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹8,000</td></tr><tr><td style="padding:6px 8px;border:1px solid #e5e7eb">150</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹1,30,000</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹13,000</td></tr><tr><td style="padding:6px 8px;border:1px solid #e5e7eb">200</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹2,20,000</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹20,000</td></tr><tr><td style="padding:6px 8px;border:1px solid #e5e7eb">500</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹5,00,000</td><td style="padding:6px 8px;border:1px solid #e5e7eb">₹50,000</td></tr></tbody></table></section>
<section style="margin-top:24px"><h2 style="font-size:20px;font-weight:700;color:#FF7A00;margin-bottom:8px">Explore All MAANWIN Pages</h2><ul><li><a href="/maanwin-app">Maanwin APK &amp; App</a></li><li><a href="/features">Maanwin Game Categories</a></li><li><a href="/guide">Maanwin Register &amp; Login Steps</a></li><li><a href="/faq">MAANWIN FAQ</a></li><li><a href="/responsible-gaming">Responsible Gaming</a></li><li><a href="/about-us">About Us</a></li><li><a href="/contact-us">Contact Us</a></li><li><a href="/terms-and-conditions">Terms &amp; Conditions</a></li><li><a href="/privacy-policy">Privacy Policy</a></li><li><a href="/disclaimer">Disclaimer</a></li><li><a href="/sitemap">HTML Sitemap</a></li></ul></section>
`;

const HOME_SSG_META: RouteSeoMeta = {
  route: '/',
  title: 'MAANWIN – Maanwin Game, Register, Login & Maanwin APK',
  description:
    'Explore MAANWIN (Maanwin) and Maanwin Game overview: Maanwin Register, Maanwin Login, Maanwin APK checks, WinGo color chart, deposit and withdrawal steps.',
  h1: 'MAANWIN – Maanwin Game, Register, Login & APK',
  intro:
    'What is MAANWIN? MAANWIN (also searched as Maanwin or Maanwin Game) covers mobile-first gaming categories including WinGo, K3, 5D, Aviator, Plinko, Slots, Poker, Fishing, and Sports, alongside Maanwin Register, Maanwin Login, and Maanwin APK safety steps.',
  sections: [
    {
      heading: 'Maanwin Game Categories',
      text: 'Explore WinGo 30sec, 1Min, 3Min, 5Min, K3, 5D, Aviator, Slots, Plinko, Limbo, Poker, Fishing, and Sports categories.',
    },
    {
      heading: 'Maanwin APK & App Download Overview',
      text: '4-step Android APK installation overview with permission review tips and mobile browser alternatives.',
    },
    {
      heading: 'Maanwin Register, Maanwin Login, Deposit & Withdraw',
      text: 'Reference screenshots and step-by-step details for Maanwin Register, Maanwin Login, Deposit via UPI-QR/Paytm/USDT/ARPay, Add Bank Account, and Withdrawal.',
    },
    {
      heading: 'Checking a Maanwin Login Link Safely',
      text: 'Verify every character of the address bar, watch for unfamiliar lookalike domains, confirm HTTPS, and remember that maanwin.cv is strictly an informational reference site.',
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
      'Learn about MAANWIN (Maanwin) on maanwin.cv, our editorial approach, how screenshots and safety notes are organized, and our transparency notice.',
    h1: 'About Us',
    intro:
      'MAANWIN on maanwin.cv organizes practical visual details around MAANWIN topics—covering game categories, the WinGo color chart, mobile browser vs APK considerations, login hygiene, and responsible gaming practices in one clean, fast-loading layout.',
    sections: [
      {
        heading: 'Complete Visual Overview',
        text: 'Organized screenshots covering Maanwin Game Hub, Maanwin APK, WinGo, Maanwin Register, Maanwin Login, Deposit, Withdraw, Refer & Earn, and Gift Code.',
      },
      {
        heading: 'Clear Section Navigation',
        text: 'Fast mobile-first layout with quick Table of Contents links and tap-to-zoom previews for every screenshot.',
      },
      {
        heading: 'Transparent Reference Notice',
        text: 'Screenshots are shown strictly for visual reference; this site does not collect passwords, bank details, or payments.',
      },
      {
        heading: 'Responsible Play First',
        text: 'Practical spending limits, domain verification habits, and 18+ reminders are included throughout.',
      },
      {
        heading: 'Editorial & Transparency Note',
        text: 'We do not own or operate any third-party gaming portal, nor do we distribute third-party APK packages or process deposits and withdrawals. For content updates or corrections, reach out on our Contact Us page, or read our Disclaimer, Terms & Conditions, and Responsible Gaming pages.',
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
      'Contact the MAANWIN (Maanwin) website team on maanwin.cv to report outdated details, suggest content updates, or send feedback about published pages.',
    h1: 'Contact Us',
    intro:
      'Share corrections, suggest new topics, or ask general questions about the MAANWIN information published on maanwin.cv.',
    sections: [
      {
        heading: 'Important Notice',
        text: 'We cannot assist with account logins, password resets, deposits, or withdrawals on external sites. Never share passwords, OTP codes, or bank details in this form.',
      },
      {
        heading: 'Topics We Accept',
        text: 'Visitors may submit feedback under Content Correction, Game Category Question, General Feedback, or Attribution Inquiry using the interactive form.',
      },
      {
        heading: 'Direct Email',
        text: 'Placeholder: Add your verified contact email address so readers can reach the editorial team directly for corrections or policy questions.',
      },
      {
        heading: 'Before Writing In',
        text: 'Common questions about MAANWIN, Maanwin Game, Maanwin Register, Maanwin Login, Maanwin APK safety checks, and policies are already answered on our FAQ, Terms & Conditions, Privacy Policy, Disclaimer, and Responsible Gaming pages.',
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
      'Read the MAANWIN disclaimer on maanwin.cv clarifying independent informational status, no login or payment services hosted, financial risk, and 18+ rules.',
    h1: 'Disclaimer',
    intro:
      'Non-affiliation notice, financial risk awareness, and 18+ responsible gaming guidelines for MAANWIN on maanwin.cv. Last Reviewed: December 26, 2026.',
    sections: [
      {
        heading: '1. Non-Affiliation Notice',
        text: 'maanwin.cv is not affiliated with, endorsed by, or operated by maanwin.game or any third-party gaming operator. All referenced names belong to their respective owners and appear solely for informational identification.',
      },
      {
        heading: '2. No Accounts, APKs, or Payments',
        text: 'This website does not host real-money games, APK downloads, account login forms, registration portals, deposits, bonuses, or withdrawals.',
      },
      {
        heading: '3. Financial Risk & Local Laws',
        text: 'Online prediction and quick-play gaming formats carry significant financial risk, and profits are never guaranteed. Nothing on this site constitutes financial or legal advice. Users must check local laws and age limits (18+) before participating on any external platform.',
      },
      {
        heading: '4. Updates & Corrections',
        text: 'If you spot outdated or inaccurate details, please reach out via Contact Us. Please also review our Terms & Conditions and Responsible Gaming pages.',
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
      'Review the MAANWIN Terms & Conditions on maanwin.cv covering informational use, acceptable behavior, age eligibility (18+), and liability limits.',
    h1: 'Terms & Conditions',
    intro:
      'Welcome to MAANWIN (maanwin.cv). By accessing or browsing this website, you agree to the terms outlined below. If you do not agree with any part of these terms, please discontinue use of this site. Last Updated: December 27, 2026.',
    sections: [
      {
        heading: '1. Informational Purpose Only',
        text: 'All pages published on maanwin.cv are intended solely for general informational and visual reference regarding MAANWIN topics, game categories, interface layouts, and safety awareness. This website does not operate real-money games, accept bets, host downloadable APK installers, or process financial transactions.',
      },
      {
        heading: '2. Non-Affiliation & Brand Names',
        text: 'We do not claim ownership, endorsement, partnership, or operational control over any external gaming portal or third-party application, including maanwin.game. All product names, game titles, and interface screenshots shown for reference remain the property of their respective owners.',
      },
      {
        heading: '3. Acceptable Use',
        text: 'Visitors agree not to disrupt, scrape maliciously, or compromise site availability or security; not to misrepresent information from this site as official financial, legal, or guaranteed winning advice; and not to submit sensitive credentials, OTP codes, bank account numbers, or passwords through any feedback form.',
      },
      {
        heading: '4. Accuracy of Reference Content',
        text: 'Screens, limits, payment options, and promotional tables shown on this website reflect reference material available at the time of review and may change at any time on external platforms. Visitors should verify live rules, terms, and turnover requirements directly before interacting with any third-party service.',
      },
      {
        heading: '5. Age Eligibility & Legal Compliance',
        text: 'Content discussing prediction or real-money gaming formats is intended strictly for adults aged 18 years and older. Laws governing online gaming vary by country and region. It is each visitor’s sole responsibility to check and follow applicable local laws.',
      },
      {
        heading: '6. External References & Limitation of Liability',
        text: 'We are not responsible for the availability, accuracy, security, payment handling, or privacy practices of external websites or third-party apps. Under no circumstances shall maanwin.cv be liable for any financial loss, account issue, or damages arising from reliance on third-party platforms.',
      },
      {
        heading: '7. Changes & Contact',
        text: 'We may revise these Terms & Conditions periodically as pages evolve. For questions or content correction notices, please visit our Contact Us page or review our Privacy Policy.',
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
    intro:
      'Overview of minimal technical logging, browser-side validation, and local storage usage on MAANWIN (maanwin.cv). Effective Date: December 26, 2026.',
    sections: [
      {
        heading: '1. Information We Do Not Collect',
        text: 'This website does not provide accounts, logins, wallets, deposits, or downloads. We never request or store passwords, OTP codes, ID documents, or bank/payment details.',
      },
      {
        heading: '2. Standard Technical Logs',
        text: 'Our hosting provider may automatically record standard technical request metadata such as browser type, referring page, timestamps, and approximate region to maintain site reliability and security.',
      },
      {
        heading: '3. Contact Form',
        text: 'The form on our Contact Us page validates entries locally in the browser in this default build. If connected to an email provider after deployment, submitted contact details are used solely to reply to your message.',
      },
      {
        heading: '4. Local Storage & Cookies',
        text: 'When you click a star rating on the homepage, your selection is stored locally in your browser using localStorage. We do not use advertising cookies or cross-site tracking pixels.',
      },
      {
        heading: '5. External Links',
        text: 'References to third-party domains are provided strictly for identification. External websites operate under their own privacy policies and terms.',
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
      'Online quick-play and prediction formats commonly associated with MAANWIN—including WinGo, K3, 5D, Aviator, and Slots—carry real financial risk and are never guaranteed sources of income. Responsible gaming means keeping any participation strictly controlled, informed, and limited to adults aged 18+.',
    sections: [
      {
        heading: 'Set a Spending Limit',
        text: 'Decide your maximum budget ahead of time and never use money reserved for bills, food, or savings.',
      },
      {
        heading: 'Manage Your Playing Time',
        text: 'Take regular breaks and avoid continuous fast-timer rounds that interfere with work or rest.',
      },
      {
        heading: 'Play for Entertainment',
        text: 'WinGo, K3, Aviator, and Slots carry real financial risk. Treat them as entertainment, never as guaranteed income.',
      },
      {
        heading: 'Never Chase Losses',
        text: 'If a session goes against you, pause immediately instead of increasing amounts or borrowing funds.',
      },
      {
        heading: 'Common Signs It Is Time to Pause',
        text: 'Watch for spending more time or money than planned, increasing amounts after losses, borrowing money for gaming, feeling stressed or distracted from work/family, or hiding gaming activity from loved ones.',
      },
      {
        heading: '18+ Age Verification & Ignoring Guaranteed Signal Channels',
        text: 'Anyone under 18 must not participate in real-money prediction or wagering services. Check applicable local laws. No Telegram group, paid bot, or prediction chart can guarantee outcomes in chance-based games. Always read turnover and withdrawal rules before any deposit.',
      },
      {
        heading: 'Take Regular Breaks & Seek Support',
        text: 'If gaming stops feeling casual or begins affecting finances or wellbeing, stop immediately and speak with a trusted family member or qualified professional.',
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
    title: 'MAANWIN FAQ – Game, Register, Login & Maanwin APK',
    description:
      'Find answers to common MAANWIN FAQ questions covering Maanwin Game, Maanwin Register, Maanwin Login, Maanwin APK safety checks, WinGo, and wallet menus.',
    h1: 'Frequently Asked Questions',
    intro:
      'Clear answers covering MAANWIN, Maanwin Game, WinGo color charts, Maanwin Register, Maanwin Login, and Maanwin APK safety checks.',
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
    title: 'MAANWIN Sitemap – All Maanwin Pages & Section Links',
    description:
      'Explore the complete MAANWIN HTML sitemap on maanwin.cv with organized links to Maanwin Game, Maanwin Register, Maanwin Login, Maanwin APK, and FAQs.',
    h1: 'MAANWIN Sitemap',
    intro:
      'Browse every important page and section on maanwin.cv in one organized directory. This HTML sitemap helps visitors and search engines discover all MAANWIN content quickly.',
    sections: [
      {
        heading: 'Core MAANWIN Pages',
        text: 'Complete directory covering the MAANWIN Homepage, Maanwin APK & App overview, Maanwin Game Categories (WinGo, K3, 5D, Aviator, Slots, Plinko, Poker), Maanwin Register & Maanwin Login Steps, and FAQs.',
      },
      {
        heading: 'Company, Policy & Safety Pages',
        text: 'Direct links to About Us, Contact Us, Responsible Gaming, Terms & Conditions, Privacy Policy, Disclaimer, XML Sitemap, and Robots.txt.',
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
    title: 'Maanwin APK & App – Download, Install & Safety Check',
    description:
      'Review the Maanwin APK and Maanwin App 4-step Android install overview, permission safety checks, and browser vs APK comparison. No APK files hosted.',
    h1: 'Maanwin APK & Maanwin App Overview',
    intro:
      'Visitors searching for Maanwin APK or Maanwin App often want to see how mobile access works across Android devices and web browsers. This page summarizes the reference APK flow, compares mobile browser vs APK usage, and lists practical Android safety checks. Notice: maanwin.cv does not host, distribute, or provide APK download files.',
    sections: [
      {
        heading: 'Step 1: Confirm the Exact Source Domain',
        text: 'Before downloading any Android package file, inspect every character of the URL in your browser address bar. Avoid shortened links, random Telegram forwards, and unfamiliar lookalike domains.',
      },
      {
        heading: 'Step 2: Note That External APKs Bypass Store Reviews',
        text: 'Files distributed outside Google Play do not receive standard Play Store automated review. Always weigh whether mobile browser access already meets your needs.',
      },
      {
        heading: 'Step 3: Review Requested Permissions Carefully',
        text: 'Decline unnecessary access requests such as SMS inbox, call logs, contacts, microphone, or accessibility services on any casual gaming application.',
      },
      {
        heading: 'Step 4: Turn Off Unknown App Installs Afterward',
        text: 'After checking or installing any external app package, immediately disable "Install unknown apps" in Android Settings for your browser or file manager.',
      },
      {
        heading: 'Mobile Browser vs Android APK Comparison',
        text: 'Installation: Browser opens directly while APK requires manual sideload. Security Sandboxing: Browser is isolated in browser engine while APK runs as native package. Updates: Browser updates automatically on reload while APK requires manual re-download. Compatibility: Browser works on Android, iOS, tablet, and desktop; APK is Android only. Address Bar: Always visible in browser, often hidden inside WebView APK wrappers.',
      },
    ],
    ogType: 'article',
    schemaType: 'TechArticle',
    breadcrumbs: [
      { name: 'MAANWIN', path: '/' },
      { name: 'Maanwin APK', path: '/maanwin-app' },
    ],
  },
  {
    route: '/guide',
    title: 'Maanwin Register & Maanwin Login – Wallet & Link Steps',
    description:
      'Step-by-step Maanwin Register and Maanwin Login overview covering account fields, deposit, withdrawal, bank binding, APK checks, and link safety.',
    h1: 'Maanwin Register, Maanwin Login & Wallet Steps',
    intro:
      'Visual step-by-step overview of Maanwin Register, Maanwin Login, Maanwin APK checks, Deposit, Withdraw, Refer & Earn, and Gift Code screens—paired with a practical verification checklist.',
    sections: [
      {
        heading: 'Maanwin Register & Maanwin Login Steps',
        text: '1. Open the Maanwin Register screen after checking the exact domain spelling. 2. Enter a mobile number and a unique 8–15 character alphanumeric password not reused on email, UPI, or banking apps. 3. Confirm password and review terms carefully. 4. Use Maanwin Login with your saved password and protect SMS OTP codes at all times.',
      },
      {
        heading: 'Deposit & Withdraw Overview',
        text: 'Open the Deposit tab to review Cash Balance, minimum/maximum limits, and payment options (UPI-QR, Paytm, USDT, ARPay). Never reuse saved QR codes and keep the UTR reference number. For withdrawals, verify bank name, account number, and IFSC code carefully before checking daily limits and turnover rules.',
      },
      {
        heading: 'Checking a Maanwin Login & Register Link Safely',
        text: 'Search results for Maanwin Login or Maanwin Register can sometimes surface lookalike domains or shortened links. Always inspect every character in the browser address bar before opening external portals or entering account information.',
      },
      {
        heading: 'Pre-Use Verification Checklist',
        text: 'Verify exact domain spelling; check bonus and turnover conditions; audit Android APK permissions before installing; disable Install Unknown Apps afterward; use a separate unique password; and avoid paid prediction or guaranteed signal groups.',
      },
      {
        heading: 'Responsible Gaming Reminders',
        text: 'Set a spending limit ahead of time, manage playing time with regular breaks, treat games strictly as entertainment with real financial risk, and never chase losses.',
      },
    ],
    ogType: 'article',
    schemaType: 'TechArticle',
    breadcrumbs: [
      { name: 'MAANWIN', path: '/' },
      { name: 'Maanwin Register & Login', path: '/guide' },
    ],
  },
  {
    route: '/features',
    title: 'Maanwin Game – WinGo, K3, Aviator, Slots & Color Chart',
    description:
      'Explore Maanwin Game categories including WinGo, K3, 5D, Aviator, Slots, Plinko, and Poker alongside the WinGo color chart and browser vs APK table.',
    h1: 'Maanwin Game Categories & WinGo Chart',
    intro:
      'Explore Maanwin Game categories including WinGo, K3, 5D, Aviator, Slots, Plinko, Limbo, and Poker alongside hub screenshots, the WinGo color chart, and browser vs Maanwin APK comparison.',
    sections: [
      {
        heading: 'WinGo & Colour Prediction (30Sec, 1Min, 3Min, 5Min)',
        text: 'Timer-based color and digit rounds pairing numbers 0–9 with Green, Red, and Violet plus Big/Small choices.',
      },
      {
        heading: 'Slots & Casino Games',
        text: 'Classic slot titles and digital casino lobbies tailored for mobile screens.',
      },
      {
        heading: 'Plinko & Limbo',
        text: 'Simple tap-and-drop multipliers featuring clean rules and fast round cycles.',
      },
      {
        heading: 'Poker & Card Games',
        text: 'Card-based rooms offering familiar hand formats and compact portrait layouts.',
      },
      {
        heading: 'Aviator & Crash Games',
        text: 'Fast crash-style titles such as Aviator where results vary randomly every round.',
      },
      {
        heading: 'K3 & 5D Lottery Draws',
        text: 'Scheduled draw formats centered on dice totals and numbered combinations across 1Min and 3Min timers.',
      },
      {
        heading: 'WinGo Colour & Number Reference Chart',
        text: 'Green corresponds to odd digits 1, 3, 7, 9. Red corresponds to even digits 2, 4, 6, 8. Violet corresponds to boundary digits 0, 5.',
      },
      {
        heading: 'Web Browser vs Android APK Comparison',
        text: 'Compare installation requirements (direct browser vs manual sideload), security sandboxing (isolated engine vs native package), updates (automatic vs manual), compatibility (all devices vs Android only), and address bar visibility.',
      },
    ],
    ogType: 'article',
    schemaType: 'TechArticle',
    breadcrumbs: [
      { name: 'MAANWIN', path: '/' },
      { name: 'Maanwin Game', path: '/features' },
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

  const sitemapLinksHtml =
    meta.route === '/sitemap'
      ? `<section style="margin-top:24px"><h2 style="font-size:20px;font-weight:700;color:#FF7A00;margin-bottom:8px">All MAANWIN Pages</h2><ul><li><a href="/">MAANWIN Homepage</a> – Complete overview, game categories, WinGo chart, wallet tables, and FAQ.</li><li><a href="/maanwin-app">MAANWIN App</a> – Mobile browser vs Android APK overview and permission safety checks.</li><li><a href="/features">MAANWIN Game Categories</a> – WinGo, K3, 5D, Aviator, Slots, Plinko, Limbo, and Poker.</li><li><a href="/guide">Register, Login &amp; Link Steps</a> – Step-by-step login, registration, deposit, withdrawal, and link checks.</li><li><a href="/faq">MAANWIN FAQ</a> – Answers to common MAANWIN, WinGo, login, and APK questions.</li><li><a href="/about-us">About Us</a> – Editorial standards and transparency notice.</li><li><a href="/contact-us">Contact Us</a> – Submit corrections or feedback.</li><li><a href="/responsible-gaming">Responsible Gaming</a> – Spending limits, warning signs, and 18+ awareness.</li><li><a href="/terms-and-conditions">Terms &amp; Conditions</a> – Website usage policy and liability limits.</li><li><a href="/privacy-policy">Privacy Policy</a> – Minimal logs and local storage practices.</li><li><a href="/disclaimer">Disclaimer</a> – Non-affiliation and financial risk notices.</li></ul></section><section style="margin-top:20px"><h2 style="font-size:18px;font-weight:700;color:#0F172A;margin-bottom:6px">Homepage Section Anchors</h2><ul><li><a href="/#games-hub">MAANWIN Games Hub</a></li><li><a href="/#download-app">Download &amp; Install App</a></li><li><a href="/#register-login">Register &amp; Login Reference</a></li><li><a href="/#how-to-play">How to Play WinGo &amp; Color Chart</a></li><li><a href="/#deposit">Deposit Summary &amp; Methods</a></li><li><a href="/#withdraw">Withdraw &amp; Add Bank Account</a></li><li><a href="/#refer-earn">Refer &amp; Earn &amp; Agent Salary Table</a></li><li><a href="/#gift-code">Gift Code Redemption</a></li><li><a href="/#link-safety">Checking a MAANWIN Link Safely</a></li><li><a href="/#faq-section">Homepage FAQ Accordion</a></li></ul><p style="margin-top:12px"><a href="/sitemap.xml">XML Sitemap</a> · <a href="/robots.txt">Robots.txt</a></p></section>`
      : '';

  const routeVisualsHtml =
    meta.route === '/maanwin-app'
      ? `<figure style="margin:20px 0"><img src="/assets/opt/download-banner.webp" alt="Maanwin APK 4-step Android install overview banner" width="1200" height="600" loading="lazy" style="max-width:100%;height:auto" /></figure>`
      : meta.route === '/guide'
      ? `<div style="display:flex;flex-wrap:wrap;gap:12px;margin:20px 0"><img src="/assets/opt/register.webp" alt="Maanwin Register screen reference" width="688" height="1140" loading="lazy" style="width:180px;height:auto" /><img src="/assets/opt/login.webp" alt="Maanwin Login screen reference" width="690" height="1141" loading="lazy" style="width:180px;height:auto" /><img src="/assets/opt/deposit.webp" alt="Maanwin Deposit screen reference" width="684" height="1054" loading="lazy" style="width:180px;height:auto" /><img src="/assets/opt/withdraw.webp" alt="Maanwin Withdrawal screen reference" width="684" height="1351" loading="lazy" style="width:180px;height:auto" /></div>`
      : meta.route === '/features'
      ? `<div style="display:flex;flex-wrap:wrap;gap:12px;margin:20px 0"><img src="/assets/opt/hub-lottery.webp" alt="Maanwin Game hub showing WinGo and lottery categories" width="687" height="1675" loading="lazy" style="width:180px;height:auto" /><img src="/assets/opt/hub-featured.webp" alt="Maanwin Game featured lobby categories" width="636" height="1536" loading="lazy" style="width:180px;height:auto" /><img src="/assets/opt/wingo-game.webp" alt="Maanwin WinGo 30sec color prediction screen" width="768" height="1410" loading="lazy" style="width:180px;height:auto" /></div>`
      : '';

  const extra = meta.route === '/' ? HOME_SSG_EXTRA_HTML : sitemapLinksHtml + routeVisualsHtml;

  const headerNav = `<header style="background:#0B1220;border-bottom:2px solid #FF7A00;padding:16px 24px;color:#fff;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px"><div><a href="/" style="color:#fff;font-weight:800;font-size:20px;text-decoration:none">MAAN<span style="color:#FF7A00">WIN</span></a> <nav style="display:inline-flex;flex-wrap:wrap;gap:14px;margin-left:16px"><a href="/" style="color:#FF9F1C;text-decoration:none">Maanwin</a><a href="/maanwin-app" style="color:#fff;text-decoration:none">Maanwin App</a><a href="/about-us" style="color:#fff;text-decoration:none">About Us</a><a href="/contact-us" style="color:#fff;text-decoration:none">Contact Us</a><a href="/responsible-gaming" style="color:#fff;text-decoration:none">Responsible Gaming</a><a href="/faq" style="color:#fff;text-decoration:none">FAQ</a><a href="/sitemap" style="color:#fff;text-decoration:none">Sitemap</a></nav></div><button type="button" style="background:#FF7A00;color:#fff;font-weight:800;border:none;border-radius:8px;padding:8px 16px">Register Now &rarr;</button></header>`;

  const footerNav = `<footer style="background:#0B1220;border-top:2px solid #FF7A00;padding:24px;margin-top:40px;color:#d1d5db;font-size:13px"><nav style="display:flex;flex-wrap:wrap;gap:14px;max-width:1060px;margin:0 auto"><a href="/" style="color:#FF9F1C;text-decoration:none">MAANWIN</a><a href="/maanwin-app" style="color:#fff;text-decoration:none">Maanwin APK</a><a href="/features" style="color:#fff;text-decoration:none">Maanwin Game</a><a href="/guide" style="color:#fff;text-decoration:none">Register &amp; Login</a><a href="/faq" style="color:#fff;text-decoration:none">FAQ</a><a href="/about-us" style="color:#fff;text-decoration:none">About Us</a><a href="/contact-us" style="color:#fff;text-decoration:none">Contact Us</a><a href="/responsible-gaming" style="color:#fff;text-decoration:none">Responsible Gaming</a><a href="/terms-and-conditions" style="color:#fff;text-decoration:none">Terms &amp; Conditions</a><a href="/privacy-policy" style="color:#fff;text-decoration:none">Privacy Policy</a><a href="/disclaimer" style="color:#fff;text-decoration:none">Disclaimer</a><a href="/sitemap" style="color:#fff;text-decoration:none">Sitemap</a></nav></footer>`;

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
      alternateName: ['Maanwin', 'Maanwin Game', 'Maanwin Register', 'Maanwin Login', 'Maanwin APK'],
      description:
        'Informational overview of MAANWIN (Maanwin), Maanwin Game, Maanwin Register, Maanwin Login, Maanwin APK safety checks, and WinGo.',
      inLanguage: 'en',
    },
    {
      '@type': 'Organization',
      '@id': `${SITE_ORIGIN}/#organization`,
      name: SITE_NAME,
      alternateName: ['Maanwin', 'Maanwin Game', 'Maanwin Register', 'Maanwin Login', 'Maanwin APK'],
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
            ? 'How to Check Maanwin APK Safely Before Installing'
            : 'How to Verify Maanwin Register, Maanwin Login & Maanwin APK Safely',
        description: meta.description,
        step: [
          {
            '@type': 'HowToStep',
            position: 1,
            name: 'Verify the exact domain spelling',
            text: 'Inspect every character in the address bar and watch for unfamiliar lookalike domains or shortened redirect links.',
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
    .replace(/<div\s+id=["']root["']\s*>\s*<\/div>/i, ssgRoot);
}

function buildNotFoundHtml(baseHtml: string): string {
  const title = 'Page Not Found – MAANWIN';
  const desc =
    'The requested page could not be found on maanwin.cv. Return to the MAANWIN homepage or browse the sitemap.';
  const safeTitle = escapeHtml(title);
  const safeDesc = escapeHtml(desc);

  const fallback = `<header style="background:#0B1220;border-bottom:2px solid #FF7A00;padding:16px 24px;color:#fff"><a href="/" style="color:#fff;font-weight:800;font-size:20px;text-decoration:none">MAAN<span style="color:#FF7A00">WIN</span></a></header><main style="max-width:720px;margin:0 auto;padding:64px 20px;text-align:center;font-family:system-ui,sans-serif"><p style="font-size:14px;font-weight:700;color:#FF7A00;letter-spacing:0.08em">404</p><h1 style="font-size:32px;font-weight:700;color:#111827;margin:12px 0">Page Not Found</h1><p style="font-size:16px;color:#374151;line-height:1.6;margin-bottom:24px">${safeDesc}</p><nav style="display:inline-flex;flex-wrap:wrap;gap:12px;justify-content:center"><a href="/" style="background:#FF7A00;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:700">MAANWIN Home</a><a href="/maanwin-app" style="background:#0F172A;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:600">Maanwin APK</a><a href="/faq" style="background:#0F172A;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:600">FAQ</a><a href="/sitemap" style="background:#0F172A;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:600">Sitemap</a></nav></main>`;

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
    .replace(/<div\s+id=["']root["']\s*>\s*<\/div>/i, `<div id="root">${fallback}</div>`);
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
