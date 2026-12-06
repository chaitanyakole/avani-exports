import { useState } from 'react';
import { MessageCircle, Mail, MapPin, Phone, CheckCircle2, ArrowRight, Inbox } from 'lucide-react';
import { EXPORT_PRODUCTS } from '../data/exportData';
import { TRADE_CONFIG, buildMailtoLink, buildWhatsAppLink } from '../config/tradeConfig';
import Reveal from './Reveal';

export default function QuickInquirySection({ onSaveInquiry, onOpenInquiries }) {
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    product: EXPORT_PRODUCTS[0].name,
    quantity: '10 MT',
    destination: '',
    message: '',
  });
  const [savedRecord, setSavedRecord] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const messageText = `Hello ${TRADE_CONFIG.companyName}, I would like an export quote for ${form.product} (${form.quantity}) to ${
    form.destination || 'our port'
  }. Contact: ${form.name || ''} ${form.company ? `(${form.company})` : ''} - ${form.email || ''}${
    form.message ? `. Notes: ${form.message}` : ''
  }`;

  const whatsappUrl = buildWhatsAppLink(messageText);
  const mailtoUrl = buildMailtoLink(`Export Inquiry: ${form.product}`, messageText);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const record = onSaveInquiry({
      name: form.name,
      company: form.company,
      contact: form.email,
      product: form.product,
      quantity: form.quantity,
      incoterm: 'FOB / CIF',
      destination: form.destination,
      notes: form.message,
      source: 'Contact Form',
    });

    if (TRADE_CONFIG.formEndpoint) {
      try {
        await fetch(TRADE_CONFIG.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(record),
        });
      } catch {
        // Local persistence already succeeded
      }
    }

    setSubmitting(false);
    setSavedRecord(record);
  };

  return (
    <section id="contact" className="py-18 sm:py-26 bg-paper">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Direct Channels */}
          <Reveal className="lg:col-span-5 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.2em] text-gold font-medium">
                <span className="w-5 h-[1px] bg-gold" aria-hidden="true" />
                <span>Direct Export Desk</span>
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl font-medium text-ink mt-2 leading-[1.08] tracking-tight">
                Request pricing &amp; vessel schedules.
              </h2>
              <p className="text-base text-muted mt-3 leading-relaxed">
                Share your required produce, volume, and destination port. Our trade desk replies with firm FOB or CIF quotes within 4 business hours.
              </p>
            </div>

            <div className="pt-5 space-y-4 border-t border-hairline text-sm">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-cedar hover:bg-botanical text-white font-semibold shadow-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-gold-light" />
                <span>Chat on WhatsApp Trade Desk</span>
              </a>

              <div className="pt-2 space-y-2.5 text-muted">
                <p className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-gold shrink-0" />
                  <a
                    href={`tel:+${TRADE_CONFIG.whatsappNumber}`}
                    className="hover:text-ink transition-colors font-mono text-xs sm:text-sm"
                  >
                    {TRADE_CONFIG.phoneDisplay}
                  </a>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-gold shrink-0" />
                  <a href={`mailto:${TRADE_CONFIG.email}`} className="hover:text-ink transition-colors">
                    {TRADE_CONFIG.email}
                  </a>
                </p>
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <span>Nashik Packhouse &amp; Nhava Sheva (INNSA) / Mundra (INMUN), India</span>
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right Elevated Quote Form */}
          <Reveal delay={90} className="lg:col-span-7 bg-white rounded-[2rem] p-6 sm:p-10 border border-hairline shadow-xl shadow-cedar/5">
            {savedRecord ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-sand mx-auto flex items-center justify-center text-botanical">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <span className="font-mono text-xs text-gold font-medium">{savedRecord.id}</span>
                  <h3 className="font-serif text-3xl text-ink mt-0.5">Inquiry Saved</h3>
                </div>
                <p className="text-sm text-muted max-w-md mx-auto leading-relaxed">
                  Thank you, <strong className="text-ink">{form.name}</strong>. Your inquiry for{' '}
                  <strong className="text-ink">{form.product}</strong> ({form.quantity}) to{' '}
                  <strong className="text-ink">{form.destination}</strong> is logged in Saved Inquiries. You can also forward it right now:
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cedar text-white text-sm font-medium"
                  >
                    <MessageCircle className="w-4 h-4 text-gold-light" />
                    Send via WhatsApp
                  </a>
                  <a
                    href={mailtoUrl}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-hairline text-ink text-sm font-medium hover:border-botanical"
                  >
                    <Mail className="w-4 h-4" />
                    Send via Email
                  </a>
                </div>
                <div className="pt-2 flex items-center justify-center gap-5 text-xs">
                  <button
                    type="button"
                    onClick={onOpenInquiries}
                    className="inline-flex items-center gap-1.5 text-botanical font-medium hover:underline cursor-pointer"
                  >
                    <Inbox className="w-3.5 h-3.5" />
                    View Saved Inquiries
                  </button>
                  <button
                    type="button"
                    onClick={() => setSavedRecord(null)}
                    className="text-muted hover:text-ink cursor-pointer"
                  >
                    Send Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-ink mb-1.5">
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Full name"
                      className="w-full px-4 py-3 rounded-xl bg-paper border border-hairline text-sm text-ink focus:border-botanical"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-company" className="block text-xs font-semibold text-ink mb-1.5">
                      Company Name
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      placeholder="Import company"
                      className="w-full px-4 py-3 rounded-xl bg-paper border border-hairline text-sm text-ink focus:border-botanical"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-ink mb-1.5">
                      Email or WhatsApp *
                    </label>
                    <input
                      id="contact-email"
                      type="text"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="buyer@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-paper border border-hairline text-sm text-ink focus:border-botanical"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-port" className="block text-xs font-semibold text-ink mb-1.5">
                      Destination Port / City *
                    </label>
                    <input
                      id="contact-port"
                      type="text"
                      required
                      value={form.destination}
                      onChange={(e) => setForm({ ...form, destination: e.target.value })}
                      placeholder="e.g., Dubai, Rotterdam, London"
                      className="w-full px-4 py-3 rounded-xl bg-paper border border-hairline text-sm text-ink focus:border-botanical"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-product" className="block text-xs font-semibold text-ink mb-1.5">
                      Produce / Spice
                    </label>
                    <select
                      id="contact-product"
                      value={form.product}
                      onChange={(e) => setForm({ ...form, product: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-paper border border-hairline text-sm text-ink focus:border-botanical"
                    >
                      {EXPORT_PRODUCTS.map((p) => (
                        <option key={p.id} value={p.name}>
                          {p.name}
                        </option>
                      ))}
                      <option value="Mixed Container / Multiple Items">
                        Mixed Container / Multiple Items
                      </option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="contact-qty" className="block text-xs font-semibold text-ink mb-1.5">
                      Estimated Quantity
                    </label>
                    <input
                      id="contact-qty"
                      type="text"
                      value={form.quantity}
                      onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                      placeholder="e.g., 1x 40ft Reefer / 5 MT"
                      className="w-full px-4 py-3 rounded-xl bg-paper border border-hairline text-sm text-ink focus:border-botanical"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-msg" className="block text-xs font-semibold text-ink mb-1.5">
                    Packaging or Delivery Notes
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Target Incoterm (FOB/CIF), carton sizing, or sample request..."
                    className="w-full px-4 py-3 rounded-xl bg-paper border border-hairline text-sm text-ink focus:border-botanical"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 px-6 rounded-full bg-cedar hover:bg-botanical text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors duration-200 cursor-pointer shadow-md shadow-cedar/10 disabled:opacity-60"
                >
                  <span>{submitting ? 'Saving...' : 'Send Quick Inquiry'}</span>
                  <ArrowRight className="w-4 h-4 text-gold-light" />
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
