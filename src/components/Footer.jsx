const CURRENT_YEAR = new Date().getFullYear();

export default function Footer({ onOpenInquiry }) {
  return (
    <footer className="bg-cedar text-white/85 py-14 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-3">
          <div className="inline-block bg-white rounded-xl px-3 py-1.5 shadow-sm">
            <img
              src="/images/logo.jpg"
              alt="Avni Global Trades Logo"
              className="h-10 sm:h-11 w-auto object-contain"
            />
          </div>
          <p className="text-xs text-white/60">
            © {CURRENT_YEAR} Avni Global Trades · Fresh Fruits, Vegetables &amp; Whole Spices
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
        </div>
      </div>
    </footer>
  );
}
