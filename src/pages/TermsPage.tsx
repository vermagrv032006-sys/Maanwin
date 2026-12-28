import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PAGE_SEO } from '../data/seo';

export function TermsPage() {
  return (
    <div className="mx-auto max-w-[860px] px-4 py-10 sm:px-6 lg:px-8 lg:py-12 space-y-8">
      <div>
        <Breadcrumbs items={PAGE_SEO['/terms-and-conditions'].breadcrumbs} />
        <h1 className="rounded-lg bg-[#FF7A00] px-5 py-3.5 text-center font-display text-2xl font-extrabold text-white shadow-sm sm:text-3xl">
          Terms &amp; Conditions
        </h1>
        <p className="mt-3 text-xs text-gray-500">Last Updated: December 27, 2026</p>
        <p className="mt-4 text-sm leading-relaxed text-gray-700 sm:text-base">
          Welcome to <strong>MAANWIN</strong> (<span className="font-mono text-xs font-semibold">maanwin.cv</span>).
          By accessing or browsing this website, you agree to the terms outlined below. If you do
          not agree with any part of these terms, please discontinue use of this site.
        </p>
      </div>

      <article className="space-y-8 text-sm leading-relaxed text-gray-700 sm:text-[15px]">
        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#0F172A]">1. Informational Purpose Only</h2>
          <p>
            All pages published on <span className="font-mono text-xs font-semibold">maanwin.cv</span>{' '}
            are intended solely for general informational and visual reference regarding MAANWIN
            topics, game categories, interface layouts, and safety awareness. This website does not
            operate real-money games, accept bets, host downloadable APK installers, or process
            financial transactions.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#0F172A]">2. Non-Affiliation &amp; Brand Names</h2>
          <p>
            We do not claim ownership, endorsement, partnership, or operational control over any
            external gaming portal or third-party application, including{' '}
            <span className="font-mono text-xs font-semibold">maanwin.game</span>. All product
            names, game titles, and interface screenshots shown for reference remain the property
            of their respective owners. Please review our{' '}
            <Link to="/disclaimer" className="font-semibold text-[#FF7A00] hover:underline">
              Disclaimer
            </Link>{' '}
            for complete details.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#0F172A]">3. Acceptable Use</h2>
          <p>When using this website, visitors agree not to:</p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Attempt to disrupt, scrape maliciously, or compromise site availability or security.</li>
            <li>Misrepresent information from this site as official financial, legal, or guaranteed winning advice.</li>
            <li>Submit sensitive credentials, OTP codes, bank account numbers, or passwords through any feedback form.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#0F172A]">4. Accuracy of Reference Content</h2>
          <p>
            Screens, limits, payment options, and promotional tables shown on this website reflect
            reference material available at the time of review and may change at any time on
            external platforms. Visitors should verify live rules, terms, and turnover requirements
            directly before interacting with any third-party service.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#0F172A]">5. Age Eligibility &amp; Legal Compliance</h2>
          <p>
            Content discussing prediction or real-money gaming formats is intended strictly for
            adults aged <strong>18 years and older</strong>. Laws governing online gaming vary by
            country and region. It is each visitor&rsquo;s sole responsibility to check and follow
            applicable local laws. See our{' '}
            <Link to="/responsible-gaming" className="font-semibold text-[#FF7A00] hover:underline">
              Responsible Gaming
            </Link>{' '}
            page for awareness resources.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#0F172A]">6. External References &amp; Limitation of Liability</h2>
          <p>
            We are not responsible for the availability, accuracy, security, payment handling, or
            privacy practices of external websites or third-party apps. Under no circumstances shall{' '}
            <span className="font-mono text-xs font-semibold">maanwin.cv</span> be liable for any
            financial loss, account issue, or damages arising from reliance on third-party
            platforms.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#0F172A]">7. Changes &amp; Contact</h2>
          <p>
            We may revise these Terms &amp; Conditions periodically as pages evolve. For questions
            or content correction notices, please visit our{' '}
            <Link to="/contact-us" className="font-semibold text-[#FF7A00] hover:underline">
              Contact Us
            </Link>{' '}
            page or review our{' '}
            <Link to="/privacy-policy" className="font-semibold text-[#FF7A00] hover:underline">
              Privacy Policy
            </Link>
            .
          </p>
        </section>
      </article>
    </div>
  );
}
