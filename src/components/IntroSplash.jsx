import { useEffect, useState } from 'react';

const BRAND_LETTERS = ['A', 'v', 'n', 'i'];

export default function IntroSplash({ onComplete }) {
  const [phase, setPhase] = useState('enter');
  const [reducedMotion] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    const holdMs = reducedMotion ? 1200 : 1850;
    const exitDurationMs = reducedMotion ? 450 : 800;

    const liftTimer = setTimeout(() => {
      setPhase('exit');
      onComplete?.();
    }, holdMs);

    const doneTimer = setTimeout(() => {
      setPhase('done');
    }, holdMs + exitDurationMs);

    const handleKey = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        setPhase('exit');
        onComplete?.();
        setTimeout(() => setPhase('done'), exitDurationMs);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      clearTimeout(liftTimer);
      clearTimeout(doneTimer);
      window.removeEventListener('keydown', handleKey);
    };
  }, [onComplete, reducedMotion]);

  if (phase === 'done') return null;

  const handleSkip = () => {
    setPhase('exit');
    onComplete?.();
    setTimeout(() => setPhase('done'), reducedMotion ? 450 : 800);
  };

  return (
    <div
      aria-label="Avni Global Trades brand introduction"
      className={`fixed inset-0 z-[60] bg-paper text-ink border-b border-hairline flex flex-col items-center justify-center px-6 ${
        reducedMotion
          ? `transition-opacity duration-500 ${
              phase === 'exit' ? 'opacity-0 pointer-events-none' : 'opacity-100'
            }`
          : `transition-transform duration-[800ms] ease-[cubic-bezier(0.77,0,0.175,1)] ${
              phase === 'exit' ? '-translate-y-full pointer-events-none' : 'translate-y-0'
            }`
      }`}
    >
      {/* Subtle Skip Control */}
      <button
        type="button"
        onClick={handleSkip}
        className="absolute top-6 right-6 text-xs font-mono uppercase tracking-[0.2em] text-muted hover:text-ink transition-colors cursor-pointer px-3.5 py-1.5 rounded-full border border-hairline bg-white/70"
      >
        Skip
      </button>

      {/* Center Choreographed Avni Lockup */}
      <div className="text-center space-y-5 max-w-md flex flex-col items-center">
        {/* Seamless Blended Logo */}
        <div className={reducedMotion ? '' : 'animate-fade-up'}>
          <img
            src="/images/logo.jpg"
            alt="Avni Global Trades"
            className="h-28 sm:h-36 w-auto object-contain mix-blend-multiply"
          />
        </div>

        {/* Letter-by-Letter Animated "Avni" Name */}
        <h2
          aria-label="Avni Global Trades"
          className="font-serif text-5xl sm:text-6xl lg:text-7xl font-medium tracking-tight text-cedar flex items-baseline justify-center overflow-hidden py-1"
        >
          {BRAND_LETTERS.map((char, idx) => (
            <span
              key={`${char}-${idx}`}
              style={reducedMotion ? undefined : { animationDelay: `${160 + idx * 85}ms` }}
              className={reducedMotion ? 'inline-block' : 'animate-intro-letter'}
            >
              {char}
            </span>
          ))}
        </h2>

        {/* Center-Out Expanding Gold Rule */}
        <div className="w-44 h-[1px] bg-hairline overflow-hidden rounded-full">
          <div className={`h-full bg-gold ${reducedMotion ? '' : 'animate-intro-line'}`} />
        </div>

        <div className="overflow-hidden space-y-1.5">
          <p
            style={reducedMotion ? undefined : { animationDelay: '620ms' }}
            className={`${
              reducedMotion ? '' : 'animate-intro-word'
            } text-[11px] font-mono uppercase tracking-[0.32em] text-gold font-medium`}
          >
            Global Trades · “The Living Earth”
          </p>
          <p
            style={reducedMotion ? undefined : { animationDelay: '740ms' }}
            className={`${
              reducedMotion ? '' : 'animate-intro-word'
            } text-xs sm:text-sm uppercase tracking-[0.26em] text-muted`}
          >
            Fruits · Vegetables · Spices
          </p>
        </div>
      </div>
    </div>
  );
}
