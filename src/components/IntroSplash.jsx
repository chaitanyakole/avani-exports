import { useEffect, useState } from 'react';

const REDUCED_MOTION =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const BRAND_LETTERS = ['A', 'v', 'n', 'i'];

export default function IntroSplash({ onComplete }) {
  const [phase, setPhase] = useState(REDUCED_MOTION ? 'done' : 'enter');

  useEffect(() => {
    if (REDUCED_MOTION) {
      onComplete?.();
      return;
    }

    const liftTimer = setTimeout(() => {
      setPhase('exit');
      onComplete?.();
    }, 1850);

    const doneTimer = setTimeout(() => {
      setPhase('done');
    }, 2650);

    const handleKey = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        setPhase('exit');
        onComplete?.();
        setTimeout(() => setPhase('done'), 650);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      clearTimeout(liftTimer);
      clearTimeout(doneTimer);
      window.removeEventListener('keydown', handleKey);
    };
  }, [onComplete]);

  if (phase === 'done') return null;

  const handleSkip = () => {
    setPhase('exit');
    onComplete?.();
    setTimeout(() => setPhase('done'), 650);
  };

  return (
    <div
      aria-label="Avni Global Trades brand introduction"
      className={`fixed inset-0 z-[60] bg-[#13261d] text-[#fcfcfb] flex flex-col items-center justify-center px-6 transition-transform duration-[800ms] ease-[cubic-bezier(0.77,0,0.175,1)] ${
        phase === 'exit' ? '-translate-y-full pointer-events-none' : 'translate-y-0'
      }`}
    >
      {/* Subtle Skip Control */}
      <button
        type="button"
        onClick={handleSkip}
        className="absolute top-6 right-6 text-xs font-mono uppercase tracking-[0.2em] text-white/55 hover:text-white transition-colors cursor-pointer px-3 py-1.5 rounded-full border border-white/15"
      >
        Skip
      </button>

      {/* Center Choreographed Avni Lockup */}
      <div className="text-center space-y-5 max-w-md flex flex-col items-center">
        {/* Brand Logo Crest */}
        <div className="animate-fade-up bg-white rounded-2xl px-5 py-3 shadow-2xl border border-white/20">
          <img
            src="/images/logo.jpg"
            alt="Avni Global Trades"
            className="h-20 sm:h-24 w-auto object-contain"
          />
        </div>

        {/* Letter-by-Letter Animated "Avni" Name */}
        <h2
          aria-label="Avni Global Trades"
          className="font-serif text-6xl sm:text-7xl lg:text-8xl font-normal tracking-tight text-white flex items-baseline justify-center overflow-hidden py-1"
        >
          {BRAND_LETTERS.map((char, idx) => (
            <span
              key={`${char}-${idx}`}
              style={{ animationDelay: `${160 + idx * 85}ms` }}
              className="animate-intro-letter"
            >
              {char}
            </span>
          ))}
        </h2>

        {/* Center-Out Expanding Gold Rule */}
        <div className="w-44 h-[1px] bg-white/15 overflow-hidden rounded-full">
          <div className="h-full bg-[#c9a86a] animate-intro-line" />
        </div>

        <div className="overflow-hidden space-y-1.5">
          <p
            style={{ animationDelay: '620ms' }}
            className="animate-intro-word text-[11px] font-mono uppercase tracking-[0.32em] text-[#a8c5b5]"
          >
            Global Trades · “The Living Earth”
          </p>
          <p
            style={{ animationDelay: '740ms' }}
            className="animate-intro-word text-xs sm:text-sm uppercase tracking-[0.26em] text-white/75 font-light"
          >
            Fruits · Vegetables · Spices
          </p>
        </div>
      </div>
    </div>
  );
}
