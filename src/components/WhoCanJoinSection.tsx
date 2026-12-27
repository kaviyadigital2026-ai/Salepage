import { GraduationCap, Laptop, Store, Compass, Rocket } from 'lucide-react';
import { AUDIENCE_ITEMS, type AudienceItem } from '../data/courseData';

const AUDIENCE_PALETTES = [
  { iconBg: 'bg-blue-50 border-blue-200', iconText: 'text-[#1E40AF]', subtitleText: 'text-[#1D4ED8]', numText: 'text-[#1E40AF]/60' },
  { iconBg: 'bg-amber-50 border-amber-200', iconText: 'text-[#B45309]', subtitleText: 'text-[#92400E]', numText: 'text-[#B45309]/60' },
  { iconBg: 'bg-emerald-50 border-emerald-200', iconText: 'text-[#047857]', subtitleText: 'text-[#065F46]', numText: 'text-[#047857]/60' },
  { iconBg: 'bg-indigo-50 border-indigo-200', iconText: 'text-[#4338CA]', subtitleText: 'text-[#3730A3]', numText: 'text-[#4338CA]/60' },
  { iconBg: 'bg-rose-50 border-rose-200', iconText: 'text-[#BE123C]', subtitleText: 'text-[#9F1239]', numText: 'text-[#BE123C]/60' },
];

function renderAudienceIcon(name: AudienceItem['iconName'], colorClass: string) {
  const iconClass = `h-5 w-5 ${colorClass}`;
  switch (name) {
    case 'graduation':
      return <GraduationCap className={iconClass} aria-hidden="true" />;
    case 'laptop':
      return <Laptop className={iconClass} aria-hidden="true" />;
    case 'store':
      return <Store className={iconClass} aria-hidden="true" />;
    case 'compass':
      return <Compass className={iconClass} aria-hidden="true" />;
    case 'rocket':
      return <Rocket className={iconClass} aria-hidden="true" />;
  }
}

export function WhoCanJoinSection() {
  return (
    <section
      id="who-can-join"
      className="border-b border-slate-200 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#BE123C]">Who Can Join?</p>
          <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.65rem)] font-bold leading-[1.15] tracking-[-0.025em] text-slate-900">
            Built for Learners Ready to Turn{' '}
            <span className="text-[#1E40AF]">Ad Spend</span> into{' '}
            <span className="text-[#047857]">Results</span>
          </h2>
          <p className="mt-3 text-base leading-[1.65] text-slate-600">
            Whether you are building your first career skill or managing your own brand budget,
            this structured Tamil roadmap meets you where you are.
          </p>
        </div>

        {/* Balanced asymmetric grid: 3 cards on row 1, 2 wider cards on row 2 */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
          {AUDIENCE_ITEMS.map((item, idx) => {
            const colSpan = idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
            const palette = AUDIENCE_PALETTES[idx % AUDIENCE_PALETTES.length];
            return (
              <article
                key={item.id}
                className={`flex flex-col justify-between rounded-sm border border-slate-200 bg-[#FAFAFC] p-6 transition-colors duration-200 hover:border-slate-300 hover:bg-white ${colSpan}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-sm border ${palette.iconBg}`}
                    >
                      {renderAudienceIcon(item.iconName, palette.iconText)}
                    </div>
                    <span className={`font-mono text-xs font-semibold tabular-nums ${palette.numText}`}>
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className={`mt-1 text-xs font-semibold ${palette.subtitleText}`}>
                    {item.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-[1.65] text-slate-600">{item.description}</p>
                </div>

                <p className="mt-5 border-t border-slate-200/80 pt-3.5 text-xs text-slate-700">
                  <span className="font-semibold text-slate-500">Outcome: </span>
                  {item.outcome}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
