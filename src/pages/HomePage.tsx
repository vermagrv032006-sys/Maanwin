import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, ChevronUp, List, Star } from 'lucide-react';
import { CategoryIconBadge, HeroAppBadge } from '../components/Graphics';
import { ImageLightbox, ScreenshotCard } from '../components/ImageLightbox';
import {
  AGENT_SALARY_TIERS,
  DEPOSIT_STEPS,
  GAME_CATEGORIES,
  HOME_TOC,
  HOW_TO_PLAY_STEPS,
  LINK_CHECK_POINTS,
  MAANWIN_ASSETS,
  PLATFORM_SPECS,
  REGISTER_STEPS,
  RESPONSIBLE_GAMING_RULES,
  WALLET_LIMITS_COMPARISON,
  WINGO_COLOR_CHART,
  WITHDRAW_STEPS,
} from '../data/content';
import { FAQ_SCHEMA_ITEMS } from '../data/seo';

function SectionOrangeBar({ id, title }: { id?: string; title: string }) {
  return (
    <h2
      id={id}
      className="scroll-mt-24 rounded-lg bg-[#FF7A00] px-5 py-3 text-center font-display text-xl font-extrabold text-white shadow-sm sm:text-2xl"
    >
      {title}
    </h2>
  );
}

const QUICK_JUMP_ITEMS = [
  { label: 'Games Hub', href: '#games-hub' },
  { label: 'Download App', href: '#download-app' },
  { label: 'Register & Login', href: '#register-login' },
  { label: 'How to Play', href: '#how-to-play' },
  { label: 'Deposit', href: '#deposit' },
  { label: 'Withdraw', href: '#withdraw' },
  { label: 'Refer & Earn', href: '#refer-earn' },
  { label: 'Gift Code', href: '#gift-code' },
  { label: 'FAQ', href: '#faq-section' },
];

const RATING_STORAGE_KEY = 'maanwin_page_rating';

