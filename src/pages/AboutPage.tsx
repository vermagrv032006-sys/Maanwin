import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { EDITORIAL_STANDARDS } from '../data/content';
import { PAGE_SEO } from '../data/seo';

export function AboutPage() {
  return (
    <div className="mx-auto max-w-[920px] px-4 py-10 sm:px-6 lg:px-8 lg:py-12 space-y-10">
      <div>
        <Breadcrumbs items={PAGE_SEO['/about-us'].breadcrumbs} />
        <h1 className="rounded-lg bg-[#FF7A00] px-5 py-3.5 text-center font-display text-2xl font-extrabold text-white shadow-sm sm:text-3xl">
          About Us
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-gray-700 sm:text-base">
          <strong>MAANWIN</strong> on <span className="font-mono text-xs font-semibold">maanwin.cv</span>{' '}
          organizes practical visual details around MAANWIN topics—covering game categories, the
          WinGo color chart, mobile browser vs APK considerations, login hygiene, and responsible
          gaming practices in one clean, fast-loading layout.
        </p>
      </div>

      <section className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {EDITORIAL_STANDARDS.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border-t-4 border-[#FF7A00] bg-[#0F172A] p-6 text-white shadow-md"
          >
            <h2 className="font-display text-lg font-bold text-[#FF9F1C]">{item.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-gray-300">{item.detail}</p>
          </div>
        ))}
      </section>

      <section className="rounded-xl border border-gray-200 bg-[#F8F9FB] p-6 space-y-3 text-sm leading-relaxed text-gray-700 sm:text-base">
        <h2 className="font-display text-xl font-bold text-[#0F172A]">Editorial &amp; Transparency Note</h2>
        <p>
          We do not own or operate <span className="font-mono text-sm font-semibold">maanwin.game</span>,
          nor do we distribute third-party APK packages or process deposits and withdrawals. For
          content updates or corrections, reach out on our{' '}
          <Link to="/contact-us" className="font-semibold text-[#FF7A00] hover:underline">
            Contact Us
          </Link>{' '}
          page, or read our{' '}
          <Link to="/disclaimer" className="font-semibold text-[#FF7A00] hover:underline">
            Disclaimer
          </Link>
          ,{' '}
          <Link to="/terms-and-conditions" className="font-semibold text-[#FF7A00] hover:underline">
            Terms &amp; Conditions
          </Link>
          , and{' '}
          <Link to="/responsible-gaming" className="font-semibold text-[#FF7A00] hover:underline">
            Responsible Gaming
          </Link>{' '}
          pages.
        </p>
      </section>
    </div>
  );
}
