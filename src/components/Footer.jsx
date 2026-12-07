const CURRENT_YEAR = new Date().getFullYear();

export default function Footer({ onOpenInquiry }) {
  return (
    <footer className="bg-sand text-ink py-14 border-t border-hairline">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-2.5">
          <img
            src="/images/logo.png"
            alt="Anvi Global Trades Logo"
            className="h-12 sm:h-14 w-auto object-contain mix-blend-multiply"
          />
          <p className="text-xs text-muted">
            © {CURRENT_YEAR} Anvi Global Trades · Fresh Fruits, Vegetables &amp; Whole Spices
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm text-muted">
          <a href="#produce" className="hover:text-ink transition-colors">Produce</a>
          <a href="#seasons" className="hover:text-ink transition-colors">Seasons</a>
          <a href="#standards" className="hover:text-ink transition-colors">Standards</a>
          <button
            type="button"
            onClick={() => onOpenInquiry(null)}
            className="text-botanical font-semibold hover:underline cursor-pointer"
          >
            Quick Quote
          </button>
        </div>
      </div>
    </footer>
  );
}