export function HomePage() {
  const [tocOpen, setTocOpen] = useState(true);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [rating, setRating] = useState<number>(0);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    alt: string;
    caption?: string;
  } | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(RATING_STORAGE_KEY);
      if (saved) {
        const parsed = Number(saved);
        if (parsed >= 1 && parsed <= 5) setRating(parsed);
      }
    } catch {
      // Ignore restricted storage errors
    }
  }, []);

  const handleRate = (value: number) => {
    setRating(value);
    try {
      localStorage.setItem(RATING_STORAGE_KEY, String(value));
    } catch {
      // Ignore storage write errors
    }
  };

  return (
    <div className="bg-white">
      <ImageLightbox image={lightboxImage} onClose={() => setLightboxImage(null)} />

      <div className="mx-auto max-w-[1060px] px-4 py-8 sm:px-6 lg:px-8 lg:py-10 space-y-14">
        {/* 1. Hero Opening: Focused cleanly on MAANWIN & exact core keywords */}
        <section id="overview" className="scroll-mt-24 space-y-6">
          <h1 className="font-display text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
            MAANWIN – Maanwin Game, Register, Login &amp; APK
          </h1>

          <div className="space-y-4 text-sm leading-relaxed text-gray-800 sm:text-[15.5px]">
            <p>
              <strong className="font-bold text-[#FF7A00]">What is MAANWIN?</strong>{' '}
              <strong className="font-bold text-[#111827]">MAANWIN</strong> (also searched as{' '}
              <strong className="font-semibold text-[#111827]">Maanwin</strong> or{' '}
              <strong className="font-semibold text-[#111827]">Maanwin Game</strong>) covers
              mobile-first online gaming categories including{' '}
              <strong className="font-semibold text-[#111827]">
                WinGo, K3, 5D, Aviator, Plinko, Slots, Poker, Fishing, and Sports
              </strong>
              .
            </p>
            <p>
              On <span className="font-mono text-sm font-semibold">maanwin.cv</span>, you can check
              clear visual references for{' '}
              <strong className="font-semibold text-[#111827]">Maanwin Register</strong>,{' '}
              <strong className="font-bold text-[#FF7A00]">Maanwin Login</strong>,{' '}
              <strong className="font-semibold text-[#111827]">
                Maanwin APK safety, WinGo color chart, Deposit, Withdraw, Gift Codes, and Refer
                &amp; Earn
              </strong>
              —all organized in one fast, mobile-friendly page.
            </p>
          </div>

          {/* Signature dark-navy-to-orange gradient banner bar */}
          <div className="rounded-xl bg-gradient-to-r from-[#0B1220] via-[#4A2206] to-[#FF7A00] px-5 py-4 text-center font-display text-lg font-extrabold text-white shadow-md sm:text-2xl">
            MAANWIN · Maanwin Game · Maanwin APK
          </div>

          <div className="flex flex-col items-center gap-5 pt-2">
            <HeroAppBadge />
            <button
              type="button"
              onClick={() => {}}
              className="register-cta-sheen group relative inline-flex min-h-[56px] min-w-[248px] items-center justify-center gap-3 overflow-hidden rounded-xl border border-[#FFD166]/70 bg-gradient-to-r from-[#FF5E00] via-[#FF8C1A] to-[#FF5E00] px-8 py-3 font-display text-lg font-extrabold tracking-wide text-white transition-transform duration-150 hover:scale-[1.05] active:scale-[0.97] whitespace-nowrap shrink-0 cursor-pointer sm:text-xl"
            >
              <span className="relative z-10">Register Now</span>
              <span className="relative z-10 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#FF5E00] shadow-sm">
                <ArrowRight
                  className="register-arrow-nudge h-5 w-5 stroke-[2.75] transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </button>
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {QUICK_JUMP_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="inline-flex min-h-[38px] items-center justify-center rounded-lg border border-gray-300 bg-[#F8F9FB] px-3.5 py-1.5 text-xs font-bold text-[#0F172A] transition-colors hover:border-[#FF7A00] hover:bg-[#FF7A00] hover:text-white whitespace-nowrap shrink-0"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 2. Feature / Details Table */}
        <section id="details-table" className="scroll-mt-24">
          <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
            <table className="w-full min-w-[420px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-[#0F172A] text-[#FF9F1C]">
                  <th
                    scope="col"
                    className="w-1/2 px-5 py-3.5 text-center font-display text-sm font-bold"
                  >
                    Feature
                  </th>
                  <th
                    scope="col"
                    className="w-1/2 border-l border-white/10 px-5 py-3.5 text-center font-display text-sm font-bold"
                  >
                    Details
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {PLATFORM_SPECS.map((row) => (
                  <tr key={row.feature} className="transition-colors hover:bg-[#FFF7ED]/60">
                    <td className="px-5 py-3 text-center font-semibold text-gray-800">
                      {row.feature}
                    </td>
                    <td className="border-l border-gray-200 px-5 py-3 text-center text-gray-700">
                      {row.details}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Collapsible Table of Contents */}
        <section
          aria-label="Table of Contents"
          className="max-w-md rounded-lg border border-gray-300 bg-[#F9FAFB] p-4 shadow-xs"
        >
          <button
            type="button"
            onClick={() => setTocOpen((prev) => !prev)}
            aria-expanded={tocOpen}
            className="flex w-full items-center justify-between gap-3 text-left font-display text-base font-bold text-[#0F172A]"
          >
            <span className="inline-flex items-center gap-2">
              <List className="h-4 w-4 text-[#FF7A00]" aria-hidden="true" />
              <span>Table of Contents</span>
            </span>
            {tocOpen ? (
              <ChevronUp className="h-4 w-4 text-gray-600" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4 text-gray-600" aria-hidden="true" />
            )}
          </button>

          {tocOpen && (
            <ol className="mt-3 space-y-1.5 border-t border-gray-200 pt-3 text-sm">
              {HOME_TOC.map((item) => (
                <li key={item.number}>
                  <a
                    href={item.target}
                    className="flex items-baseline gap-2 text-gray-700 transition-colors hover:text-[#FF7A00] hover:underline"
                  >
                    <span className="font-mono text-xs font-semibold text-[#FF7A00] tabular-nums">
                      {item.number}.
                    </span>
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ol>
          )}
        </section>

        {/* 3. Games Hub Screenshots (2 tall hub visuals) */}
        <section id="games-hub" className="scroll-mt-24 space-y-6">
          <SectionOrangeBar title="Maanwin Games Hub" />
          <p className="mx-auto max-w-2xl text-center text-sm leading-relaxed text-gray-700 sm:text-base">
            Tap either screenshot below to zoom in and explore how Maanwin organizes Featured
            titles, WinGo, Aviator, Chicken Road 2, Lottery, Slots, Crash, Fishing, Casino, Poker,
            and Sports categories.
          </p>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 max-w-3xl mx-auto">
            <ScreenshotCard
              src={MAANWIN_ASSETS.hubLottery}
              alt="Maanwin Your Games hub showing WinGo 30sec, Spribe Aviator, Chicken Road 2, and Lottery grid"
              caption="Your Games Hub — Lottery & WinGo"
              objectFit="contain"
              maxWidthClass="max-w-[320px]"
              onZoom={setLightboxImage}
            />
            <ScreenshotCard
              src={MAANWIN_ASSETS.hubFeatured}
              alt="Maanwin Featured Games hub showing Aviator, Cricket, Money Coming, Fortune Gems, Go Rush, and Limbo"
              caption="Your Games Hub — Featured Games"
              objectFit="contain"
              maxWidthClass="max-w-[320px]"
              onZoom={setLightboxImage}
            />
          </div>
        </section>

        {/* 4. Download & Install Maanwin APK */}
        <section id="download-app" className="scroll-mt-24 space-y-6">
          <SectionOrangeBar title="Maanwin APK & App Download Overview" />
          <p className="text-sm leading-relaxed text-gray-700 sm:text-base">
            Visual overview of the 4-step Android installation process commonly shown for{' '}
            <strong className="text-gray-900">Maanwin APK</strong> and the Maanwin App. Always
            verify the source domain, review permissions closely, and switch off &ldquo;Install
            unknown apps&rdquo; in Android settings right afterward.
          </p>
          <ScreenshotCard
            src={MAANWIN_ASSETS.downloadBanner}
            alt="Maanwin APK 4-step Android download and install overview banner"
            caption="4-Step Maanwin APK Download & Install Overview"
            objectFit="contain"
            maxWidthClass="max-w-4xl"
            onZoom={setLightboxImage}
          />
          <div className="text-center">
            <Link
              to="/maanwin-app"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#FF7A00] px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#E66600]"
            >
              <span>Open Maanwin APK &amp; App Overview</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* 5. Game Categories on Maanwin */}
        <section id="game-categories" className="scroll-mt-24 space-y-6">
          <SectionOrangeBar title="Maanwin Game Categories" />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {GAME_CATEGORIES.map((category) => (
              <article
                key={category.id}
                className="flex flex-col justify-between overflow-hidden rounded-xl border-t-4 border-[#FF7A00] bg-[#0F172A] p-6 text-center text-white shadow-md"
              >
                <div className="space-y-3">
                  <CategoryIconBadge iconKey={category.iconKey} color={category.color} />
                  <h3 className="font-display text-lg font-bold text-white">{category.title}</h3>
                  <p className="text-xs font-medium text-[#FF9F1C]">{category.subtitle}</p>
                  <p className="text-sm leading-relaxed text-gray-300">{category.description}</p>
                </div>
                <div className="mt-6">
                  <Link
                    to="/features"
                    className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg bg-[#FF7A00] px-5 py-2 text-sm font-bold text-white transition-colors hover:bg-[#E66600]"
                  >
                    <span>Explore</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 6. Register & Login Section */}
        <section id="register-login" className="scroll-mt-24 space-y-6">
          <SectionOrangeBar title="Maanwin Register & Login Steps" />
          <p className="text-sm leading-relaxed text-gray-700 sm:text-base">
            These reference screenshots illustrate the typical{' '}
            <strong className="text-gray-900">Maanwin Register</strong> and{' '}
            <strong className="text-gray-900">Maanwin Login</strong> screens. We do not host live
            account forms here—never enter real passwords or OTP codes on untrusted domains.
          </p>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 max-w-3xl mx-auto">
            <ScreenshotCard
              src={MAANWIN_ASSETS.register}
              alt="Maanwin Register screen reference showing mobile number, password, and invite code fields"
              caption="Maanwin Register Screen (Reference)"
              objectFit="contain"
              maxWidthClass="max-w-[300px]"
              onZoom={setLightboxImage}
            />
            <ScreenshotCard
              src={MAANWIN_ASSETS.login}
              alt="Maanwin Login screen reference showing mobile number, password, and Forgot Password option"
              caption="Maanwin Login Screen (Reference)"
              objectFit="contain"
              maxWidthClass="max-w-[300px]"
              onZoom={setLightboxImage}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {REGISTER_STEPS.map((step) => (
              <div
                key={step.number}
                className="rounded-xl border border-gray-200 bg-white p-5 shadow-xs"
              >
                <h3 className="font-display text-base font-bold text-[#FF7A00]">
                  {step.number}. {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-700">{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 7. How to Play WinGo Game + Color Chart */}
        <section id="how-to-play" className="scroll-mt-24 space-y-6">
          <SectionOrangeBar title="How to Play WinGo Game" />
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <ScreenshotCard
                src={MAANWIN_ASSETS.wingoGame}
                alt="Maanwin WinGo 30sec game screen showing timers, Green Violet Red buttons, digits 0 to 9, and Big Small options"
                caption="WinGo 30sec Interface (Reference)"
                objectFit="contain"
                maxWidthClass="max-w-[320px]"
                onZoom={setLightboxImage}
              />
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                {HOW_TO_PLAY_STEPS.map((step) => (
                  <div
                    key={step.number}
                    className="rounded-xl border border-gray-200 bg-[#F8F9FB] p-4"
                  >
                    <h3 className="font-display text-base font-bold text-[#FF7A00]">
                      {step.number}. {step.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-gray-700">{step.description}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                <h3 className="font-display text-lg font-bold text-[#0F172A]">
                  WinGo Colour &amp; Number Chart
                </h3>
                {WINGO_COLOR_CHART.map((row) => (
                  <div
                    key={row.colorName}
                    className="flex flex-col gap-1.5 rounded-xl border border-gray-200 bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`h-4 w-4 shrink-0 rounded-full ${row.dotClass}`}
                        aria-hidden="true"
                      />
                      <span className="font-display text-base font-bold text-[#0F172A]">
                        {row.colorName}:{' '}
                        <span className="font-mono text-[#FF7A00] tabular-nums">{row.numbers}</span>
                      </span>
                    </div>
                    <p className="text-xs text-gray-600">{row.summary}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 8. Deposit Section */}
        <section id="deposit" className="scroll-mt-24 space-y-6">
          <SectionOrangeBar title="Maanwin Deposit Overview" />
          <p className="text-sm leading-relaxed text-gray-700 sm:text-base">
            Illustrative screenshots showing the{' '}
            <strong className="text-gray-900">Deposit</strong> screen and QR/UTR payment reference
            step. This informational page does not process payments or display live payment QR
            codes for transactions.
          </p>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 max-w-3xl mx-auto">
            <ScreenshotCard
              src={MAANWIN_ASSETS.deposit}
              alt="Maanwin Deposit screen reference showing Cash Balance, preset deposit amounts, and UPI-QR, Paytm, USDT, and ARPay options"
              caption="Deposit Screen (Reference)"
              objectFit="contain"
              maxWidthClass="max-w-[300px]"
              onZoom={setLightboxImage}
            />
            <ScreenshotCard
              src={MAANWIN_ASSETS.paymentQr}
              alt="QR payment and UTR reference submission step screen example"
              caption="QR & UTR Reference Step (Sample)"
              objectFit="contain"
              maxWidthClass="max-w-[300px]"
              onZoom={setLightboxImage}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {DEPOSIT_STEPS.map((step) => (
              <div
                key={step.number}
                className="rounded-xl border border-gray-200 bg-white p-5 shadow-xs"
              >
                <h3 className="font-display text-base font-bold text-[#FF7A00]">
                  {step.number}. {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-gray-700">{step.description}</p>
              </div>
            ))}
          </div>

          <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
            <table className="w-full min-w-[540px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-[#0F172A] text-[#FF9F1C]">
                  <th scope="col" className="px-4 py-3 font-display font-bold">Wallet Action</th>
                  <th scope="col" className="border-l border-white/10 px-4 py-3 font-display font-bold">
                    Limits Shown (Reference)
                  </th>
                  <th scope="col" className="border-l border-white/10 px-4 py-3 font-display font-bold">
                    Methods Shown
                  </th>
                  <th scope="col" className="border-l border-white/10 px-4 py-3 font-display font-bold">
                    Notes
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white text-gray-700">
                {WALLET_LIMITS_COMPARISON.map((row) => (
                  <tr key={row.action} className="align-top hover:bg-[#FFF7ED]/50">
                    <td className="px-4 py-3 font-bold text-[#0F172A]">{row.action}</td>
                    <td className="border-l border-gray-200 px-4 py-3 font-mono text-xs sm:text-sm tabular-nums text-[#FF7A00] font-semibold">
                      {row.limitsShown}
                    </td>
                    <td className="border-l border-gray-200 px-4 py-3">{row.methodsShown}</td>
                    <td className="border-l border-gray-200 px-4 py-3 text-gray-600">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500">
            Figures above reflect only what is visible in the reference screenshots and may change on
            external platforms. Always verify live terms before transacting.
          </p>
        </section>

        {/* 9. Withdraw & Add Bank Account */}
        <section id="withdraw" className="scroll-mt-24 space-y-6">
          <SectionOrangeBar title="Maanwin Withdraw & Bank Account Binding" />
          <p className="text-sm leading-relaxed text-gray-700 sm:text-base">
            Reference overview of how <strong className="text-gray-900">Add Bank Account</strong>{' '}
            and <strong className="text-gray-900">Withdraw</strong> screens are structured across
            BankCard, UPI, USDT, and ARPay options.
          </p>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 max-w-3xl mx-auto">
            <ScreenshotCard
              src={MAANWIN_ASSETS.addBank}
              alt="Maanwin Add a bank account number modal reference showing bank selection, recipient name, account number, and IFSC fields"
              caption="Add Bank Account Screen (Reference)"
              objectFit="contain"
              maxWidthClass="max-w-[300px]"
              onZoom={setLightboxImage}
            />
            <ScreenshotCard
              src={MAANWIN_ASSETS.withdraw}
              alt="Maanwin Withdrawal screen reference showing withdrawal limits, BankCard, UPI, USDT, and ARPay payment methods"
              caption="Withdrawal Screen (Reference)"
              objectFit="contain"
              maxWidthClass="max-w-[300px]"
              onZoom={setLightboxImage}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {WITHDRAW_STEPS.map((step) => (
              <div
                key={step.number}
                className="rounded-xl border border-gray-200 bg-[#F8F9FB] p-5"
              >
                <h3 className="font-display text-base font-bold text-[#FF7A00]">
                  {step.number}. {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-gray-700">{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 10. Refer & Earn + Agent Daily Salary System */}
        <section id="refer-earn" className="scroll-mt-24 space-y-6">
          <SectionOrangeBar title="Maanwin Refer & Earn and Agent Salary" />
          <p className="text-sm leading-relaxed text-gray-700 sm:text-base">
            Overview of the <strong className="text-gray-900">Refer Link</strong>, commission
            dashboard, and promotional Agent Daily Salary graphic. Always review actual platform
            terms, qualifying deposit criteria, and local rules before participating in any
            referral program.
          </p>

          <ScreenshotCard
            src={MAANWIN_ASSETS.referBanner}
            alt="Maanwin Refer and Earn share link banner"
            caption="Refer & Earn — Share Link Banner"
            objectFit="contain"
            maxWidthClass="max-w-4xl"
            onZoom={setLightboxImage}
          />

          <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12">
            <div className="md:col-span-5">
              <ScreenshotCard
                src={MAANWIN_ASSETS.referScreen}
                alt="Maanwin Earn dashboard screenshot showing direct invitees, team invitees, and invite code overview"
                caption="Earn & Invitees Overview (Reference)"
                objectFit="contain"
                maxWidthClass="max-w-[300px]"
                onZoom={setLightboxImage}
              />
            </div>
            <div className="md:col-span-7">
              <ScreenshotCard
                src={MAANWIN_ASSETS.agentSalary}
                alt="Maanwin Agent Daily Salary System promotional table graphic"
                caption="Agent Daily Salary Graphic (Promotional Reference)"
                objectFit="contain"
                maxWidthClass="max-w-lg"
                onZoom={setLightboxImage}
              />
            </div>
          </div>

          <div className="space-y-2.5">
            <h3 className="font-display text-lg font-bold text-[#0F172A]">
              Agent Daily Salary Reference Table
            </h3>
            <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
              <table className="w-full min-w-[420px] border-collapse text-center text-sm">
                <thead>
                  <tr className="bg-[#0F172A] text-[#FF9F1C]">
                    <th scope="col" className="px-4 py-3 font-display font-bold">Team Members</th>
                    <th scope="col" className="border-l border-white/10 px-4 py-3 font-display font-bold">
                      Minimum Team Deposit
                    </th>
                    <th scope="col" className="border-l border-white/10 px-4 py-3 font-display font-bold">
                      Daily Salary Shown
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white text-gray-800">
                  {AGENT_SALARY_TIERS.map((tier) => (
                    <tr key={tier.teamMembers} className="hover:bg-[#FFF7ED]/60">
                      <td className="px-4 py-2.5 font-semibold tabular-nums">{tier.teamMembers}</td>
                      <td className="border-l border-gray-200 px-4 py-2.5 font-mono tabular-nums">
                        {tier.minTeamDeposit}
                      </td>
                      <td className="border-l border-gray-200 px-4 py-2.5 font-mono font-bold text-[#FF7A00] tabular-nums">
                        {tier.dailySalary}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-gray-500">
              Transcribed from the promotional Agent Daily Salary graphic above for reference only.
              External referral payouts are never guaranteed and depend on live operator rules.
            </p>
          </div>
        </section>

        {/* 11. Gift Code Redemption */}
        <section id="gift-code" className="scroll-mt-24 space-y-6">
          <SectionOrangeBar title="Maanwin Gift Code Redemption" />
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <ScreenshotCard
                src={MAANWIN_ASSETS.giftCode}
                alt="Maanwin Reward Redemption Code screen showing gift code entry field and claim history area"
                caption="Reward Redemption / Gift Code Screen (Reference)"
                objectFit="contain"
                maxWidthClass="max-w-[300px]"
                onZoom={setLightboxImage}
              />
            </div>
            <div className="md:col-span-7 space-y-4">
              <h3 className="font-display text-xl font-bold text-[#0F172A]">
                How Gift Codes Typically Work
              </h3>
              <p className="text-sm leading-relaxed text-gray-700 sm:text-base">
                The Reward Redemption Code screen provides a field to apply time-limited promo
                codes and view claim history. Codes shared on external channels often expire
                quickly or include turnover terms before withdrawal.
              </p>
              <ul className="space-y-2.5 text-sm text-gray-700">
                <li className="flex gap-2.5">
                  <span
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#FF7A00]"
                    aria-hidden="true"
                  />
                  <span>Never pay third parties for &ldquo;guaranteed VIP gift codes.&rdquo;</span>
                </li>
                <li className="flex gap-2.5">
                  <span
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#FF7A00]"
                    aria-hidden="true"
                  />
                  <span>Verify the domain before entering any redemption code or account details.</span>
                </li>
                <li className="flex gap-2.5">
                  <span
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#FF7A00]"
                    aria-hidden="true"
                  />
                  <span>Check wagering and expiry conditions attached to any promotional reward.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* 12. Maanwin Link Safety Check */}
        <section id="link-safety" className="scroll-mt-24 space-y-5">
          <SectionOrangeBar title="Checking a Maanwin Login Link Safely" />
          <div className="rounded-xl border border-gray-200 bg-[#F8F9FB] p-5 sm:p-6 space-y-3">
            <p className="text-sm leading-relaxed text-gray-700 sm:text-base">
              Search results for <strong className="text-[#111827]">Maanwin Login</strong> or{' '}
              <strong className="text-[#111827]">Maanwin Register</strong> can sometimes surface
              lookalike mirror domains. Follow these quick checks before opening any external
              portal:
            </p>
            <ul className="space-y-2 text-sm text-gray-700">
              {LINK_CHECK_POINTS.map((point) => (
                <li key={point} className="flex gap-2.5">
                  <span
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#FF7A00]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <Link
                to="/guide#link-check"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#0F172A] px-5 py-2 text-sm font-bold text-[#FF9F1C] transition-colors hover:bg-[#1E293B]"
              >
                <span>Open Full Maanwin Link &amp; APK Checklist</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* 13. Responsible Gaming */}
        <section id="responsible-gaming" className="scroll-mt-24 space-y-5">
          <SectionOrangeBar title="Responsible Gaming on Maanwin" />
          <div className="space-y-3">
            {RESPONSIBLE_GAMING_RULES.map((rule) => (
              <div
                key={rule.title}
                className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-xs"
              >
                <div className="bg-[#FF7A00] px-4 py-2 font-display text-sm font-bold text-white sm:text-base">
                  {rule.title}
                </div>
                <p className="px-4 py-3 text-sm leading-relaxed text-gray-700">
                  {rule.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 14. On-Page Maanwin FAQ */}
        <section id="faq-section" className="scroll-mt-24 space-y-5">
          <SectionOrangeBar title="Frequently Asked Questions (Maanwin FAQ)" />
          <div className="space-y-3">
            {FAQ_SCHEMA_ITEMS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              const panelId = `home-faq-panel-${idx}`;
              const btnId = `home-faq-btn-${idx}`;
              return (
                <div
                  key={item.question}
                  className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-xs"
                >
                  <h3>
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className={`flex w-full min-h-[50px] items-center justify-between gap-4 px-5 py-3 text-left font-display text-sm font-bold transition-colors sm:text-base ${
                        isOpen
                          ? 'bg-[#0F172A] text-[#FF9F1C]'
                          : 'bg-white text-[#0F172A] hover:bg-[#FFF7ED]'
                      }`}
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-[#FF9F1C]' : 'text-gray-500'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      className="px-5 py-4 text-sm leading-relaxed text-gray-700"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* 15. Explore All MAANWIN Pages */}
        <section id="site-pages" className="scroll-mt-24 space-y-5">
          <SectionOrangeBar title="Explore All MAANWIN Pages" />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 text-sm">
            {[
              { to: '/maanwin-app', title: 'MAANWIN App', desc: 'Browser vs APK comparison & safety checks.' },
              { to: '/features', title: 'Game Categories', desc: 'WinGo, K3, 5D, Aviator, Slots & Poker.' },
              { to: '/guide', title: 'Login & Wallet Steps', desc: 'Register, login, deposit, withdraw & link checks.' },
              { to: '/faq', title: 'FAQs', desc: 'Quick answers about MAANWIN & WinGo.' },
              { to: '/responsible-gaming', title: 'Responsible Gaming', desc: 'Limits, warning signs & 18+ awareness.' },
              { to: '/about-us', title: 'About Us', desc: 'Editorial standards & transparency note.' },
              { to: '/contact-us', title: 'Contact Us', desc: 'Send feedback or content corrections.' },
              { to: '/terms-and-conditions', title: 'Terms & Conditions', desc: 'Website usage policy & liability limits.' },
              { to: '/privacy-policy', title: 'Privacy Policy', desc: 'Data minimization & local storage info.' },
              { to: '/disclaimer', title: 'Disclaimer', desc: 'Non-affiliation & risk notices.' },
              { to: '/sitemap', title: 'HTML Sitemap', desc: 'Complete directory of all site pages.' },
            ].map((page) => (
              <Link
                key={page.to}
                to={page.to}
                className="group rounded-xl border border-gray-200 bg-[#F8F9FB] p-4 transition-all hover:border-[#FF7A00] hover:bg-white hover:shadow-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display font-bold text-[#0F172A] group-hover:text-[#FF7A00]">
                    {page.title}
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#FF7A00]" aria-hidden="true" />
                </div>
                <p className="mt-1 text-xs text-gray-600">{page.desc}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Conclusion & Rating */}
        <section id="conclusion" className="scroll-mt-24 space-y-5">
          <SectionOrangeBar title="Conclusion" />
          <p className="text-sm leading-relaxed text-gray-700 sm:text-base">
            This complete visual overview brings together{' '}
            <Link to="/features" className="font-semibold text-[#FF7A00] hover:underline">
              MAANWIN Game categories
            </Link>
            ,{' '}
            <Link to="/maanwin-app" className="font-semibold text-[#FF7A00] hover:underline">
              MAANWIN App &amp; APK safety
            </Link>
            ,{' '}
            <Link to="/guide" className="font-semibold text-[#FF7A00] hover:underline">
              login, register, deposit, and withdrawal steps
            </Link>
            , How to Play WinGo with its color chart, Refer &amp; Earn, Agent Salary, and Gift
            Code details. Visit our{' '}
            <Link to="/faq" className="font-semibold text-[#FF7A00] hover:underline">
              MAANWIN FAQ
            </Link>
            ,{' '}
            <Link to="/responsible-gaming" className="font-semibold text-[#FF7A00] hover:underline">
              Responsible Gaming
            </Link>
            ,{' '}
            <Link to="/about-us" className="font-semibold text-[#FF7A00] hover:underline">
              About Us
            </Link>
            ,{' '}
            <Link to="/terms-and-conditions" className="font-semibold text-[#FF7A00] hover:underline">
              Terms &amp; Conditions
            </Link>
            ,{' '}
            <Link to="/disclaimer" className="font-semibold text-[#FF7A00] hover:underline">
              Disclaimer
            </Link>
            , or{' '}
            <Link to="/sitemap" className="font-semibold text-[#FF7A00] hover:underline">
              Sitemap
            </Link>{' '}
            before using any external platform.
          </p>

          <div className="rounded-xl border border-gray-200 bg-[#F8F9FB] px-6 py-7 text-center">
            <h3 className="font-display text-lg font-bold text-[#0F172A]">
              How useful was this page?
            </h3>
            <p className="mt-1 text-xs text-gray-500">
              Select a star rating saved locally in your browser.
            </p>
            <div
              className="mt-4 inline-flex items-center gap-2"
              role="radiogroup"
              aria-label="Rate this page"
            >
              {[1, 2, 3, 4, 5].map((value) => {
                const filled = value <= (hoverRating || rating);
                return (
                  <button
                    key={value}
                    type="button"
                    aria-label={`Rate ${value} out of 5 stars`}
                    onMouseEnter={() => setHoverRating(value)}
                    onMouseLeave={() => setHoverRating(0)}
                    onClick={() => handleRate(value)}
                    className="flex h-11 w-11 items-center justify-center rounded-lg transition-transform hover:scale-110"
                  >
                    <Star
                      className={`h-7 w-7 ${
                        filled
                          ? 'fill-[#FF7A00] text-[#FF7A00]'
                          : 'fill-gray-200 text-gray-300'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
            {rating > 0 && (
              <p className="mt-3 text-sm font-medium text-[#0F172A]">
                Thanks! You rated this page {rating} / 5 stars.
              </p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
