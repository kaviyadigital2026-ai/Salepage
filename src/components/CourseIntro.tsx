const VALUE_PILLARS = [
  {
    index: '01',
    indexColor: 'text-[#1E40AF]',
    titleColor: 'text-[#1E3A8A]',
    title: 'For Students & Career Starters',
    text: 'Paid advertising is one of the fastest ways to prove real commercial value to employers, startups, and marketing agencies.',
  },
  {
    index: '02',
    indexColor: 'text-[#B45309]',
    titleColor: 'text-[#92400E]',
    title: 'For Freelancers & Consultants',
    text: 'Businesses happily pay recurring monthly retainers when you bring them predictable WhatsApp chats, leads, and product sales.',
  },
  {
    index: '03',
    indexColor: 'text-[#047857]',
    titleColor: 'text-[#065F46]',
    title: 'For Business Owners',
    text: 'Stop depending purely on viral reels or word of mouth. Put your offer directly in front of local and regional buyers daily.',
  },
];

export function CourseIntro() {
  return (
    <section
      id="overview"
      className="border-b border-slate-200 bg-[#F4F6FA] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          {/* Narrative Explanation */}
          <div className="flex flex-col justify-center">
            <p className="text-sm font-semibold text-[#047857]">Course Introduction</p>
            <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.65rem)] font-bold leading-[1.15] tracking-[-0.025em] text-slate-900">
              What Are <span className="text-[#1E40AF]">Meta Ads</span> — and Why Every Modern
              Marketer Needs This Skill
            </h2>

            {/* Three Hairline-Separated Value Pillars */}
            <div className="mt-8 border-t border-slate-200 pt-8">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              {VALUE_PILLARS.map((pillar) => (
                <div key={pillar.index} className="flex flex-col">
                  <span className={`font-mono text-xs font-semibold tabular-nums ${pillar.indexColor}`}>
                    {pillar.index}.
                  </span>
                  <h3 className={`mt-2 font-display text-base font-bold ${pillar.titleColor}`}>
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.6] text-slate-600">{pillar.text}</p>
                </div>
              ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
