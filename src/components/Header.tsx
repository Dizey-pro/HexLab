import {Menu, X} from 'lucide-react';
import {useState} from 'react';
import {PROFILE} from '../data/portfolio';
import {BrandMark} from './BrandMark';

const NAV_LINKS = [
  {label: 'Projects', href: '#projects'},
  {label: 'Experience', href: '#experience'},
  {label: 'Process', href: '#process'},
  {label: 'Contact', href: '#contact'},
] as const;

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#050505]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="flex shrink-0 items-center gap-3 whitespace-nowrap text-[#F4F1EC] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D11D24]"
        >
          <BrandMark size={28} accent />
          <span className="font-display text-xl tracking-wide uppercase">
            {PROFILE.brandName}
          </span>
        </a>

        {/* Zone 2: 4 Single-line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 whitespace-nowrap text-sm font-medium text-zinc-300 underline-offset-4 transition-colors duration-150 hover:text-[#F4F1EC] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D11D24]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#contact"
            className="hidden shrink-0 whitespace-nowrap bg-[#D11D24] px-4 py-2 text-xs font-semibold tracking-wide text-white uppercase transition-colors duration-150 hover:bg-[#b5171d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:inline-flex"
          >
            Start a Project
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-[#F4F1EC] transition-colors hover:border-white/30 md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-white/10 bg-[#0A0A0C] px-6 py-4 md:hidden"
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-sm font-medium text-zinc-200 transition-colors hover:text-[#D11D24]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-1 inline-flex w-full items-center justify-center bg-[#D11D24] px-4 py-2.5 text-xs font-semibold tracking-wide text-white uppercase"
            >
              Start a Project
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
