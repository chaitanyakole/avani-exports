import Reveal from './Reveal';

export default function BrandIntro() {
  return (
    <section
      aria-labelledby="avani-intro-heading"
      className="relative py-16 sm:py-22 bg-sand/75 border-b border-hairline overflow-hidden"
    >
      {/* Subtle Oversized Decorative Serif Watermark */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none font-serif italic text-[9rem] sm:text-[13rem] leading-none text-ink/[0.03] absolute -right-6 -bottom-6"
      >
        Avani
      </span>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative">
        <Reveal className="grid lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* Left: Name Origin & Display Title */}
          <div className="lg:col-span-5 space-y-3">
            <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.2em] text-gold font-medium">
              <span className="w-5 h-[1px] bg-gold" aria-hidden="true" />
              <span>Avani · /əˈvʌni/ · Sanskrit for “The Earth”</span>
            </div>
            <h2
              id="avani-intro-heading"
              className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-medium text-ink leading-[1.12]"
            >
              Named for the earth that{' '}
              <span className="italic font-normal text-botanical">nourishes every crop.</span>
            </h2>
          </div>

          {/* Right: Calm Editorial Story */}
          <div className="lg:col-span-7 space-y-4 text-base sm:text-lg text-muted leading-relaxed">
            <p>
              In Sanskrit, <strong className="font-semibold text-ink">Avani</strong> means{' '}
              <em className="italic text-ink">the living Earth</em>—a tribute to the rich
              alluvial valleys, volcanic soils, and tropical spice hills where our partner
              farmers cultivate each harvest.
            </p>
            <p className="text-sm sm:text-base">
              Founded to connect India’s finest growers directly with global buyers, Avani
              Exports pairs generational agricultural heritage with modern cold-chain
              discipline, transparent grading, and effortless international trade.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
