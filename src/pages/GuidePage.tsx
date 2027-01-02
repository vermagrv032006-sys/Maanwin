import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ImageLightbox, ScreenshotCard } from '../components/ImageLightbox';
import {
  DEPOSIT_STEPS,
  MAANWIN_ASSETS,
  REGISTER_STEPS,
  RESPONSIBLE_GAMING_RULES,
  SAFETY_CHECKLIST,
  WITHDRAW_STEPS,
} from '../data/content';
import { PAGE_SEO } from '../data/seo';

type ChecklistFilter = 'all' | 'domain' | 'apk' | 'login';

const FILTER_TABS: Array<{ id: ChecklistFilter; label: string }> = [
  { id: 'all', label: 'All Checks' },
  { id: 'domain', label: 'Domain Safety' },
  { id: 'apk', label: 'APK Review' },
  { id: 'login', label: 'Login Hygiene' },
];

export function GuidePage() {
  const [filter, setFilter] = useState<ChecklistFilter>('all');
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    alt: string;
    caption?: string;
  } | null>(null);

  const visibleChecks =
    filter === 'all'
      ? SAFETY_CHECKLIST
      : SAFETY_CHECKLIST.filter((item) => item.category === filter);

  return (
    <div className="mx-auto max-w-[1040px] px-4 py-10 sm:px-6 lg:px-8 lg:py-12 space-y-12">
      <ImageLightbox image={lightboxImage} onClose={() => setLightboxImage(null)} />

      <div>
        <Breadcrumbs items={PAGE_SEO['/guide'].breadcrumbs} />
        <h1 className="rounded-lg bg-[#FF7A00] px-5 py-3.5 text-center font-display text-2xl font-extrabold text-white shadow-sm sm:text-3xl">
          Maanwin Register, Maanwin Login &amp; Wallet Steps
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-gray-700 sm:text-base">
          Visual step-by-step overview of <strong>Maanwin Register</strong>,{' '}
          <strong>Maanwin Login</strong>, <strong>Maanwin APK</strong> checks, Deposit, Withdraw,
          Refer &amp; Earn, and Gift Code screens—paired with a practical verification checklist.
        </p>
      </div>

      {/* App Download Banner */}
      <section className="space-y-4">
        <h2 className="rounded-lg bg-[#0F172A] px-5 py-3 font-display text-xl font-bold text-[#FF9F1C]">
          Download &amp; Install Maanwin App
        </h2>
        <ScreenshotCard
          src={MAANWIN_ASSETS.downloadBanner}
          alt="Download and Install Maanwin App 4-step Android banner"
          caption="4-Step Maanwin APK Download Overview"
          objectFit="contain"
          maxWidthClass="max-w-4xl"
          onZoom={setLightboxImage}
        />
      </section>

      {/* Register & Login */}
      <section className="space-y-5">
        <h2 className="rounded-lg bg-[#0F172A] px-5 py-3 font-display text-xl font-bold text-[#FF9F1C]">
          Register &amp; Login Steps
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 max-w-3xl mx-auto">
          <ScreenshotCard
            src={MAANWIN_ASSETS.register}
            alt="Maanwin Register screen reference"
            caption="Register Screen (Reference)"
            objectFit="contain"
            maxWidthClass="max-w-[290px]"
            onZoom={setLightboxImage}
          />
          <ScreenshotCard
            src={MAANWIN_ASSETS.login}
            alt="Maanwin Login screen reference"
            caption="Login Screen (Reference)"
            objectFit="contain"
            maxWidthClass="max-w-[290px]"
            onZoom={setLightboxImage}
          />
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {REGISTER_STEPS.map((step) => (
            <div key={step.number} className="rounded-xl border border-gray-200 bg-white p-5 shadow-xs">
              <h3 className="font-display text-base font-bold text-[#FF7A00]">
                {step.number}. {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-700">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Deposit & Withdraw */}
      <section className="space-y-5">
        <h2 className="rounded-lg bg-[#0F172A] px-5 py-3 font-display text-xl font-bold text-[#FF9F1C]">
          Deposit &amp; Withdraw Overview
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <ScreenshotCard
            src={MAANWIN_ASSETS.deposit}
            alt="Maanwin deposit screen showing Cash Balance, preset amounts, UPI-QR, Paytm, USDT, and ARPay"
            caption="Deposit"
            objectFit="contain"
            onZoom={setLightboxImage}
          />
          <ScreenshotCard
            src={MAANWIN_ASSETS.paymentQr}
            alt="Maanwin QR payment and UTR transaction reference submission step sample"
            caption="QR & UTR Step"
            objectFit="contain"
            onZoom={setLightboxImage}
          />
          <ScreenshotCard
            src={MAANWIN_ASSETS.addBank}
            alt="Maanwin add bank account modal showing bank selector, name, account number, and IFSC fields"
            caption="Add Bank"
            objectFit="contain"
            onZoom={setLightboxImage}
          />
          <ScreenshotCard
            src={MAANWIN_ASSETS.withdraw}
            alt="Maanwin withdrawal screen showing BankCard, UPI, USDT, ARPay options and daily withdrawal limit"
            caption="Withdraw"
            objectFit="contain"
            onZoom={setLightboxImage}
          />
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {[...DEPOSIT_STEPS.slice(0, 2), ...WITHDRAW_STEPS.slice(0, 2)].map((step, idx) => (
            <div key={idx} className="rounded-xl border border-gray-200 bg-[#F8F9FB] p-5">
              <h3 className="font-display text-base font-bold text-[#FF7A00]">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-gray-700">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Maanwin Link Verification */}
      <section id="link-check" className="scroll-mt-24 space-y-4">
        <h2 className="rounded-lg bg-[#0F172A] px-5 py-3 font-display text-xl font-bold text-[#FF9F1C]">
          Checking a Maanwin Login &amp; Register Link Safely
        </h2>
        <div className="rounded-xl border border-gray-200 bg-[#F8F9FB] p-5 space-y-2.5 text-sm leading-relaxed text-gray-700">
          <p>
            Search results for <strong className="text-gray-900">Maanwin Login</strong> or{' '}
            <strong className="text-gray-900">Maanwin Register</strong> can sometimes surface
            lookalike domains or shortened links. Always inspect every character in the browser
            address bar before opening external portals or entering account information.
          </p>
          <p>
            Read our{' '}
            <Link to="/faq" className="font-semibold text-[#FF7A00] hover:underline">
              Maanwin FAQ
            </Link>{' '}
            for common questions about mirror URLs,{' '}
            <Link to="/features" className="font-semibold text-[#FF7A00] hover:underline">
              Maanwin game categories
            </Link>
            , and our{' '}
            <Link to="/disclaimer" className="font-semibold text-[#FF7A00] hover:underline">
              Disclaimer
            </Link>{' '}
            regarding non-affiliation.
          </p>
        </div>
      </section>

      {/* Filterable Checklist */}
      <section className="space-y-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-display text-2xl font-bold text-[#0F172A]">
            Pre-Use Verification Checklist
          </h2>
          <div
            role="tablist"
            aria-label="Filter checklist items"
            className="inline-flex flex-wrap gap-1 rounded-lg border border-gray-200 bg-[#F3F4F6] p-1"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#FF7A00] text-white shadow-xs'
                      : 'text-gray-700 hover:text-[#0F172A]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="divide-y divide-gray-200 rounded-xl border border-gray-200 bg-white shadow-xs">
          {visibleChecks.map((item) => (
            <div key={item.title} className="p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-base font-bold text-[#0F172A]">{item.title}</h3>
                <span className="text-xs font-semibold capitalize text-[#FF7A00]">
                  {item.category} check
                </span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-gray-700">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="rounded-lg bg-[#FF7A00] px-5 py-3 font-display text-xl font-bold text-white">
          Responsible Gaming Reminders
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {RESPONSIBLE_GAMING_RULES.map((rule) => (
            <div key={rule.title} className="rounded-lg border border-gray-200 bg-[#F8F9FB] p-4">
              <h3 className="font-display text-sm font-bold text-[#0F172A]">{rule.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-gray-700">{rule.description}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-[#0F172A] p-6 text-white">
        <div>
          <h3 className="font-display text-lg font-bold text-white">Explore All Maanwin Games</h3>
          <p className="mt-1 text-sm text-gray-300">
            View WinGo, K3, 5D, Aviator, Plinko, Slots, and browser vs APK comparison.
          </p>
        </div>
        <Link
          to="/features"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#FF7A00] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#E66600] whitespace-nowrap shrink-0"
        >
          <span>View Games</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
