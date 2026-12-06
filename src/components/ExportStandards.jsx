import { Check } from 'lucide-react';
import Reveal from './Reveal';

const STANDARDS = [
  {
    num: '01',
    title: '4-Hour Pre-Cooling',
    desc: 'Field heat removed immediately at packhouse using hydro-cooling and forced-air bays.',
  },
  {
    num: '02',
    title: 'Lab-Verified MRLs',
    desc: 'Every lot batch-tested by SGS / Eurofins to meet EU, UK, US, and GCC import tolerances.',
  },
  {
    num: '03',
    title: 'Custom Export Packing',
    desc: 'Ventilated CFB cartons, Leno mesh bags, retail clamshells, or buyer private-label sleeves.',
  },
  {
    num: '04',
    title: 'Sea Reefer & Air Cargo',
    desc: 'Weekly 20ft/40ft reefer allocations from Nhava Sheva & Mundra plus daily wide-body air freight.',
  },
];

const ACCREDITATIONS = ['APEDA', 'GlobalG.A.P', 'ISO 22000', 'HACCP', 'Phytosanitary'];

export default function ExportStandards() {
  return (
    <section id="standards" className="py-18 sm:py-26 bg-white border-b border-hairline">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Photo with Offset Sand Frame */}
          <Reveal className="lg:col-span-5 relative">
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -bottom-4 -left-4 w-full h-full rounded-[2rem] bg-sand border border-hairline"
            />
            <div className="relative rounded-[2rem] overflow-hidden bg-sand aspect-[4/5] group border border-hairline shadow-lg shadow-cedar/5">
              <img
                src="/images/cold-chain.jpg"
                alt="Avni Global Trades ISO-certified agricultural packhouse and cold-chain facility"
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
              />
            </div>
          </Reveal>

          {/* Numbered Standards */}
          <Reveal delay={100} className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.2em] text-gold font-medium">
                <span className="w-5 h-[1px] bg-gold" aria-hidden="true" />
                <span>Cold Chain &amp; Compliance</span>
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl font-medium text-ink leading-[1.08] tracking-tight">
                Built for clean customs clearance and lasting shelf life.
              </h2>
              <p className="text-base text-muted leading-relaxed max-w-xl">
                Every shipment leaves with full traceability, IoT temperature data loggers, and complete export documentation.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-6 pt-4 border-t border-hairline">
              {STANDARDS.map((item) => (
                <div key={item.title} className="pt-2 space-y-1.5">
                  <span className="font-mono text-xs text-gold font-medium">{item.num}</span>
                  <h3 className="font-serif text-2xl font-medium text-ink">{item.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            {/* Accreditation Pills */}
            <div className="pt-4 border-t border-hairline flex flex-wrap items-center gap-2.5">
              {ACCREDITATIONS.map((cert) => (
                <span
                  key={cert}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-paper border border-hairline text-xs font-mono text-ink"
                >
                  <Check className="w-3.5 h-3.5 text-botanical" />
                  {cert}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
