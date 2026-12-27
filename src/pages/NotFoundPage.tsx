import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-[760px] px-4 py-16 text-center sm:px-6 lg:py-24">
      <p className="font-mono text-sm font-bold text-[#FF7A00]">404</p>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
        Page Not Found
      </h1>
      <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-gray-600 sm:text-base">
        The page you requested does not exist on <span className="font-semibold">maanwin.cv</span>.
        Use the links below to browse Maanwin sections.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#FF7A00] px-6 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#E66600]"
        >
          Back to Maanwin Home
        </Link>
        <Link
          to="/features"
          className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0F172A] hover:border-[#FF7A00]"
        >
          Maanwin Games
        </Link>
        <Link
          to="/faq"
          className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0F172A] hover:border-[#FF7A00]"
        >
          FAQ
        </Link>
      </div>
    </div>
  );
}
