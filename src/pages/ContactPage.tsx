import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PAGE_SEO } from '../data/seo';

interface FormState {
  name: string;
  email: string;
  topic: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  topic: 'Content Correction',
  message: '',
};

export function ContactPage() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) next.name = 'Please enter your name (at least 2 characters).';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 15) {
      next.message = 'Please enter a message (at least 15 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-[920px] px-4 py-10 sm:px-6 lg:px-8 lg:py-12 space-y-8">
      <div>
        <Breadcrumbs items={PAGE_SEO['/contact-us'].breadcrumbs} />
        <h1 className="rounded-lg bg-[#FF7A00] px-5 py-3.5 text-center font-display text-2xl font-extrabold text-white shadow-sm sm:text-3xl">
          Contact Us
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-gray-700 sm:text-base">
          Share corrections, suggest new topics, or ask general questions about the{' '}
          <strong>MAANWIN</strong> information published on{' '}
          <span className="font-mono text-xs font-semibold">maanwin.cv</span>.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <aside className="lg:col-span-4 space-y-5">
          <div className="rounded-xl border-t-4 border-[#FF7A00] bg-[#0F172A] p-6 text-white space-y-3">
            <h2 className="font-display text-base font-bold text-[#FF9F1C]">Important Notice</h2>
            <p className="text-sm leading-relaxed text-gray-300">
              We cannot assist with account logins, password resets, deposits, or withdrawals on
              external sites. Never share passwords, OTP codes, or bank details in this form.
            </p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-[#FFF7ED] p-5 text-sm space-y-1.5">
            <h2 className="font-display text-sm font-bold text-[#0F172A]">Direct Email</h2>
            <p className="text-xs leading-relaxed text-gray-700">
              [Placeholder: Add your verified contact email address, e.g., support@yourdomain]
            </p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-[#F8F9FB] p-5 text-sm space-y-2">
            <p className="font-bold text-[#0F172A]">Quick Links</p>
            <ul className="space-y-1.5">
              <li>
                <Link to="/faq" className="font-medium text-[#FF7A00] hover:underline">FAQ</Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className="font-medium text-[#FF7A00] hover:underline">Terms &amp; Conditions</Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="font-medium text-[#FF7A00] hover:underline">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/disclaimer" className="font-medium text-[#FF7A00] hover:underline">Disclaimer</Link>
              </li>
              <li>
                <Link to="/responsible-gaming" className="font-medium text-[#FF7A00] hover:underline">Responsible Gaming</Link>
              </li>
            </ul>
          </div>
        </aside>

        <div className="lg:col-span-8">
          {submitted ? (
            <div role="status" className="rounded-xl border border-[#FF7A00]/40 bg-[#FFF7ED] p-8 space-y-4">
              <div className="flex items-center gap-3 text-[#FF7A00]">
                <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                <h2 className="font-display text-xl font-bold text-[#0F172A]">Message Validated</h2>
              </div>
              <p className="text-sm leading-relaxed text-gray-700">
                Thank you, {form.name}. Your note under &ldquo;{form.topic}&rdquo; passed
                validation. To receive live submissions via email after deploying on Vercel,
                connect an email endpoint or form service in your project settings.
              </p>
              <button
                type="button"
                onClick={() => {
                  setForm(INITIAL_FORM);
                  setErrors({});
                  setSubmitted(false);
                }}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#0F172A] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#1E293B]"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-xl border border-gray-200 bg-white p-6 sm:p-8 shadow-sm space-y-5"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-semibold text-[#0F172A]">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="mt-1.5 w-full min-h-[44px] rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm text-gray-900 focus:border-[#FF7A00] focus:outline-none"
                    placeholder="Alex Sharma"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-semibold text-[#0F172A]">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="mt-1.5 w-full min-h-[44px] rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm text-gray-900 focus:border-[#FF7A00] focus:outline-none"
                    placeholder="you@example.com"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-topic" className="block text-sm font-semibold text-[#0F172A]">
                  Topic
                </label>
                <select
                  id="contact-topic"
                  value={form.topic}
                  onChange={(e) => setForm({ ...form, topic: e.target.value })}
                  className="mt-1.5 w-full min-h-[44px] rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm text-gray-900 focus:border-[#FF7A00] focus:outline-none"
                >
                  <option>Content Correction</option>
                  <option>Game Category Question</option>
                  <option>General Feedback</option>
                  <option>Attribution Inquiry</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-semibold text-[#0F172A]">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="mt-1.5 w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 focus:border-[#FF7A00] focus:outline-none"
                  placeholder="Share the page or detail you would like updated..."
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#FF7A00] px-6 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#E66600]"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
