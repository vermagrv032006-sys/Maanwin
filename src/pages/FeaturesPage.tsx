import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CategoryIconBadge } from '../components/Graphics';
import { ImageLightbox, ScreenshotCard } from '../components/ImageLightbox';
import {
  ACCESS_COMPARISON,
  GAME_CATEGORIES,
  MAANWIN_ASSETS,
  WINGO_COLOR_CHART,
} from '../data/content';
import { PAGE_SEO } from '../data/seo';

export function FeaturesPage() {
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    alt: string;
    caption?: string;
  } | null>(null);

  return (
    <div className="mx-auto max-w-[1040px] px-4 py-10 sm:px-6 lg:px-8 lg:py-12 space-y-12">
      <ImageLightbox image={lightboxImage} onClose={() => setLightboxImage(null)} />

      <div>
        <Breadcrumbs items={PAGE_SEO['/features'].breadcrumbs} />
        <h1 className="rounded-lg bg-[#FF7A00] px-5 py-3.5 text-center font-display text-2xl font-extrabold text-white shadow-sm sm:text-3xl">
          Maanwin Game Categories &amp; WinGo Chart
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-gray-700 sm:text-base">
          Explore <strong>Maanwin Game</strong> categories including WinGo, K3, 5D, Aviator, Slots,
          Plinko, Limbo, and Poker alongside hub screenshots, the WinGo color chart, and browser vs
          Maanwin APK comparison.
        </p>
      </div>

      {/* Category Cards */}
      <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {GAME_CATEGORIES.map((category) => (
          <article
            key={category.id}
            className="flex flex-col justify-between rounded-xl border-t-4 border-[#FF7A00] bg-[#0F172A] p-6 text-center text-white shadow-md"
          >
            <div className="space-y-3">
              <CategoryIconBadge iconKey={category.iconKey} color={category.color} />
              <h2 className="font-display text-lg font-bold text-white">{category.title}</h2>
              <p className="text-xs font-medium text-[#FF9F1C]">{category.subtitle}</p>
              <p className="text-sm leading-relaxed text-gray-300">{category.description}</p>
            </div>
          </article>
        ))}
      </section>

      {/* Hub & WinGo Screenshots */}
      <section className="space-y-5">
        <h2 className="rounded-lg bg-[#FF7A00] px-5 py-3 text-center font-display text-xl font-bold text-white">
          Games Hub &amp; WinGo Screenshots
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          <ScreenshotCard
            src={MAANWIN_ASSETS.hubLottery}
            alt="Maanwin game hub showing WinGo, K3, 5D, and lottery category tiles"
            caption="Lottery & WinGo Hub"
            objectFit="contain"
            onZoom={setLightboxImage}
          />
          <ScreenshotCard
            src={MAANWIN_ASSETS.hubFeatured}
            alt="Maanwin featured games lobby displaying Aviator, Chicken Road 2, Plinko, Slots, and Fishing"
            caption="Featured Games Hub"
            objectFit="contain"
            onZoom={setLightboxImage}
          />
          <ScreenshotCard
            src={MAANWIN_ASSETS.wingoGame}
            alt="Maanwin WinGo 30sec color prediction screen with Green, Violet, Red options and number grid 0 to 9"
            caption="WinGo 30sec Screen"
            objectFit="contain"
            onZoom={setLightboxImage}
          />
        </div>
      </section>

      {/* WinGo Chart */}
      <section className="space-y-4">
        <h2 className="rounded-lg bg-[#0F172A] px-5 py-3 text-center font-display text-xl font-bold text-[#FF9F1C]">
          WinGo Colour &amp; Number Reference Chart
        </h2>
        <div className="space-y-3">
          {WINGO_COLOR_CHART.map((row) => (
            <div
              key={row.colorName}
              className="flex flex-col gap-2 rounded-xl border border-gray-200 bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-3">
                <span className={`h-4 w-4 shrink-0 rounded-full ${row.dotClass}`} aria-hidden="true" />
                <span className="font-display text-base font-bold text-[#0F172A]">
                  {row.colorName}:{' '}
                  <span className="font-mono text-[#FF7A00] tabular-nums">{row.numbers}</span>
                </span>
              </div>
              <p className="text-xs text-gray-600 sm:text-sm">{row.summary}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Browser vs APK Table */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-[#0F172A]">
          Web Browser vs Android APK Comparison
        </h2>
        <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="bg-[#0F172A] text-[#FF9F1C]">
                <th scope="col" className="px-5 py-3.5 font-display font-bold">Factor</th>
                <th scope="col" className="border-l border-white/10 px-5 py-3.5 font-display font-bold">Web Browser</th>
                <th scope="col" className="border-l border-white/10 px-5 py-3.5 font-display font-bold">Android APK</th>
                <th scope="col" className="border-l border-white/10 px-5 py-3.5 font-display font-bold">Key Takeaway</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white text-gray-700">
              {ACCESS_COMPARISON.map((row) => (
                <tr key={row.topic} className="align-top hover:bg-[#FFF7ED]/50">
                  <td className="px-5 py-3.5 font-semibold text-[#0F172A]">{row.topic}</td>
                  <td className="border-l border-gray-200 px-5 py-3.5">{row.webBrowser}</td>
                  <td className="border-l border-gray-200 px-5 py-3.5">{row.androidApk}</td>
                  <td className="border-l border-gray-200 px-5 py-3.5 text-gray-600">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-gray-200 bg-[#F8F9FB] p-6">
        <div>
          <h3 className="font-display text-lg font-bold text-[#0F172A]">Need Quick Answers?</h3>
          <p className="mt-1 text-sm text-gray-600">
            Browse FAQs covering Maanwin login, WinGo charts, APK checks, and safety tips.
          </p>
        </div>
        <Link
          to="/faq"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#FF7A00] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#E66600] whitespace-nowrap shrink-0"
        >
          <span>Open FAQ</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
