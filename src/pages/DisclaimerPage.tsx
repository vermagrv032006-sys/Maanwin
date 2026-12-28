import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PAGE_SEO } from '../data/seo';

export function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-[820px] px-4 py-10 sm:px-6 lg:px-8 lg:py-12 space-y-8">
      <div>
        <Breadcrumbs items={PAGE_SEO['/disclaimer'].breadcrumbs} />
        <h1 className="rounded-lg bg-[#FF7A00] px-5 py-3.5 text-center font-display text-2xl font-extrabold text-white shadow-sm sm:text-3xl">
          Disclaimer
        </h1>
        <p className="mt-3 text-xs text-gray-500">Last Reviewed: December 26, 2026</p>
      </div>

      <article className="space-y-8 text-sm leading-relaxed text-gray-700 sm:text-[15px]">
        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#0F172A]">1. Non-Affiliation Notice</h2>
          <p>
            <span className="font-mono text-xs font-semibold">maanwin.cv</span> is not affiliated
            with, endorsed by, or operated by{' '}
            <span className="font-mono text-xs font-semibold">maanwin.game</span> or any third-party
            gaming operator. All referenced names belong to their respective owners and appear
            solely for informational identification.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#0F172A]">2. No Accounts, APKs, or Payments</h2>
          <p>
            This website does not host real-money games, APK downloads, account login forms,
            registration portals, deposits, bonuses, or withdrawals.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#0F172A]">3. Financial Risk &amp; Local Laws</h2>
          <p>
            Online prediction and quick-play gaming formats carry significant financial risk, and
            profits are never guaranteed. Nothing on this site constitutes financial or legal
            advice. Users must check local laws and age limits (18+) before participating on any
            external platform.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#0F172A]">4. Updates &amp; Corrections</h2>
          <p>
            If you spot outdated or inaccurate details, please reach out via{' '}
            <Link to="/contact-us" className="font-semibold text-[#FF7A00] hover:underline">
              Contact Us
            </Link>
            . Please also review our{' '}
            <Link to="/terms-and-conditions" className="font-semibold text-[#FF7A00] hover:underline">
              Terms &amp; Conditions
            </Link>{' '}
            and{' '}
            <Link to="/responsible-gaming" className="font-semibold text-[#FF7A00] hover:underline">
              Responsible Gaming
            </Link>{' '}
            pages.
          </p>
        </section>
      </article>
    </div>
  );
}
