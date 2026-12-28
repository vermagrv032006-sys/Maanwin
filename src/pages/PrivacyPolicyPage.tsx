import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PAGE_SEO } from '../data/seo';

export function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-[820px] px-4 py-10 sm:px-6 lg:px-8 lg:py-12 space-y-8">
      <div>
        <Breadcrumbs items={PAGE_SEO['/privacy-policy'].breadcrumbs} />
        <h1 className="rounded-lg bg-[#FF7A00] px-5 py-3.5 text-center font-display text-2xl font-extrabold text-white shadow-sm sm:text-3xl">
          Privacy Policy
        </h1>
        <p className="mt-3 text-xs text-gray-500">Effective Date: December 26, 2026</p>
      </div>

      <article className="space-y-8 text-sm leading-relaxed text-gray-700 sm:text-[15px]">
        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#0F172A]">1. Information We Do Not Collect</h2>
          <p>
            This website does not provide accounts, logins, wallets, deposits, or downloads. We
            never request or store passwords, OTP codes, ID documents, or bank/payment details.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#0F172A]">2. Standard Technical Logs</h2>
          <p>
            Our hosting provider may automatically record standard technical request metadata such
            as browser type, referring page, timestamps, and approximate region to maintain site
            reliability and security.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#0F172A]">3. Contact Form</h2>
          <p>
            The form on our{' '}
            <Link to="/contact-us" className="font-semibold text-[#FF7A00] hover:underline">
              Contact Us
            </Link>{' '}
            page validates entries locally in the browser in this default build. If connected to
            an email provider after deployment, submitted contact details are used solely to reply
            to your message.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#0F172A]">4. Local Storage &amp; Cookies</h2>
          <p>
            When you click a star rating on the homepage, your selection is stored locally in your
            browser using <span className="font-mono text-xs">localStorage</span>. We do not use
            advertising cookies or cross-site tracking pixels.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#0F172A]">5. External Links</h2>
          <p>
            References to third-party domains are provided strictly for identification. External
            websites operate under their own privacy policies and terms.
          </p>
        </section>
      </article>
    </div>
  );
}
