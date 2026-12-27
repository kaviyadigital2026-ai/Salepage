import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/courseData';

interface CtaSectionProps {
  onEnrollClick: () => void;
}

export function CtaSection({ onEnrollClick }: CtaSectionProps) {
  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-br from-[#F0F4FF] via-white to-[#FFF8EB] py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#1E40AF]/30 to-transparent"
      />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-sm font-semibold">
          <span className="text-[#1E40AF]">{SITE_CONFIG.courseTitle}</span>
          <span className="mx-2 text-slate-300" aria-hidden="true">
            ·
          </span>
          <span className="text-[#B45309]">{SITE_CONFIG.language}</span>
        </p>

        <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.35rem)] font-bold leading-[1.1] tracking-[-0.03em] text-slate-900">
          Ready to Master{' '}
          <span className="headline-royal-gradient">Meta Ads?</span>
        </h2>

        <p className="mx-auto mt-4 max-w-lg text-base leading-[1.68] text-slate-600 sm:text-lg">
          Start learning Facebook &amp; Instagram advertising today.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button
            type="button"
            onClick={onEnrollClick}
            className="primary-cta-surface inline-flex min-h-[52px] items-center justify-center gap-2 rounded-sm px-9 py-3.5 text-base font-semibold text-white whitespace-nowrap shadow-[0_14px_30px_-12px_rgba(30,64,175,0.5)] transition-transform duration-150 active:scale-[0.98] cursor-pointer"
          >
            <span>
              Join Now — {SITE_CONFIG.currency}
              {SITE_CONFIG.offerPrice}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-5 text-xs font-medium text-slate-500">
          <span className="text-[#1E40AF]">8 Modules</span>
          <span className="mx-2 text-slate-300" aria-hidden="true">
            ·
          </span>
          <span className="text-[#047857]">Lifetime Access</span>
          <span className="mx-2 text-slate-300" aria-hidden="true">
            ·
          </span>
          <span className="text-[#B45309]">Certificate Included</span>
        </p>
      </div>
    </section>
  );
}
