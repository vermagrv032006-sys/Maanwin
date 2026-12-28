import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Smartphone, AlertCircle } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ImageLightbox, ScreenshotCard } from '../components/ImageLightbox';
import { ACCESS_COMPARISON, MAANWIN_ASSETS } from '../data/content';
import { PAGE_SEO } from '../data/seo';

const APK_SAFETY_STEPS = [
  {
    step: '1',
    title: 'Confirm the Exact Source Domain',
    detail:
      'Before downloading any Android package file, inspect every character of the URL in your browser address bar. Avoid shortened links, random Telegram forwards, and numbered mirror domains.',
  },
  {
    step: '2',
    title: 'Note That External APKs Bypass Store Reviews',
    detail:
      'Files distributed outside Google Play do not receive standard Play Store automated review. Always weigh whether mobile browser access already meets your needs.',
  },
  {
    step: '3',
    title: 'Review Requested Permissions Carefully',
    detail:
      'Decline unnecessary access requests such as SMS inbox, call logs, contacts, microphone, or accessibility services on any casual gaming application.',
  },
  {
    step: '4',
    title: 'Turn Off Unknown App Installs Afterward',
    detail:
      'After checking or installing any external app package, immediately disable "Install unknown apps" in Android Settings for your browser or file manager.',
  },
];

export function MaanwinAppPage() {
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    alt: string;
    caption?: string;
  } | null>(null);

  return (
    <div className="mx-auto max-w-[1000px] px-4 py-10 sm:px-6 lg:px-8 lg:py-12 space-y-12">
      <ImageLightbox image={lightboxImage} onClose={() => setLightboxImage(null)} />

      <div>
        <Breadcrumbs items={PAGE_SEO['/maanwin-app'].breadcrumbs} />
        <h1 className="rounded-lg bg-[#FF7A00] px-5 py-3.5 text-center font-display text-2xl font-extrabold text-white shadow-sm sm:text-3xl">
          MAANWIN App – Mobile &amp; Android APK Overview
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-gray-700 sm:text-base">
          Many visitors search for <strong>MAANWIN App</strong> or <strong>MAANWIN APK</strong>{' '}
          to understand how mobile access works across Android phones and web browsers. This page
          summarizes the reference installation flow, compares mobile browser vs APK usage, and
          highlights practical safety checks.
        </p>
      </div>

      {/* Clear non-hosting notice */}
      <div className="flex items-start gap-3 rounded-xl border border-[#FF7A00]/40 bg-[#FFF7ED] p-5 text-sm text-gray-800">
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#FF7A00]" aria-hidden="true" />
        <p>
          <strong>Notice:</strong> <span className="font-mono text-xs font-semibold">maanwin.cv</span>{' '}
          does <strong>not</strong> host, distribute, or provide APK download files. Official app
          availability, version numbers, and store listings are not verified here.{' '}
          <span className="text-gray-600">
            [Placeholder: Add verified app specs only if you operate an official release.]
          </span>
        </p>
      </div>

      {/* Download Banner Visual */}
      <section className="space-y-4">
        <h2 className="rounded-lg bg-[#0F172A] px-5 py-3 font-display text-xl font-bold text-[#FF9F1C]">
          Reference 4-Step Android APK Flow
        </h2>
        <ScreenshotCard
          src={MAANWIN_ASSETS.downloadBanner}
          alt="MAANWIN App 4-step Android APK installation overview banner"
          caption="MAANWIN App Installation Flow (Visual Reference Only)"
          objectFit="contain"
          maxWidthClass="max-w-4xl"
          onZoom={setLightboxImage}
        />
      </section>

      {/* Safety Checklist */}
      <section className="space-y-5">
        <h2 className="font-display text-2xl font-bold text-[#0F172A]">
          4 Safety Checks Before Installing Any Android APK
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {APK_SAFETY_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-xl border-t-4 border-[#FF7A00] bg-[#0F172A] p-6 text-white shadow-md space-y-2"
            >
              <div className="inline-flex items-center gap-2 text-[#FF9F1C]">
                {Number(item.step) % 2 === 1 ? (
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Smartphone className="h-5 w-5" aria-hidden="true" />
                )}
                <span className="font-mono text-xs font-bold">STEP {item.step}</span>
              </div>
              <h3 className="font-display text-lg font-bold text-white">{item.title}</h3>
              <p className="text-sm leading-relaxed text-gray-300">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Browser vs APK Table */}
      <section className="space-y-4">
        <h2 className="rounded-lg bg-[#FF7A00] px-5 py-3 text-center font-display text-xl font-bold text-white">
          Mobile Browser vs Android APK Comparison
        </h2>
        <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead>
              <tr className="bg-[#0F172A] text-[#FF9F1C]">
                <th scope="col" className="px-5 py-3.5 font-display font-bold">Factor</th>
                <th scope="col" className="border-l border-white/10 px-5 py-3.5 font-display font-bold">
                  Mobile Browser
                </th>
                <th scope="col" className="border-l border-white/10 px-5 py-3.5 font-display font-bold">
                  Android APK
                </th>
                <th scope="col" className="border-l border-white/10 px-5 py-3.5 font-display font-bold">
                  Key Takeaway
                </th>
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

      {/* Related Links */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-gray-200 bg-[#F8F9FB] p-6">
        <div className="space-y-1">
          <h2 className="font-display text-lg font-bold text-[#0F172A]">Explore Related MAANWIN Pages</h2>
          <p className="text-sm text-gray-600">
            Check{' '}
            <Link to="/features" className="font-semibold text-[#FF7A00] hover:underline">
              Game Categories
            </Link>
            ,{' '}
            <Link to="/guide" className="font-semibold text-[#FF7A00] hover:underline">
              Login &amp; Link Checklist
            </Link>
            ,{' '}
            <Link to="/responsible-gaming" className="font-semibold text-[#FF7A00] hover:underline">
              Responsible Gaming
            </Link>
            , and{' '}
            <Link to="/faq" className="font-semibold text-[#FF7A00] hover:underline">
              FAQs
            </Link>
            .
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
