import { ArrowRight, Sprout } from 'lucide-react';
import Reveal from './Reveal';

const CORRIDORS = [
  'Cold-Chain Reefer FCL',
  'Priority Air Freight',
  'Direct Farm Sourcing',
  'Custom Export Packing',
  'FOB · CIF · CFR',
  'APEDA Certified',
  'GlobalG.A.P.',
  'ISO 22000:2018',
  'Phytosanitary Cleared',
];

export default function Hero({ onOpenInquiry, ready = true }) {
  return (
    <section className="relative pt-10 pb-14 sm:pt-16 sm:pb-20 overflow-hidden">
      {/* Subtle Ambient Warm Silk Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[32rem] h-[32rem] rounded-full bg-gold/10 blur-3xl"
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Typography Column */}
          <div className="lg:col-span-6 space-y-6">
            <div
              style={{ animationDelay: '40ms' }}
              className={`${
                ready ? 'animate-fade-up' : 'opacity-0'
              } inline-flex items-center gap-3 text-xs font-mono uppercase tracking-[0.22em] text-gold font-medium`}
            >
              <span className="w-7 h-[1px] bg-gold" aria-hidden="true" />
              <span>Anvi Global Trades · Agro Exports</span>
            </div>

            <h1
              style={{ animationDelay: '120ms' }}
              className={`${
                ready ? 'animate-fade-up' : 'opacity-0'
              } font-serif text-5xl sm:text-6xl lg:text-[4.35rem] font-medium text-ink leading-[1.03] tracking-[-0.02em]`}
            >
              Fresh harvests, shipped with{' '}
              <span className="italic font-normal text-botanical">quiet precision.</span>
            </h1>

            <p
              style={{ animationDelay: '200ms' }}
              className={`${
                ready ? 'animate-fade-up' : 'opacity-0'
              } text-base sm:text-lg text-muted leading-relaxed max-w-lg`}
            >
              Direct-from-farm tropical fruits, crisp field vegetables, and whole spices.
              Graded at source, pre-cooled within hours, and delivered worldwide.
            </p>

            <div
              style={{ animationDelay: '280ms' }}
              className={`${
                ready ? 'animate-fade-up' : 'opacity-0'
              } flex flex-wrap items-center gap-3.5 pt-1`}
            >
              <a
                href="#produce"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-cedar hover:bg-botanical text-white text-sm font-semibold shadow-md shadow-cedar/15 transition-all duration-200 cursor-pointer active:scale-[0.98]"
              >
                <span>Browse Produce</span>
                <ArrowRight className="w-4 h-4 text-gold-light group-hover:translate-x-0.5 transition-transform" />
              </a>

              <button
                type="button"
                onClick={() => onOpenInquiry(null)}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-hairline hover:border-botanical/40 bg-white text-ink text-sm font-semibold transition-all duration-200 cursor-pointer active:scale-[0.98]"
              >
                Request Export Quote
              </button>
            </div>

            {/* Compact Editorial Metrics */}
            <Reveal delay={180} className="grid grid-cols-3 gap-4 pt-6 border-t border-hairline">
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-ink">38+</p>
                <p className="text-xs text-muted mt-0.5">Destination Ports</p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-ink">4 hrs</p>
                <p className="text-xs text-muted mt-0.5">Farm to Precool</p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-ink">100%</p>
                <p className="text-xs text-muted mt-0.5">MRL Lab Cleared</p>
              </div>
            </Reveal>
          </div>

          {/* Right Sculptural Framed Photography */}
          <div className="lg:col-span-6">
            <div className="relative rounded-[2rem] overflow-hidden bg-sand aspect-[4/3] sm:aspect-[5/4] shadow-2xl shadow-cedar/10 border border-hairline">
              <img
                src="/images/hero-harvest.jpg"
                alt="Export-grade mangoes, pomegranates, red onions, green chillies, and whole spices packed for international shipment"
                className={`w-full h-full object-cover ${
                  ready ? 'animate-image-settle' : 'opacity-0'
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-cedar/35 via-transparent to-transparent pointer-events-none" />

              {/* Single Clean Floating Harvest Pill */}
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-white/90 backdrop-blur-md px-4 py-2.5 rounded-full border border-white/60 shadow-sm inline-flex items-center gap-2 text-xs font-medium text-ink">
                <Sprout className="w-3.5 h-3.5 text-gold shrink-0" />
                <span>Direct Farm Harvest · Cold-Chain Packed</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Calm Minimalist Port & Certification Ticker */}
      <div className="mt-14 border-y border-hairline bg-sand/60 py-3.5 overflow-hidden">
        <div className="animate-marquee flex items-center gap-10 text-xs font-mono uppercase tracking-[0.2em] text-muted">
          {[...CORRIDORS, ...CORRIDORS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-10 whitespace-nowrap">
              <span>{item}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-gold/60" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
