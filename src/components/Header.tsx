import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onEnrollClick: () => void;
}

const NAV_LINKS = [
  { label: 'Overview', href: '#overview' },
  { label: 'Curriculum', href: '#curriculum' },
  { label: 'Benefits', href: '#benefits' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
];

export function Header({ onEnrollClick }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'border-b border-slate-200 bg-white/95 backdrop-blur-md shadow-[0_2px_12px_-6px_rgba(15,23,42,0.08)]'
          : 'border-b border-slate-200/70 bg-white/85 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-end md:justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#1E40AF]"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-[#1E40AF] transition-transform duration-200 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onEnrollClick}
            className="primary-cta-surface inline-flex min-h-[40px] items-center justify-center rounded-sm px-5 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-sm transition-transform duration-150 active:scale-[0.98] cursor-pointer"
          >
            Enroll Now
          </button>
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-slate-300 text-slate-900 md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-slate-200 bg-white px-4 py-4 md:hidden"
        >
          <div className="flex flex-col divide-y divide-slate-100">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMobileMenu}
                className="flex min-h-[44px] items-center text-sm font-medium text-slate-700 transition-colors hover:text-[#1E40AF]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={closeMobileMenu}
              className="flex min-h-[44px] items-center text-sm font-medium text-slate-700 transition-colors hover:text-[#1E40AF]"
            >
              Contact
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
