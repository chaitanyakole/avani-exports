import { useMemo, useState } from 'react';
import { Search, X, ArrowUpRight } from 'lucide-react';
import { EXPORT_PRODUCTS } from '../data/exportData';
import Reveal from './Reveal';

const CATEGORIES = ['All', 'Fruits', 'Vegetables', 'Spices'];

export default function ProductCatalog({
  selectedCategory,
  onSelectCategory,
  onOpenSpecs,
  onOpenInquiry,
}) {
  const [searchQuery, setSearchQuery] = useState('');

  const categoryCounts = useMemo(() => {
    const counts = { All: EXPORT_PRODUCTS.length, Fruits: 0, Vegetables: 0, Spices: 0 };
    EXPORT_PRODUCTS.forEach((p) => {
      if (counts[p.category] !== undefined) counts[p.category] += 1;
    });
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return EXPORT_PRODUCTS.filter((p) => {
      if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.origin.toLowerCase().includes(q) ||
        p.hsCode.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section id="produce" className="py-18 sm:py-26 bg-paper">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Title + Controls */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.2em] text-gold font-medium">
              <span className="w-5 h-[1px] bg-gold" aria-hidden="true" />
              <span>Export Catalog</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium text-ink mt-2 tracking-tight">
              Curated Produce &amp; Spices
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            {/* Sleek Category Switcher */}
            <div
              className="inline-flex items-center gap-1 p-1 rounded-full bg-sand border border-hairline overflow-x-auto max-w-full"
              role="tablist"
              aria-label="Filter export produce by category"
            >
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => onSelectCategory(cat)}
                    className={`px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-cedar text-white shadow-xs'
                        : 'text-muted hover:text-ink'
                    }`}
                  >
                    {cat} <span className="opacity-70 text-[11px]">({categoryCounts[cat]})</span>
                  </button>
                );
              })}
            </div>

            {/* Minimal Search Input */}
            <div className="relative sm:w-56">
              <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search item or HS..."
                aria-label="Search produce or HS code"
                className="w-full pl-9 pr-8 py-2.5 rounded-full bg-white border border-hairline text-sm text-ink placeholder:text-muted/70 focus:border-botanical transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-muted hover:text-ink cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </Reveal>

        {/* Elevated Gallery Cards */}
        {filteredProducts.length === 0 ? (
          <div className="py-16 text-center bg-white border border-dashed border-hairline rounded-3xl">
            <p className="font-serif text-2xl text-ink">No matching produce found</p>
            <button
              type="button"
              onClick={() => {
                onSelectCategory('All');
                setSearchQuery('');
              }}
              className="mt-3 text-sm font-medium text-botanical underline underline-offset-4 cursor-pointer"
            >
              Show all items
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {filteredProducts.map((product, index) => (
              <Reveal
                key={product.id}
                delay={(index % 3) * 70}
                as="article"
                className="group bg-white rounded-3xl p-4 border border-hairline hover:border-gold/40 hover:shadow-xl hover:shadow-cedar/5 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Framed Produce Photo */}
                  <button
                    type="button"
                    onClick={() => onOpenSpecs(product)}
                    className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-sand block text-left cursor-pointer"
                    aria-label={`View specifications for ${product.name}`}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className={`w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05] ${
                        product.imageClass || ''
                      }`}
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-xs text-[10px] font-mono uppercase tracking-wider text-ink font-medium">
                      {product.badge}
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-cedar/90 backdrop-blur-xs text-white text-xs font-medium opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-xs"
                    >
                      View Specs
                    </span>
                  </button>

                  {/* Card Body */}
                  <div className="px-1.5 pt-4 space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-muted">
                      <span>{product.category} · {product.origin.split(',')[0]}</span>
                      <span className="text-gold font-medium">HS {product.hsCode}</span>
                    </div>

                    <h3 className="font-serif text-2xl font-medium text-ink group-hover:text-botanical transition-colors duration-200">
                      {product.name}
                    </h3>

                    <p className="text-sm text-muted line-clamp-2 leading-relaxed">
                      {product.shortDesc}
                    </p>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="mx-1.5 mt-4 pt-3.5 border-t border-hairline flex items-center justify-between text-xs sm:text-sm">
                  <span className="font-mono text-muted text-xs">
                    MOQ {product.moq} {product.moqUnit}
                  </span>

                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => onOpenSpecs(product)}
                      className="text-muted hover:text-ink font-medium transition-colors cursor-pointer"
                    >
                      Specs
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenInquiry(product)}
                      className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-sand hover:bg-cedar text-ink hover:text-white font-medium transition-colors duration-200 cursor-pointer"
                    >
                      <span>Inquire</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
