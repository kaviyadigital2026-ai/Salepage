import { SITE_CONFIG } from '../data/courseData';

const FOOTER_LINKS = [
  { label: 'Overview', href: '#overview' },
  { label: 'Curriculum', href: '#curriculum' },
  { label: 'Benefits', href: '#benefits' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  return (
    <footer className="bg-[#F4F6FA] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-slate-200 pb-8 md:flex-row md:items-center">
          <div>
            <a
              href="#top"
              className="font-display text-xl font-bold tracking-tight text-[#1E3A8A]"
            >
              {SITE_CONFIG.courseTitle}
            </a>
            <p className="mt-1.5 text-xs text-slate-600">
              Beginner to Advanced ({SITE_CONFIG.language})
              <span className="mx-2 text-slate-300" aria-hidden="true">
                ·
              </span>
              <span className="text-[#B45309] font-medium">{SITE_CONFIG.location}</span>
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-medium transition-colors hover:text-[#1E40AF]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-3 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            &copy; {SITE_CONFIG.copyrightYear} {SITE_CONFIG.courseTitle}. All rights reserved.
          </p>
          <p>
            This course is independently created and is not affiliated with or endorsed by Meta
            Platforms, Inc.
          </p>
        </div>
      </div>
    </footer>
  );
}
