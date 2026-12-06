import { useEffect, useRef, useState } from 'react';
import { X, MessageCircle, CheckCircle2, ArrowRight } from 'lucide-react';
import { EXPORT_PRODUCTS } from '../data/exportData';

const WHATSAPP_NUMBER = '912248907720';

export default function QuickInquiryModal({ isOpen, initialProduct, onClose }) {
  const [form, setForm] = useState({
    product: initialProduct?.name || EXPORT_PRODUCTS[0].name,
    quantity: initialProduct ? `${initialProduct.defaultQty} ${initialProduct.moqUnit}` : '5 MT',
    incoterm: 'CIF',
    destination: '',
    contact: '',
    name: '',
  });
  const [sent, setSent] = useState(false);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hello Avani Exports, requesting a ${form.incoterm} quote for ${form.product} (${form.quantity}) to ${
      form.destination || 'our destination port'
    }. Contact: ${form.name || ''} (${form.contact || ''})`
  )}`;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-ink/45 backdrop-blur-xs p-0 sm:p-4 animate-backdrop-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-inquiry-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-lg bg-white rounded-t-3xl sm:rounded-3xl p-6 sm:p-8 shadow-2xl border border-hairline max-h-[90vh] overflow-y-auto animate-modal-in"
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-hairline">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-gold font-medium">
              Fast Export Quote
            </p>
            <h2 id="quick-inquiry-title" className="font-serif text-2xl text-ink mt-1">
              Quick Product Inquiry
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close inquiry popup"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:bg-sand text-ink cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {sent ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-sand mx-auto flex items-center justify-center text-botanical">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-2xl text-ink">Quote Request Sent</h3>
            <p className="text-sm text-muted leading-relaxed">
              We received your inquiry for <strong className="text-ink">{form.product}</strong> ({form.quantity}, {form.incoterm}) to{' '}
              <strong className="text-ink">{form.destination}</strong>. Our trade desk will reply within 4 business hours.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 px-5 rounded-full bg-botanical text-white text-sm font-medium inline-flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                Open in WhatsApp
              </a>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-3 px-5 rounded-full border border-hairline text-ink text-sm font-medium cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="pt-5 space-y-4">
            <div>
              <label htmlFor="qi-product" className="block text-xs font-medium text-ink mb-1.5">
                Product
              </label>
              <select
                id="qi-product"
                value={form.product}
                onChange={(e) => setForm({ ...form, product: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-paper border border-hairline text-sm text-ink focus:border-botanical"
              >
                {EXPORT_PRODUCTS.map((p) => (
                  <option key={p.id} value={p.name}>
                    {p.name} (HS {p.hsCode})
                  </option>
                ))}
                <option value="Mixed Export Shipment">Mixed Export Shipment</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="qi-qty" className="block text-xs font-medium text-ink mb-1.5">
                  Quantity
                </label>
                <input
                  id="qi-qty"
                  type="text"
                  required
                  value={form.quantity}
                  onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                  placeholder="e.g. 5 MT"
                  className="w-full px-4 py-3 rounded-xl bg-paper border border-hairline text-sm text-ink focus:border-botanical"
                />
              </div>
              <div>
                <label htmlFor="qi-term" className="block text-xs font-medium text-ink mb-1.5">
                  Incoterm
                </label>
                <select
                  id="qi-term"
                  value={form.incoterm}
                  onChange={(e) => setForm({ ...form, incoterm: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-paper border border-hairline text-sm text-ink focus:border-botanical"
                >
                  <option value="CIF">CIF (Port)</option>
                  <option value="FOB">FOB (India)</option>
                  <option value="CFR">CFR</option>
                  <option value="Air">Air Freight</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="qi-dest" className="block text-xs font-medium text-ink mb-1.5">
                Destination Port / Country *
              </label>
              <input
                id="qi-dest"
                type="text"
                required
                value={form.destination}
                onChange={(e) => setForm({ ...form, destination: e.target.value })}
                placeholder="e.g., Jebel Ali, UAE / Rotterdam"
                className="w-full px-4 py-3 rounded-xl bg-paper border border-hairline text-sm text-ink focus:border-botanical"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="qi-name" className="block text-xs font-medium text-ink mb-1.5">
                  Your Name *
                </label>
                <input
                  id="qi-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Full name"
                  className="w-full px-4 py-3 rounded-xl bg-paper border border-hairline text-sm text-ink focus:border-botanical"
                />
              </div>
              <div>
                <label htmlFor="qi-contact" className="block text-xs font-medium text-ink mb-1.5">
                  Email or WhatsApp *
                </label>
                <input
                  id="qi-contact"
                  type="text"
                  required
                  value={form.contact}
                  onChange={(e) => setForm({ ...form, contact: e.target.value })}
                  placeholder="Email or phone"
                  className="w-full px-4 py-3 rounded-xl bg-paper border border-hairline text-sm text-ink focus:border-botanical"
                />
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
              <button
                type="submit"
                className="flex-1 py-3.5 px-5 rounded-full bg-cedar hover:bg-botanical text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>Submit Inquiry</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 px-5 rounded-full border border-hairline hover:border-botanical text-ink hover:text-botanical text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
