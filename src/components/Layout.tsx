import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, Menu, X } from 'lucide-react';
import { BrandEmblem } from './Graphics';
import { SeoHead } from './SeoHead';

const HEADER_LINKS = [
  { to: '/', label: 'Maanwin', end: true },
  { to: '/maanwin-app', label: 'Maanwin App', end: false },
  { to: '/about-us', label: 'About Us', end: false },
  { to: '/contact-us', label: 'Contact Us', end: false },
  { to: '/responsible-gaming', label: 'Responsible Gaming', end: false },
  { to: '/faq', label: 'FAQ', end: false },
];

const MOBILE_EXTRA_LINKS = [
  { to: '/features', label: 'Game Categories' },
  { to: '/guide', label: 'Login & Wallet Steps' },
  { to: '/terms-and-conditions', label: 'Terms & Conditions' },
  { to: '/privacy-policy', label: 'Privacy Policy' },
  { to: '/disclaimer', label: 'Disclaimer' },
  { to: '/sitemap', label: 'HTML Sitemap' },
];

const FOOTER_LEGAL_LINKS = [
  { to: '/about-us', label: 'About Us' },
  { to: '/contact-us', label: 'Contact Us' },
  { to: '/responsible-gaming', label: 'Responsible Gaming' },
  { to: '/terms-and-conditions', label: 'Terms & Conditions' },
  { to: '/privacy-policy', label: 'Privacy Policy' },
  { to: '/disclaimer', label: 'Disclaimer' },
];

export function Layout({ children }: { children: ReactNode }) {
  const { pathname, hash } = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
    if (hash) {
      const targetId = hash.replace(/^#/, '');
      const timer = window.setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111827]">
      <SeoHead path={pathname} />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#FF7A00] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      {/* Dark navy sticky header with signature orange bottom border */}
      <header className="sticky top-0 z-40 border-b-2 border-[#FF7A00] bg-[#0B1220] text-white shadow-md">
        <div className="mx-auto flex h-16 max-w-[1180px] items-center justify-between gap-3 px-3 sm:gap-5 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-white whitespace-nowrap shrink-0 font-display sm:gap-2.5 sm:text-xl"
          >
            <BrandEmblem className="h-8 w-8 shrink-0 sm:h-9 sm:w-9" />
            <span>
              MAAN<span className="text-[#FF7A00]">WIN</span>
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-5 text-sm font-semibold text-gray-100"
          >
            {HEADER_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `relative py-2 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'text-[#FF9F1C] after:absolute after:inset-x-0 after:bottom-0 after:h-[2.5px] after:bg-[#FF7A00]'
                      : 'text-white hover:text-[#FF9F1C]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0 sm:gap-2.5">
            <button
              type="button"
              onClick={() => {}}
              className="register-cta-sheen group relative inline-flex min-h-[38px] items-center justify-center gap-1.5 overflow-hidden rounded-lg border border-[#FFD166]/60 bg-gradient-to-r from-[#FF5E00] via-[#FF8C1A] to-[#FF5E00] px-3 py-1.5 font-display text-xs font-extrabold tracking-wide text-white transition-transform duration-150 hover:scale-[1.05] active:scale-[0.97] whitespace-nowrap shrink-0 cursor-pointer sm:min-h-[42px] sm:gap-2 sm:px-4 sm:text-sm"
            >
              <span className="relative z-10">Register Now</span>
              <span className="relative z-10 inline-flex h-5 w-5 items-center justify-center rounded-full bg-white text-[#FF5E00] shadow-xs sm:h-6 sm:w-6">
                <ArrowRight
                  className="register-arrow-nudge h-3.5 w-3.5 stroke-[2.75] transition-transform duration-200 group-hover:translate-x-0.5 sm:h-4 sm:w-4"
                  aria-hidden="true"
                />
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white hover:bg-white/10"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            className="border-t border-white/10 bg-[#0F172A] lg:hidden"
          >
            <div className="mx-auto flex max-w-[1160px] flex-col px-4 py-2 sm:px-6">
              {HEADER_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `flex min-h-[44px] items-center border-b border-white/8 text-sm font-semibold ${
                      isActive ? 'text-[#FF9F1C]' : 'text-gray-100 hover:text-[#FF9F1C]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              {MOBILE_EXTRA_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex min-h-[44px] items-center border-b border-white/8 last:border-b-0 text-sm font-semibold ${
                      isActive ? 'text-[#FF9F1C]' : 'text-gray-300 hover:text-[#FF9F1C]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main id="main-content" className="flex-1">
        {children}
      </main>

      {/* Dark navy footer with orange accents */}
      <footer className="border-t-2 border-[#FF7A00] bg-[#0B1220] text-gray-300">
        <div className="mx-auto max-w-[1160px] px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-4 space-y-3">
              <Link
                to="/"
                className="inline-flex items-center gap-2.5 text-xl font-extrabold text-white font-display"
              >
                <BrandEmblem className="h-8 w-8" />
                <span>
                  MAAN<span className="text-[#FF9F1C]">WIN</span>
                </span>
              </Link>
              <p className="max-w-sm text-sm leading-relaxed text-gray-400">
                MAANWIN informational overview on maanwin.cv — covering WinGo, K3, Aviator, App
                overview, Register, Login, Deposit, Withdraw, Refer &amp; Earn, and Gift Code
                references.
              </p>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h2 className="font-display text-sm font-bold text-[#FF9F1C]">MAANWIN Pages</h2>
              <ul className="space-y-2 text-sm">
                <li><Link to="/" className="hover:text-[#FF9F1C]">MAANWIN Homepage</Link></li>
                <li><Link to="/maanwin-app" className="hover:text-[#FF9F1C]">MAANWIN App</Link></li>
                <li><Link to="/features" className="hover:text-[#FF9F1C]">Game Categories</Link></li>
                <li><Link to="/guide" className="hover:text-[#FF9F1C]">Login &amp; Wallet Steps</Link></li>
                <li><Link to="/#how-to-play" className="hover:text-[#FF9F1C]">WinGo Color Chart</Link></li>
                <li><Link to="/#gift-code" className="hover:text-[#FF9F1C]">Gift Code</Link></li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h2 className="font-display text-sm font-bold text-[#FF9F1C]">Info &amp; Policies</h2>
              <ul className="space-y-2 text-sm">
                {FOOTER_LEGAL_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="hover:text-[#FF9F1C]">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-2 space-y-3">
              <h2 className="font-display text-sm font-bold text-[#FF9F1C]">Directory</h2>
              <ul className="space-y-2 text-sm">
                <li><Link to="/faq" className="hover:text-[#FF9F1C]">FAQ</Link></li>
                <li><Link to="/sitemap" className="hover:text-[#FF9F1C]">HTML Sitemap</Link></li>
                <li><a href="/sitemap.xml" className="hover:text-[#FF9F1C]">XML Sitemap</a></li>
                <li><a href="/robots.txt" className="hover:text-[#FF9F1C]">Robots.txt</a></li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-center text-xs text-gray-400 sm:flex-row sm:items-center sm:justify-between sm:text-left">
            <p className="font-semibold text-[#FF9F1C]">
              © 2026 MAANWIN · maanwin.cv
            </p>
            <p>Informational overview · Screenshots shown for reference only · 18+ awareness.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
