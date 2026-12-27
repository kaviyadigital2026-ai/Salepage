import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/courseData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="border-b border-slate-200 bg-[#F4F6FA] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold text-[#1E40AF]">Frequently Asked Questions</p>
          <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.65rem)] font-bold leading-[1.15] tracking-[-0.025em] text-slate-900">
            Clear Answers <span className="text-[#B45309]">Before You Join</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base leading-[1.65] text-slate-600">
            Everything you need to know about language, access, mobile playback, and
            certification.
          </p>
        </div>

        <div className="mt-10 divide-y divide-slate-200 border-y border-slate-200 bg-white px-5 sm:px-8 rounded-sm shadow-[0_10px_28px_-22px_rgba(15,23,42,0.14)]">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${item.id}`}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#1E40AF] cursor-pointer"
                >
                  <span
                    className={`font-display text-base font-semibold sm:text-lg ${
                      isOpen ? 'text-[#1E40AF]' : 'text-slate-900'
                    }`}
                  >
                    {item.question}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#B45309]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div
                    id={`faq-answer-${item.id}`}
                    className="pb-6 pr-8 text-sm leading-[1.7] text-slate-600 sm:text-base"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
