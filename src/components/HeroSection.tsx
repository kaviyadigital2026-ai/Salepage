import { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown, Clock } from 'lucide-react';
import { SITE_CONFIG } from '../data/courseData';

interface HeroSectionProps {
  onEnrollClick: () => void;
}

const COURSE_HIGHLIGHTS = [
  { label: 'Curriculum', value: '8 Modules', valueColor: 'text-[#1E40AF]' },
  { label: 'Medium', value: 'Tamil', valueColor: 'text-[#B45309]' },
  { label: 'Format', value: 'Recorded HD', valueColor: 'text-[#047857]' },
  { label: 'Validity', value: 'Lifetime Access', valueColor: 'text-[#0F172A]' },
];

const OFFER_TIMER_KEY = 'meta_ads_special_offer_end_v1';
const OFFER_DURATION_MS = 24 * 60 * 60 * 1000;

function getOfferEndTime(): number {
  try {
    const saved = window.localStorage.getItem(OFFER_TIMER_KEY);
    if (saved) {
      const parsed = Number(saved);
      if (Number.isFinite(parsed) && parsed > Date.now()) {
        return parsed;
      }
    }
    const nextEnd = Date.now() + OFFER_DURATION_MS;
    window.localStorage.setItem(OFFER_TIMER_KEY, String(nextEnd));
    return nextEnd;
  } catch {
    return Date.now() + OFFER_DURATION_MS;
  }
}

function formatRemaining(ms: number): { hours: string; minutes: string; seconds: string } {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  return {
    hours: String(Math.floor(totalSeconds / 3600)).padStart(2, '0'),
    minutes: String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0'),
    seconds: String(totalSeconds % 60).padStart(2, '0'),
  };
}

export function HeroSection({ onEnrollClick }: HeroSectionProps) {
  const [remainingMs, setRemainingMs] = useState<number>(() => getOfferEndTime() - Date.now());
  const time = formatRemaining(remainingMs);

  useEffect(() => {
    const endTime = getOfferEndTime();
    const tick = () => {
      const diff = endTime - Date.now();
      if (diff <= 0) {
        const renewed = Date.now() + OFFER_DURATION_MS;
        try {
          window.localStorage.setItem(OFFER_TIMER_KEY, String(renewed));
        } catch {
          // Ignore storage error
        }
        setRemainingMs(OFFER_DURATION_MS);
      } else {
        setRemainingMs(diff);
      }
    };

    tick();
    const interval = window.setInterval(tick, 1000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-white via-[#F8FAFF] to-[#FAFAFA]"
    >
      {/* Soft pastel sky & warm amber ambient light washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 h-[460px] w-[720px] -translate-x-1/2 rounded-full bg-blue-100/60 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[400px] w-[540px] rounded-full bg-amber-100/60 blur-[110px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pb-20 lg:pt-20">
        {/* Single balanced hero column after removing hero image */}
        <div className="mx-auto max-w-3xl">
          {/* Copy Column */}
          <div className="flex flex-col items-center justify-center">
            <p className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-sm font-semibold tracking-wide">
              <span className="inline-flex items-center gap-1.5 text-[#B45309]">
                <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Ends in</span>
                <span className="inline-flex items-center font-mono font-bold tabular-nums text-[#1E40AF]">
                  <span className="inline-block w-[2ch] text-center">{time.hours}</span>
                  <span className="offer-colon-blink mx-0.5 text-[#BE123C]">:</span>
                  <span className="inline-block w-[2ch] text-center">{time.minutes}</span>
                  <span className="offer-colon-blink mx-0.5 text-[#BE123C]">:</span>
                  <span
                    key={time.seconds}
                    className="offer-digit-tick w-[2ch] text-center text-[#BE123C]"
                  >
                    {time.seconds}
                  </span>
                </span>
              </span>
            </p>

            <h1 className="hero-headline-border mt-5 rounded-lg px-5 py-4 text-center font-display text-[clamp(2.25rem,4.2vw,3.65rem)] font-bold leading-[1.12] tracking-[-0.03em] text-slate-900 sm:px-8 sm:py-5">
              Master{' '}
              <span className="headline-royal-gradient">Facebook &amp; Instagram Ads</span> from
              Beginner to <span className="headline-gold-gradient">Advanced!</span>
            </h1>

            <p className="mt-5 max-w-xl text-center text-base leading-[1.68] text-slate-600 sm:text-lg">
              Learn Meta Advertising in{' '}
              <strong className="font-semibold text-[#0F172A]">Tamil</strong> with practical
              lessons and real-world strategies. Built for students, freelancers, and business
              owners ready to run profitable campaigns.
            </p>

            {/* Price Anchor */}
            <div className="mt-8 flex flex-wrap items-baseline justify-center gap-4 border-y border-slate-200 py-4 text-center">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-3xl font-bold tabular-nums tracking-tight text-[#B45309] sm:text-4xl">
                  {SITE_CONFIG.currency}
                  {SITE_CONFIG.offerPrice}
                </span>
                <span className="font-mono text-lg tabular-nums text-slate-400 line-through">
                  {SITE_CONFIG.currency}
                  {SITE_CONFIG.originalPrice}
                </span>
              </div>
              <span className="text-sm text-slate-600">
                One-time fee
                <span className="mx-2 text-slate-300" aria-hidden="true">
                  ·
                </span>
                <span className="font-semibold text-[#047857]">
                  Save {SITE_CONFIG.currency}
                  {SITE_CONFIG.originalPrice - SITE_CONFIG.offerPrice} ({SITE_CONFIG.discountPercent}%
                  off)
                </span>
              </span>
            </div>

            {/* Primary + Secondary CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <button
                type="button"
                onClick={onEnrollClick}
                className="primary-cta-surface inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm px-7 py-3 text-sm font-semibold text-white whitespace-nowrap shadow-[0_10px_24px_-10px_rgba(30,64,175,0.55)] transition-transform duration-150 active:scale-[0.98] cursor-pointer"
              >
                <span>
                  Enroll Now — {SITE_CONFIG.currency}
                  {SITE_CONFIG.offerPrice}
                </span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>

              <a
                href="#curriculum"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 whitespace-nowrap transition-colors duration-150 hover:border-[#B45309] hover:text-[#92400E]"
              >
                <span>Get Course Details</span>
                <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Full-width animated 4-column summary row below hero */}
        <div className="mt-12 grid grid-cols-2 gap-4 border-t border-slate-200 pt-8 sm:grid-cols-4 sm:gap-6 lg:mt-14">
          {COURSE_HIGHLIGHTS.map((item, idx) => (
            <div
              key={item.label}
              style={{ animationDelay: `${idx * 90}ms` }}
              className="hero-highlight-item group flex flex-col items-center rounded-sm border border-transparent px-3 py-3 text-center transition-all duration-200 hover:-translate-y-1 hover:border-slate-200 hover:bg-white hover:shadow-[0_12px_28px_-18px_rgba(15,23,42,0.22)]"
            >
              <span className="text-xs font-medium tracking-wide text-slate-500 transition-colors duration-200 group-hover:text-slate-700">
                {item.label}
              </span>
              <span
                className={`mt-1.5 font-display text-lg font-bold transition-transform duration-200 group-hover:scale-105 sm:text-xl ${item.valueColor}`}
              >
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
