import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BrandEmblem } from './Graphics';
import { SeoHead } from './SeoHead';

const HEADER_LINKS = [
  { to: '/', label: 'Maanwin Game', end: true },
  { to: '/about', label: 'About Us', end: false },
  { to: '/contact', label: 'Contact Us', end: false },
  { to: '/privacy-policy', label: 'Privacy Policy', end: false },
];

const MOBILE_EXTRA_LINKS = [
  { to: '/features', label: 'Maanwin Games' },
  { to: '/guide', label: 'Register, Login & APK' },
  { to: '/faq', label: 'FAQ' },
  { to: '/disclaimer', label: 'Disclaimer' },
];

const FOOTER_LEGAL_LINKS = [
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact Us' },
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
        <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="flex items-center gap-2.5 text-xl font-extrabold tracking-tight text-white whitespace-nowrap shrink-0 font-display"
          >
            <BrandEmblem className="h-9 w-9 shrink-0" />
            <span>
              Maan<span className="text-[#FF7A00]">.win</span>
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-semibold text-gray-100"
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
            <Link
              to="/#responsible-gaming"
              className="relative py-2 text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#FF9F1C]"
            >
              Responsible Gaming
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-lg border border-white/15 text-white hover:bg-white/10"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            className="border-t border-white/10 bg-[#0F172A] md:hidden"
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
              <Link
                to="/#responsible-gaming"
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center border-b border-white/8 text-sm font-semibold text-gray-100 hover:text-[#FF9F1C]"
              >
                Responsible Gaming
              </Link>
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
            <div className="md:col-span-5 space-y-3">
              <Link
                to="/"
                className="inline-flex items-center gap-2.5 text-xl font-extrabold text-white font-display"
              >
                <BrandEmblem className="h-8 w-8" />
                <span>
                  Maan<span className="text-[#FF9F1C]">.win</span>
                </span>
              </Link>
              <p className="max-w-sm text-sm leading-relaxed text-gray-400">
                Complete visual overview of Maanwin — covering Register, Login, Download App,
                WinGo Game, Deposit, Withdraw, Refer &amp; Earn, Agent Salary, and Gift Code
                sections.
              </p>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h2 className="font-display text-sm font-bold text-[#FF9F1C]">Sections</h2>
              <ul className="space-y-2 text-sm">
                <li><Link to="/features" className="hover:text-[#FF9F1C]">Maanwin Games &amp; Categories</Link></li>
                <li><Link to="/guide" className="hover:text-[#FF9F1C]">Register, Login &amp; APK</Link></li>
                <li><Link to="/#how-to-play" className="hover:text-[#FF9F1C]">How to Play WinGo</Link></li>
                <li><Link to="/#deposit" className="hover:text-[#FF9F1C]">Deposit &amp; Withdraw</Link></li>
                <li><Link to="/#gift-code" className="hover:text-[#FF9F1C]">Gift Code</Link></li>
              </ul>
            </div>

            <div className="md:col-span-2 space-y-3">
              <h2 className="font-display text-sm font-bold text-[#FF9F1C]">Pages</h2>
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
              <h2 className="font-display text-sm font-bold text-[#FF9F1C]">Index</h2>
              <ul className="space-y-2 text-sm">
                <li><Link to="/faq" className="hover:text-[#FF9F1C]">FAQ</Link></li>
                <li><a href="/sitemap.xml" className="hover:text-[#FF9F1C]">XML Sitemap</a></li>
                <li><a href="/robots.txt" className="hover:text-[#FF9F1C]">Robots.txt</a></li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-center text-xs text-gray-400 sm:flex-row sm:items-center sm:justify-between sm:text-left">
            <p className="font-semibold text-[#FF9F1C]">
              © 2026 Maanwin · maanwin.cv
            </p>
            <p>Informational overview · Screenshots shown for reference only · 18+ awareness.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
