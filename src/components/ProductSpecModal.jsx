import { useEffect, useRef, useState } from 'react';
import { X, ArrowUpRight, Ship, Plane } from 'lucide-react';
import { MONTHS } from '../data/exportData';

export default function ProductSpecModal({ product, onClose, onInquire }) {
  const closeBtnRef = useRef(null);
  const [freightView, setFreightView] = useState(
    product?.shippingModes?.[0] || 'Sea Reefer'
  );

  useEffect(() => {
    if (!product) return;
    const prevFocus = document.activeElement;
    closeBtnRef.current?.focus();
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
      if (prevFocus && typeof prevFocus.focus === 'function') {
        prevFocus.focus();
      }
    };
  }, [product, onClose]);

  if (!product) return null;

  const isAir = freightView === 'Air Freight';
  const capacityText = isAir
    ? product.containerCapacity.airPallet > 0
      ? `${product.containerCapacity.airPallet} MT per Airline Pallet (LD3/PMC)`
      : 'Sea FCL Recommended'
    : `20ft: ${product.containerCapacity.reefer20} MT · 40ft: ${product.containerCapacity.reefer40} MT`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-ink/45 backdrop-blur-xs p-0 sm:p-4 animate-backdrop-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="spec-modal-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-2xl bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl border border-hairline max-h-[90vh] overflow-y-auto animate-modal-in"
      >
        {/* Clean Editorial Image Header */}
        <div className="relative h-52 sm:h-64 bg-sand">
          <img
            src={product.image}
            alt={product.name}
            className={`w-full h-full object-cover ${product.imageClass || ''}`}
          />
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close specifications"
            className="absolute top-4 right-4 min-w-[44px] min-h-[44px] rounded-full bg-white/95 hover:bg-white text-ink flex items-center justify-center shadow-sm cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Clean Specification Body */}
        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-gold font-medium">
              {product.category} · {product.origin} · HS {product.hsCode}
            </p>
            <h3 id="spec-modal-title" className="font-serif text-3xl text-ink mt-1">
              {product.name}
            </h3>
            <p className="text-xs italic text-muted mt-0.5">{product.botanicalName}</p>
            <p className="text-sm text-muted leading-relaxed mt-3 font-light">
              {product.shortDesc}
            </p>
          </div>

          <dl className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-hairline text-sm">
            <div>
              <dt className="text-xs text-muted">Export Grade</dt>
              <dd className="font-medium text-ink mt-0.5">{product.grade}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Storage &amp; Shelf Life</dt>
              <dd className="font-medium text-ink mt-0.5">
                {product.storageTemp.split('|')[0].trim()} · {product.shelfLife}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Packaging Options</dt>
              <dd className="font-medium text-ink mt-0.5">
                {product.packagingOptions.join(' / ')}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Minimum Order</dt>
              <dd className="font-medium text-ink mt-0.5">
                {product.moq} {product.moqUnit} · {product.fobIndicative}
              </dd>
            </div>
          </dl>

          {/* Interactive Freight Capacity Toggle */}
          <div className="p-4 rounded-2xl bg-sand/70 border border-hairline space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-medium text-ink">Container / Pallet Load</span>
              <div className="inline-flex gap-1 bg-white p-1 rounded-full border border-hairline">
                {product.shippingModes.map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setFreightView(mode)}
                    className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                      freightView === mode
                        ? 'bg-botanical text-white'
                        : 'text-muted hover:text-ink'
                    }`}
                  >
                    {mode === 'Air Freight' ? (
                      <Plane className="w-3 h-3" />
                    ) : (
                      <Ship className="w-3 h-3" />
                    )}
                    {mode}
                  </button>
                ))}
              </div>
            </div>
            <p className="text-xs font-mono text-ink">{capacityText}</p>
          </div>

          {/* Clean Seasonality Strip */}
          <div className="pt-2 border-t border-hairline">
            <div className="flex items-center justify-between text-xs text-muted mb-2.5">
              <span>Annual Harvest Availability</span>
              <span className="font-mono">Green = Peak · Sand = Cold Storage</span>
            </div>
            <div className="grid grid-cols-6 sm:grid-cols-12 gap-1.5">
              {MONTHS.map((m, idx) => {
                const status = product.harvestMonths[idx];
                return (
                  <div
                    key={m}
                    className={`py-1.5 rounded-lg text-center text-[11px] font-mono ${
                      status === 'peak'
                        ? 'bg-botanical text-white'
                        : status === 'available'
                        ? 'bg-sand text-ink'
                        : 'bg-paper text-muted/40 border border-hairline/60'
                    }`}
                  >
                    {m}
                  </div>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onInquire(product);
            }}
            className="w-full py-3.5 px-6 rounded-full bg-cedar hover:bg-botanical text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <span>Quick Quote for {product.name}</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
