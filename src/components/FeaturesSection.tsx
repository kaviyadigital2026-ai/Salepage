import {
  TrendingUp,
  Languages,
  PlayCircle,
  Briefcase,
  Clock,
  ListChecks,
  Award,
} from 'lucide-react';
import {
  COURSE_FEATURES,
  COURSE_IMAGES,
  type FeatureItem,
} from '../data/courseData';
import { SafeImage } from './SafeImage';

const FEATURE_PALETTES = [
  { iconBg: 'bg-blue-50 border-blue-200', iconText: 'text-[#1E40AF]', titleText: 'text-[#1E3A8A]' },
  { iconBg: 'bg-amber-50 border-amber-200', iconText: 'text-[#B45309]', titleText: 'text-[#92400E]' },
  { iconBg: 'bg-emerald-50 border-emerald-200', iconText: 'text-[#047857]', titleText: 'text-[#065F46]' },
  { iconBg: 'bg-indigo-50 border-indigo-200', iconText: 'text-[#4338CA]', titleText: 'text-[#312E81]' },
  { iconBg: 'bg-rose-50 border-rose-200', iconText: 'text-[#BE123C]', titleText: 'text-[#9F1239]' },
  { iconBg: 'bg-teal-50 border-teal-200', iconText: 'text-[#0F766E]', titleText: 'text-[#115E59]' },
];

function renderFeatureIcon(name: FeatureItem['iconName'], colorClass: string) {
  const iconClass = `h-5 w-5 ${colorClass}`;
  switch (name) {
    case 'trending':
      return <TrendingUp className={iconClass} aria-hidden="true" />;
    case 'languages':
      return <Languages className={iconClass} aria-hidden="true" />;
    case 'play':
      return <PlayCircle className={iconClass} aria-hidden="true" />;
    case 'briefcase':
      return <Briefcase className={iconClass} aria-hidden="true" />;
    case 'clock':
      return <Clock className={iconClass} aria-hidden="true" />;
    case 'list':
      return <ListChecks className={iconClass} aria-hidden="true" />;
  }
}

export function FeaturesSection() {
  return (
    <section
      id="benefits"
      className="border-b border-slate-200 bg-[#F4F6FA] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#4338CA]">Features &amp; Benefits</p>
          <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.65rem)] font-bold leading-[1.15] tracking-[-0.025em] text-slate-900">
            Designed for <span className="text-[#047857]">Clear Understanding</span> &amp;{' '}
            <span className="text-[#B45309]">Real Implementation</span>
          </h2>
          <p className="mt-3 text-base leading-[1.65] text-slate-600">
            Focused practical training without fluff, jargon overload, or outdated slides.
          </p>
        </div>

        {/* 6 Feature Cards with distinct tasteful accent font colors */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {COURSE_FEATURES.map((feature, idx) => {
            const palette = FEATURE_PALETTES[idx % FEATURE_PALETTES.length];
            return (
              <article
                key={feature.id}
                className="group rounded-sm border border-slate-200 bg-white p-6 shadow-[0_8px_24px_-18px_rgba(15,23,42,0.16)] transition-colors duration-200 hover:border-slate-300"
              >
                <div
                  className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-sm border ${palette.iconBg}`}
                >
                  {renderFeatureIcon(feature.iconName, palette.iconText)}
                </div>
                <h3 className={`font-display text-lg font-bold ${palette.titleText}`}>
                  {feature.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.65] text-slate-600">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* Certificate Showcase Adjacent to Benefits */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 overflow-hidden rounded-sm border border-amber-200/90 bg-gradient-to-br from-white via-[#FFFDF7] to-amber-50/50 shadow-[0_18px_48px_-28px_rgba(180,83,9,0.22)] lg:grid-cols-12">
          <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#B45309]">
              <Award className="h-4 w-4" aria-hidden="true" />
              <span>Course Completion Certificate</span>
            </div>
            <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Earn Your <span className="text-[#1E40AF]">Verified Completion Certificate</span>
            </h3>
            <p className="mt-4 max-w-xl text-sm leading-[1.7] text-slate-600 sm:text-base">
              Upon finishing all 8 modules, receive a signed digital certificate showcasing your
              practical foundation in Meta Business Setup, Campaign Strategy, Pixel Tracking, and
              Ad Optimization—ideal for LinkedIn profiles, agency interviews, and client pitches.
            </p>
            <p className="mt-5 text-xs font-medium text-slate-500">
              <span className="text-[#047857]">Included at no extra cost</span>
              <span className="mx-2 text-slate-300" aria-hidden="true">
                ·
              </span>
              Digital PDF format
              <span className="mx-2 text-slate-300" aria-hidden="true">
                ·
              </span>
              Shareable on LinkedIn
            </p>
          </div>
          <div className="lg:col-span-5">
            <SafeImage
              src={COURSE_IMAGES.certificatePreview}
              alt="Elegant black and gold embossed completion certificate preview"
              fallbackTitle="Completion Certificate"
              className="aspect-[4/3] h-full w-full object-cover lg:aspect-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
