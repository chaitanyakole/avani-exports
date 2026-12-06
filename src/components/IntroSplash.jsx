import { useEffect, useState } from 'react';

const REDUCED_MOTION =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const BRAND_LETTERS = ['A', 'v', 'a', 'n', 'i'];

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
      aria-label="Avani Exports brand introduction"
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

      {/* Center Choreographed Avani Lockup */}
      <div className="text-center space-y-5 max-w-md flex flex-col items-center">
        {/* Self-drawing Botanical Leaf Crest */}
        <svg
          viewBox="0 0 36 36"
          className="w-9 h-9 text-[#c9a86a]"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M18 4C11.5 9.5 8 15.5 8 21.5C8 26.75 12.48 31 18 31C23.52 31 28 26.75 28 21.5C28 15.5 24.5 9.5 18 4Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
            className="animate-intro-leaf"
          />
          <path
            d="M18 11V30M18 18L22.5 14M18 22.5L13.5 18.5"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            className="animate-intro-leaf"
          />
        </svg>

        {/* Letter-by-Letter Animated "Avani" Name */}
        <h2
          aria-label="Avani"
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
            Sanskrit · “The Living Earth”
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
