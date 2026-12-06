import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Produce', href: '#produce' },
  { label: 'Seasons', href: '#seasons' },
  { label: 'Standards', href: '#standards' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onOpenInquiry }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
      setScrollProgress(progress);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 bg-paper/90 backdrop-blur-md border-b border-hairline">
      <nav
        aria-label="Primary Navigation"
        className="max-w-6xl mx-auto px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between"
      >
        {/* Botanical Crest + Serif Wordmark */}
        <a href="#" className="flex items-center gap-2.5 group rounded-xl py-1">
          <div className="w-9 h-9 rounded-full bg-cedar text-gold-light flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
            <svg viewBox="0 0 32 32" className="w-5 h-5" fill="none" aria-hidden="true">
              <path
                d="M16 4.5C10.5 9 7.5 14 7.5 19.5C7.5 24 11.3 27.5 16 27.5C20.7 27.5 24.5 24 24.5 19.5C24.5 14 21.5 9 16 4.5Z"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <path
                d="M16 10.5V26.5M16 16.5L20 13M16 20.5L12 17"
                stroke="#ffffff"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-2xl sm:text-[1.7rem] font-semibold tracking-tight text-ink">
              Avani
            </span>
            <span className="text-[10px] font-mono uppercase tracking-[0.24em] text-gold font-medium">
              Exports
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-9">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted hover:text-ink transition-colors duration-200 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-gold hover:after:w-full after:transition-all after:duration-300"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onOpenInquiry(null)}
            className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-cedar hover:bg-botanical text-white text-sm font-medium shadow-sm transition-all duration-200 cursor-pointer active:scale-[0.98]"
          >
            <span>Quick Quote</span>
            <ArrowUpRight className="w-4 h-4 text-gold-light" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full border border-hairline bg-white text-ink hover:bg-sand transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Subtle Scroll Progress Hairline */}
      <div className="h-[2px] w-full bg-transparent overflow-hidden" aria-hidden="true">
        <div
          className="h-full bg-gradient-to-r from-botanical via-gold to-gold-light transition-[width] duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Clean Full-Width Mobile Menu */}
      {mobileOpen && (
        <div className="fixed inset-x-0 top-16 bottom-0 z-50 md:hidden bg-paper px-6 py-8 flex flex-col justify-between border-t border-hairline">
          <div className="space-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between py-4 border-b border-hairline font-serif text-3xl text-ink"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="w-5 h-5 text-gold" />
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenInquiry(null);
            }}
            className="w-full py-4 rounded-full bg-cedar text-white font-medium text-base cursor-pointer"
          >
            Request Quick Quote
          </button>
        </div>
      )}
    </header>
  );
}
