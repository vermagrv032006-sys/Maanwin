import { Link } from 'react-router-dom';
import { ShieldAlert, Timer, Wallet, AlertTriangle } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { RESPONSIBLE_GAMING_RULES } from '../data/content';
import { PAGE_SEO } from '../data/seo';

const WARNING_SIGNS = [
  'Spending more time or money on quick-round games than originally planned.',
  'Increasing amounts after a loss in an attempt to recover previous funds.',
  'Borrowing money or using household budgets for prediction or casino-style games.',
  'Feeling stressed, irritable, or distracted from work, study, or family because of gaming.',
  'Hiding gaming activity or transaction history from friends or family members.',
];

export function ResponsibleGamingPage() {
  return (
    <div className="mx-auto max-w-[960px] px-4 py-10 sm:px-6 lg:px-8 lg:py-12 space-y-10">
      <div>
        <Breadcrumbs items={PAGE_SEO['/responsible-gaming'].breadcrumbs} />
        <h1 className="rounded-lg bg-[#FF7A00] px-5 py-3.5 text-center font-display text-2xl font-extrabold text-white shadow-sm sm:text-3xl">
          Responsible Gaming
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-gray-700 sm:text-base">
          Online quick-play and prediction formats commonly associated with{' '}
          <strong>MAANWIN</strong>—including WinGo, K3, 5D, Aviator, and Slots—carry real
          financial risk and are never guaranteed sources of income. Responsible gaming means
          keeping any participation strictly controlled, informed, and limited to adults aged 18+.
        </p>
      </div>

      {/* Core Pillars */}
      <section className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {RESPONSIBLE_GAMING_RULES.map((rule, idx) => {
          const Icon =
            idx === 0 ? Wallet : idx === 1 ? Timer : idx === 2 ? ShieldAlert : AlertTriangle;
          return (
            <div
              key={rule.title}
              className="rounded-xl border-t-4 border-[#FF7A00] bg-[#0F172A] p-6 text-white shadow-md space-y-2.5"
            >
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#FF7A00]/20 text-[#FF9F1C]">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="font-display text-lg font-bold text-white">{rule.title}</h2>
              <p className="text-sm leading-relaxed text-gray-300">{rule.description}</p>
            </div>
          );
        })}
      </section>

      {/* Warning Signs */}
      <section className="rounded-xl border border-gray-200 bg-[#F8F9FB] p-6 space-y-4">
        <h2 className="font-display text-xl font-bold text-[#0F172A]">
          Common Signs It Is Time to Pause
        </h2>
        <p className="text-sm leading-relaxed text-gray-700">
          Fast countdown timers (such as 30-second or 1-minute rounds) can make it easy to lose
          track of spending. Watch for these warning signs:
        </p>
        <ul className="space-y-2.5 text-sm text-gray-700">
          {WARNING_SIGNS.map((sign) => (
            <li key={sign} className="flex gap-2.5">
              <span
                className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#FF7A00]"
                aria-hidden="true"
              />
              <span>{sign}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Practical Safety Habits */}
      <section className="space-y-4 text-sm leading-relaxed text-gray-700 sm:text-[15px]">
        <h2 className="rounded-lg bg-[#0F172A] px-5 py-3 font-display text-xl font-bold text-[#FF9F1C]">
          Practical Controls Before Using Any Platform
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-gray-200 bg-white p-5 space-y-1.5">
            <h3 className="font-display text-base font-bold text-[#FF7A00]">
              18+ Age Verification
            </h3>
            <p>
              Anyone under the age of 18 must not participate in real-money prediction or wagering
              services. Always check the legal rules applicable in your state or country.
            </p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-5 space-y-1.5">
            <h3 className="font-display text-base font-bold text-[#FF7A00]">
              Ignore &ldquo;Guaranteed Signal&rdquo; Channels
            </h3>
            <p>
              No Telegram group, paid bot, or prediction chart can guarantee outcomes in
              chance-based games. Treat any &ldquo;100% sure win&rdquo; claim as a red flag.
            </p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-5 space-y-1.5">
            <h3 className="font-display text-base font-bold text-[#FF7A00]">
              Read Turnover &amp; Withdrawal Rules
            </h3>
            <p>
              Promotional bonuses on external platforms often lock funds behind wagering
              requirements. Review terms carefully before making any deposit.
            </p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-5 space-y-1.5">
            <h3 className="font-display text-base font-bold text-[#FF7A00]">
              Take Regular Breaks &amp; Seek Support
            </h3>
            <p>
              If gaming stops feeling casual or begins affecting your finances or wellbeing, stop
              immediately and speak with a trusted family member or qualified professional.
            </p>
          </div>
        </div>
      </section>

      <div className="rounded-xl border border-gray-200 bg-white p-6 text-sm text-gray-700 space-y-2">
        <h2 className="font-display text-base font-bold text-[#0F172A]">Support Placeholder</h2>
        <p className="text-gray-600">
          [Placeholder: Add verified local helpline numbers or regional responsible-gaming support
          organizations relevant to your audience.]
        </p>
        <p className="pt-2">
          Also review our{' '}
          <Link to="/disclaimer" className="font-semibold text-[#FF7A00] hover:underline">
            Disclaimer
          </Link>
          ,{' '}
          <Link to="/terms-and-conditions" className="font-semibold text-[#FF7A00] hover:underline">
            Terms &amp; Conditions
          </Link>
          , and{' '}
          <Link to="/faq" className="font-semibold text-[#FF7A00] hover:underline">
            MAANWIN FAQ
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
