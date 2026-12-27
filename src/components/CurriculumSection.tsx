import { useState } from 'react';
import { ChevronDown, CheckCircle2 } from 'lucide-react';
import { COURSE_MODULES } from '../data/courseData';

const INDEX_COLORS = [
  'text-[#1E40AF]',
  'text-[#B45309]',
  'text-[#047857]',
  'text-[#4338CA]',
  'text-[#BE123C]',
  'text-[#0F766E]',
  'text-[#1D4ED8]',
  'text-[#92400E]',
];

export function CurriculumSection() {
  const [openIds, setOpenIds] = useState<number[]>([1]);

  const toggleModule = (id: number) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const allExpanded = openIds.length === COURSE_MODULES.length;

  const toggleAll = () => {
    setOpenIds(allExpanded ? [] : COURSE_MODULES.map((m) => m.id));
  };

  return (
    <section
      id="curriculum"
      className="border-b border-slate-200 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#B45309]">Course Curriculum</p>
            <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.65rem)] font-bold leading-[1.15] tracking-[-0.025em] text-slate-900">
              <span className="text-[#1E40AF]">8 Structured Modules</span> from Setup to{' '}
              <span className="text-[#B45309]">Scaling</span>
            </h2>
            <p className="mt-3 text-base leading-[1.65] text-slate-600">
              Every module is recorded in Tamil with on-screen Ads Manager demonstrations so you
              can implement each campaign layer as you learn.
            </p>
          </div>

          <button
            type="button"
            onClick={toggleAll}
            className="inline-flex min-h-[40px] items-center self-start rounded-sm border border-slate-300 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-700 whitespace-nowrap transition-colors hover:border-[#1E40AF] hover:text-[#1E40AF] md:self-auto cursor-pointer"
          >
            {allExpanded ? 'Collapse All Modules' : 'Expand All Modules'}
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {COURSE_MODULES.map((mod, idx) => {
            const isOpen = openIds.includes(mod.id);
            const numColor = INDEX_COLORS[idx % INDEX_COLORS.length];
            return (
              <article
                key={mod.id}
                className={`overflow-hidden rounded-sm border transition-colors duration-200 ${
                  isOpen
                    ? 'border-[#1E40AF]/40 bg-[#F8FAFF] shadow-[0_12px_32px_-20px_rgba(30,64,175,0.25)]'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleModule(mod.id)}
                  aria-expanded={isOpen}
                  aria-controls={`module-panel-${mod.id}`}
                  className="flex w-full items-start justify-between gap-4 p-5 text-left sm:p-6 cursor-pointer"
                >
                  <div className="flex items-start gap-4">
                    <span className={`mt-0.5 font-mono text-sm font-bold tabular-nums ${numColor}`}>
                      {mod.number}.
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold leading-snug text-slate-900">
                        {mod.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500">
                        {mod.lessons.length} Lessons
                        <span className="mx-2 text-slate-300" aria-hidden="true">
                          ·
                        </span>
                        <span className="tabular-nums">{mod.duration}</span>
                      </p>
                    </div>
                  </div>
                  <ChevronDown
                    aria-hidden="true"
                    className={`mt-1 h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#1E40AF]' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div
                    id={`module-panel-${mod.id}`}
                    className="border-t border-slate-200/80 px-5 pb-6 pt-4 sm:px-6"
                  >
                    <p className="text-sm leading-[1.65] text-slate-600">{mod.summary}</p>

                    <ul className="mt-4 space-y-2.5">
                      {mod.lessons.map((lesson) => (
                        <li key={lesson} className="flex items-start gap-2.5 text-sm text-slate-800">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]"
                            aria-hidden="true"
                          />
                          <span className="leading-[1.55]">{lesson}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-5 border-t border-slate-200/80 pt-3.5 text-xs leading-[1.6] text-slate-600">
                      <span className="font-semibold text-[#B45309]">Practical Outcome:</span>{' '}
                      {mod.practicalOutcome}
                    </p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
