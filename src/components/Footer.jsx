import { RotateCcw, Inbox } from 'lucide-react';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer({
  onOpenInquiry,
  onReplayIntro,
  inquiryCount = 0,
  onOpenInquiries,
}) {
  return (
    <footer className="bg-cedar text-white/85 py-14 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-2xl font-medium text-white">Avani</span>
            <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-gold-light">
              Exports
            </span>
          </div>
          <p className="text-xs text-white/60 mt-1.5">
            © {CURRENT_YEAR} Avani Agro Exports Pvt. Ltd. · Fresh Fruits, Vegetables &amp; Whole Spices
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm text-white/75">
          <a href="#produce" className="hover:text-white transition-colors">Produce</a>
          <a href="#seasons" className="hover:text-white transition-colors">Seasons</a>
          <a href="#standards" className="hover:text-white transition-colors">Standards</a>
          <button
            type="button"
            onClick={() => onOpenInquiry(null)}
            className="text-gold-light font-medium hover:underline cursor-pointer"
          >
            Quick Quote
          </button>
          <button
            type="button"
            onClick={onOpenInquiries}
            className="inline-flex items-center gap-1.5 text-xs text-white/75 hover:text-white transition-colors cursor-pointer"
          >
            <Inbox className="w-3.5 h-3.5 text-gold-light" />
            <span>Saved Inquiries ({inquiryCount})</span>
          </button>
          <button
            type="button"
            onClick={onReplayIntro}
            className="inline-flex items-center gap-1.5 text-xs text-white/60 hover:text-white transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Replay Intro
          </button>
        </div>
      </div>
    </footer>
  );
}
