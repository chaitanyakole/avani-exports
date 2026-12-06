import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { EXPORT_PRODUCTS, MONTHS } from '../data/exportData';
import Reveal from './Reveal';

const PILLARS = [
  {
    category: 'Fruits',
    title: 'Tropical Fruits',
    note: 'Ratnagiri Alphonso & Kesar mangoes, Solapur Bhagwa pomegranates, Cavendish bananas, and Nashik seedless grapes.',
    image: '/images/cat-fruits.jpg',
  },
  {
    category: 'Vegetables',
    title: 'Field Vegetables',
    note: 'Cured Nashik red onions, dawn-harvested tender okra, G4 green chillies, and high-dry-matter export potatoes.',
    image: '/images/cat-vegetables.jpg',
  },
  {
    category: 'Spices',
    title: 'Whole Spices',
    note: 'High-curcumin Alleppey turmeric, 99.5% Sortex Unjha cumin, Tellicherry black pepper, and 8mm Idukki cardamom.',
    image: '/images/cat-spices.jpg',
  },
];

const QUARTERS = [
  { id: 'all', label: 'All Year', months: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] },
  { id: 'q1', label: 'Jan – Mar', months: [0, 1, 2] },
  { id: 'q2', label: 'Apr – Jun', months: [3, 4, 5] },
  { id: 'q3', label: 'Jul – Sep', months: [6, 7, 8] },
  { id: 'q4', label: 'Oct – Dec', months: [9, 10, 11] },
];

export default function SeasonalShowcase({ onSelectCategory, onOpenInquiry }) {
  const [quarter, setQuarter] = useState('q4');

  const activeQuarter = QUARTERS.find((q) => q.id === quarter) || QUARTERS[0];

  const peakProducts = EXPORT_PRODUCTS.filter((p) =>
    activeQuarter.months.some((mIdx) => p.harvestMonths[mIdx] === 'peak')
  );

  const handleJump = (category) => {
    onSelectCategory(category);
    const el = document.getElementById('produce');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="seasons" className="relative py-18 sm:py-26 bg-cedar text-white overflow-hidden">
      {/* Subtle Ambient Gold Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[40rem] h-[20rem] rounded-full bg-gold-light/10 blur-3xl"
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-20 relative">
        {/* 3 Visual Category Stories */}
        <div>
          <Reveal className="max-w-xl mb-12">
            <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.2em] text-gold-light font-medium">
              <span className="w-5 h-[1px] bg-gold-light" aria-hidden="true" />
              <span>Three Core Lines</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium text-white mt-2 tracking-tight leading-[1.1]">
              Sourced directly from India’s premier growing belts.
            </h2>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-8">
            {PILLARS.map((item, idx) => (
              <Reveal key={item.category} delay={idx * 90}>
                <button
                  type="button"
                  onClick={() => handleJump(item.category)}
                  className="group text-left space-y-4 cursor-pointer w-full"
                >
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-white/5 border border-white/10">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <h3 className="font-serif text-2xl font-medium text-white group-hover:text-gold-light transition-colors">
                        {item.title}
                      </h3>
                      <ArrowRight className="w-4 h-4 text-white/60 group-hover:text-gold-light group-hover:translate-x-1 transition-all" />
                    </div>
                    <p className="text-sm text-white/70 leading-relaxed">{item.note}</p>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Calm Seasonal Availability Selector */}
        <Reveal className="pt-14 border-t border-white/15">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.2em] text-gold-light font-medium">
                <span className="w-5 h-[1px] bg-gold-light" aria-hidden="true" />
                <span>Harvest Windows</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-white mt-2">
                What’s in Peak Harvest
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {QUARTERS.map((q) => (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setQuarter(q.id)}
                  className={`px-4 py-2 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer ${
                    quarter === q.id
                      ? 'bg-gold-light text-cedar font-semibold shadow-sm'
                      : 'bg-white/10 border border-white/15 text-white/80 hover:bg-white/15 hover:text-white'
                  }`}
                >
                  {q.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {peakProducts.map((product) => {
              const peakMonthsList = product.harvestMonths
                .map((status, idx) => (status === 'peak' ? MONTHS[idx] : null))
                .filter(Boolean)
                .join(' · ');

              return (
                <div
                  key={product.id}
                  className="bg-white/[0.06] hover:bg-white/[0.1] backdrop-blur-xs rounded-2xl p-4 border border-white/10 hover:border-gold-light/40 transition-all duration-200 flex items-center justify-between gap-3.5"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className={`w-12 h-12 rounded-xl object-cover shrink-0 bg-white/10 ${
                        product.imageClass || ''
                      }`}
                    />
                    <div className="min-w-0">
                      <span className="text-[10px] font-mono uppercase text-gold-light block">
                        {product.category}
                      </span>
                      <h3 className="font-serif text-lg font-medium text-white truncate">
                        {product.name}
                      </h3>
                      <p className="text-xs text-white/65 truncate">
                        Peak: {peakMonthsList}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenInquiry(product)}
                    className="shrink-0 px-3.5 py-2 rounded-full border border-white/20 hover:border-gold-light text-xs font-medium text-white hover:text-gold-light transition-colors cursor-pointer"
                  >
                    Quote
                  </button>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
