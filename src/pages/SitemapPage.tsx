import { Link } from 'react-router-dom';
import { ArrowRight, FileCode2, Globe } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PAGE_SEO } from '../data/seo';

const MAIN_PAGES = [
  { to: '/', label: 'MAANWIN Homepage', desc: 'Complete MAANWIN overview, game categories, WinGo chart, wallet tables, and FAQ.' },
  { to: '/maanwin-app', label: 'MAANWIN App', desc: 'Mobile browser vs Android APK overview, installation steps, and permission safety checks.' },
  { to: '/features', label: 'MAANWIN Game Categories', desc: 'WinGo, K3, 5D, Aviator, Slots, Plinko, Limbo, and Poker categories with reference visuals.' },
  { to: '/guide', label: 'Register, Login & Link Steps', desc: 'Step-by-step login, registration, deposit, withdrawal, and link verification checklist.' },
  { to: '/faq', label: 'Frequently Asked Questions (FAQs)', desc: 'Answers to common questions about MAANWIN, WinGo, login, APK checks, and safety.' },
];

const INFO_LEGAL_PAGES = [
  { to: '/about-us', label: 'About Us', desc: 'How maanwin.cv organizes MAANWIN information and editorial standards.' },
  { to: '/contact-us', label: 'Contact Us', desc: 'Submit content corrections, feedback, or general inquiries.' },
  { to: '/responsible-gaming', label: 'Responsible Gaming', desc: 'Spending limits, 18+ awareness, warning signs, and safe play reminders.' },
  { to: '/terms-and-conditions', label: 'Terms & Conditions', desc: 'Website terms, acceptable use, non-affiliation notice, and liability limits.' },
  { to: '/privacy-policy', label: 'Privacy Policy', desc: 'Minimal logging, local storage usage, and contact form data handling.' },
  { to: '/disclaimer', label: 'Disclaimer', desc: 'Non-affiliation statement, financial risk notice, and third-party brand notice.' },
];

const HOME_ANCHORS = [
  { to: '/#games-hub', label: 'MAANWIN Games Hub' },
  { to: '/#download-app', label: 'Download & Install App' },
  { to: '/#register-login', label: 'Register & Login Reference' },
  { to: '/#how-to-play', label: 'How to Play WinGo & Color Chart' },
  { to: '/#deposit', label: 'Deposit Summary & Methods' },
  { to: '/#withdraw', label: 'Withdraw & Add Bank Account' },
  { to: '/#refer-earn', label: 'Refer & Earn & Agent Salary Table' },
  { to: '/#gift-code', label: 'Gift Code Redemption' },
  { to: '/#link-safety', label: 'Checking a MAANWIN Link Safely' },
  { to: '/#faq-section', label: 'Homepage FAQ Accordion' },
];

export function SitemapPage() {
  return (
    <div className="mx-auto max-w-[960px] px-4 py-10 sm:px-6 lg:px-8 lg:py-12 space-y-10">
      <div>
        <Breadcrumbs items={PAGE_SEO['/sitemap'].breadcrumbs} />
        <h1 className="rounded-lg bg-[#FF7A00] px-5 py-3.5 text-center font-display text-2xl font-extrabold text-white shadow-sm sm:text-3xl">
          MAANWIN Sitemap
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-gray-700 sm:text-base">
          Browse every important page and section on <strong>maanwin.cv</strong> in one organized
          directory. This HTML sitemap helps visitors and search engines discover all MAANWIN
          content quickly.
        </p>
      </div>

      <section className="space-y-4">
        <h2 className="rounded-lg bg-[#0F172A] px-5 py-3 font-display text-xl font-bold text-[#FF9F1C]">
          Core MAANWIN Pages
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {MAIN_PAGES.map((page) => (
            <Link
              key={page.to}
              to={page.to}
              className="group rounded-xl border border-gray-200 bg-white p-5 shadow-xs transition-all hover:border-[#FF7A00] hover:shadow-md"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-base font-bold text-[#0F172A] group-hover:text-[#FF7A00]">
                  {page.label}
                </h3>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#FF7A00]" aria-hidden="true" />
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-gray-600 sm:text-sm">{page.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="rounded-lg bg-[#0F172A] px-5 py-3 font-display text-xl font-bold text-[#FF9F1C]">
          Company, Policy &amp; Safety Pages
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {INFO_LEGAL_PAGES.map((page) => (
            <Link
              key={page.to}
              to={page.to}
              className="group rounded-xl border border-gray-200 bg-[#F8F9FB] p-5 transition-all hover:border-[#FF7A00] hover:bg-white hover:shadow-sm"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-base font-bold text-[#0F172A] group-hover:text-[#FF7A00]">
                  {page.label}
                </h3>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#FF7A00]" aria-hidden="true" />
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-gray-600 sm:text-sm">{page.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-xl font-bold text-[#0F172A]">Homepage Section Links</h2>
        <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 text-sm">
          {HOME_ANCHORS.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 font-medium text-gray-800 hover:border-[#FF7A00] hover:text-[#FF7A00]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF7A00]" aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <a
          href="/sitemap.xml"
          className="flex items-center gap-3 rounded-xl border border-gray-200 bg-[#0F172A] p-5 text-white hover:border-[#FF7A00]"
        >
          <FileCode2 className="h-6 w-6 shrink-0 text-[#FF9F1C]" aria-hidden="true" />
          <div>
            <p className="font-display text-sm font-bold text-[#FF9F1C]">XML Sitemap</p>
            <p className="font-mono text-xs text-gray-300">https://maanwin.cv/sitemap.xml</p>
          </div>
        </a>
        <a
          href="/robots.txt"
          className="flex items-center gap-3 rounded-xl border border-gray-200 bg-[#0F172A] p-5 text-white hover:border-[#FF7A00]"
        >
          <Globe className="h-6 w-6 shrink-0 text-[#FF9F1C]" aria-hidden="true" />
          <div>
            <p className="font-display text-sm font-bold text-[#FF9F1C]">Robots.txt</p>
            <p className="font-mono text-xs text-gray-300">https://maanwin.cv/robots.txt</p>
          </div>
        </a>
      </section>
    </div>
  );
}
