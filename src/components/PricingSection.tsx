import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import { getWhatsAppUrl, SITE_CONFIG } from '../data/courseData';

interface PricingSectionProps {
  onEnrollClick: () => void;
}

const INCLUDED_ITEMS = [
  'All 8 beginner-to-advanced Meta Ads modules',
  'Clear Tamil video explanation with Ads Manager screen demos',
  'Practical targeting, budgeting, and Pixel setup walkthroughs',
  'Watch anytime on mobile, tablet, or desktop',
  'Lifetime access with zero renewal fees',
  'Course completion certificate included',
  'WhatsApp enrollment support for setup queries',
];

export function PricingSection({ onEnrollClick }: PricingSectionProps) {
  const savings = SITE_CONFIG.originalPrice - SITE_CONFIG.offerPrice;

  return (
    <section
      id="pricing"
      className="relative overflow-hidden border-b border-slate-200 bg-white py-16 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[780px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-100/60 blur-[120px]"
      />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold text-[#B45309]">Course Investment</p>
          <h2 className="mt-3 font-display text-[clamp(1.75rem,3.2vw,2.75rem)] font-bold leading-[1.15] tracking-[-0.025em] text-slate-900">
            Simple <span className="text-[#1E40AF]">One-Time</span> Enrollment Offer
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base leading-[1.65] text-slate-600">
            Get full lifetime access to every recorded Tamil lesson and course completion
            certification at our introductory fee.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch overflow-hidden rounded-sm border border-amber-300/80 bg-white shadow-[0_28px_72px_-32px_rgba(15,23,42,0.2)] md:grid-cols-12">
          {/* Left: Offer Summary & CTA */}
          <div className="flex flex-col justify-between border-b border-slate-200 bg-gradient-to-br from-[#FFFDF7] to-blue-50/40 p-7 sm:p-10 md:col-span-5 md:border-b-0 md:border-r">
            <div>
              <p className="text-xs font-semibold tracking-wide">
                <span className="text-[#B45309]">Special Launch Offer</span>
                <span className="mx-2 text-slate-300" aria-hidden="true">
                  ·
                </span>
                <span className="text-[#047857]">Save {SITE_CONFIG.discountPercent}%</span>
              </p>

              <h3 className="mt-3 font-display text-2xl font-bold text-slate-900">
                {SITE_CONFIG.courseTitle}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#4338CA]">
                Beginner to Advanced · {SITE_CONFIG.language}
              </p>

              <div className="mt-8 flex items-baseline gap-3">
                <span className="font-mono text-5xl font-bold tabular-nums tracking-tight text-[#B45309]">
                  {SITE_CONFIG.currency}
                  {SITE_CONFIG.offerPrice}
                </span>
                <span className="font-mono text-xl tabular-nums text-slate-400 line-through">
                  {SITE_CONFIG.currency}
                  {SITE_CONFIG.originalPrice}
                </span>
              </div>

              <p className="mt-2 text-xs text-slate-600">
                <span className="font-semibold text-[#047857]">
                  You save {SITE_CONFIG.currency}
                  {savings} today
                </span>
                <span className="mx-2 text-slate-300" aria-hidden="true">
                  ·
                </span>
                One-time payment
              </p>
            </div>

            <div className="mt-8 space-y-3">
              <button
                type="button"
                onClick={onEnrollClick}
                className="gold-cta-surface flex min-h-[50px] w-full items-center justify-center gap-2 rounded-sm px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(180,83,9,0.5)] transition-transform duration-150 active:scale-[0.98] cursor-pointer"
              >
                <span>Enroll Now</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={getWhatsAppUrl(
                  'Hi! I have a question before enrolling in the Master Meta Ads Course (₹499).',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-sm border border-slate-300 bg-white px-5 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-[#047857] hover:text-[#047857]"
              >
                <MessageCircle className="h-4 w-4 text-[#047857]" aria-hidden="true" />
                <span>Ask a Question on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right: Complete Inclusions */}
          <div className="flex flex-col justify-center p-7 sm:p-10 md:col-span-7">
            <h4 className="font-display text-lg font-bold text-[#1E3A8A]">
              Everything Included in Your Enrollment
            </h4>

            <ul className="mt-6 space-y-3.5">
              {INCLUDED_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-slate-700">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border border-emerald-200 bg-emerald-50 text-[#047857]">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="leading-[1.55]">{item}</span>
                </li>
              ))}
            </ul>

            <p className="mt-8 border-t border-slate-200 pt-5 text-xs leading-[1.6] text-slate-500">
              Price listed is the complete one-time course fee (no recurring subscription). Ad
              spend used later for practicing inside your own Meta account is separate and fully
              controlled by you.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
