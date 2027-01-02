import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Search } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FAQ_SCHEMA_ITEMS, PAGE_SEO } from '../data/seo';

export function FaqPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [query, setQuery] = useState('');

  const trimmed = query.trim().toLowerCase();
  const filteredFaqs = trimmed
    ? FAQ_SCHEMA_ITEMS.filter(
        (item) =>
          item.question.toLowerCase().includes(trimmed) ||
          item.answer.toLowerCase().includes(trimmed)
      )
    : FAQ_SCHEMA_ITEMS;

  return (
    <div className="mx-auto max-w-[920px] px-4 py-10 sm:px-6 lg:px-8 lg:py-12 space-y-8">
      <div>
        <Breadcrumbs items={PAGE_SEO['/faq'].breadcrumbs} />
        <h1 className="rounded-lg bg-[#FF7A00] px-5 py-3.5 text-center font-display text-2xl font-extrabold text-white shadow-sm sm:text-3xl">
          Frequently Asked Questions
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-gray-700 sm:text-base">
          Clear answers covering <strong>MAANWIN</strong>, <strong>Maanwin Game</strong>, WinGo
          color charts, <strong>Maanwin Register</strong>, <strong>Maanwin Login</strong>, and{' '}
          <strong>Maanwin APK</strong> safety checks.
        </p>

        <div className="mt-5">
          <label htmlFor="faq-search" className="sr-only">
            Filter frequently asked questions
          </label>
          <div className="relative max-w-md">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
              aria-hidden="true"
            />
            <input
              id="faq-search"
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setOpenIndex(0);
              }}
              placeholder="Search questions (e.g., WinGo, APK, login)..."
              className="w-full min-h-[44px] rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-4 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#FF7A00] focus:outline-none"
            />
          </div>
        </div>
      </div>

      <section aria-label="FAQ accordion">
        {filteredFaqs.length === 0 ? (
          <div className="rounded-xl border border-gray-200 bg-[#F8F9FB] p-8 text-center">
            <p className="text-sm text-gray-700">No matching questions found for &ldquo;{query}&rdquo;.</p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="mt-4 inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#FF7A00] px-4 py-2 text-xs font-bold text-white hover:bg-[#E66600]"
            >
              Clear Search
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredFaqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const buttonId = `faq-button-${idx}`;
              return (
                <div
                  key={item.question}
                  className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-xs"
                >
                  <h2>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className={`flex w-full min-h-[52px] items-center justify-between gap-4 px-5 py-3.5 text-left font-display text-base font-bold transition-colors ${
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
                  </h2>
                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="px-5 py-4 text-sm leading-relaxed text-gray-700 sm:text-[15px]"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      <div className="rounded-xl border border-gray-200 bg-[#F8F9FB] p-6">
        <h2 className="font-display text-lg font-bold text-[#0F172A]">Need More Information?</h2>
        <p className="mt-1.5 text-sm leading-relaxed text-gray-700">
          Explore{' '}
          <Link to="/maanwin-app" className="font-semibold text-[#FF7A00] hover:underline">
            MAANWIN App
          </Link>
          ,{' '}
          <Link to="/guide" className="font-semibold text-[#FF7A00] hover:underline">
            Login &amp; Link Steps
          </Link>
          ,{' '}
          <Link to="/responsible-gaming" className="font-semibold text-[#FF7A00] hover:underline">
            Responsible Gaming
          </Link>
          , or send feedback via{' '}
          <Link to="/contact-us" className="font-semibold text-[#FF7A00] hover:underline">
            Contact Us
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
