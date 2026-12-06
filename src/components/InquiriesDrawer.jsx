import { useEffect, useRef } from 'react';
import { X, Download, Trash2, CheckCircle2, Mail, MessageCircle, Inbox } from 'lucide-react';
import { buildMailtoLink, buildWhatsAppLink } from '../config/tradeConfig';

export default function InquiriesDrawer({
  isOpen,
  onClose,
  inquiries,
  onToggleStatus,
  onDeleteInquiry,
  onClearAll,
}) {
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

  const handleExportCsv = () => {
    if (inquiries.length === 0) return;
    const headers = [
      'Reference',
      'Date',
      'Status',
      'Name',
      'Company',
      'Contact',
      'Product',
      'Quantity',
      'Incoterm',
      'Destination',
      'Notes',
    ];
    const escapeCsv = (val) => `"${String(val || '').replace(/"/g, '""')}"`;
    const rows = inquiries.map((inq) =>
      [
        inq.id,
        inq.createdAt,
        inq.status,
        inq.name,
        inq.company,
        inq.contact,
        inq.product,
        inq.quantity,
        inq.incoterm,
        inq.destination,
        inq.notes,
      ]
        .map(escapeCsv)
        .join(',')
    );
    const csvContent = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `avni-global-trades-inquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-ink/45 backdrop-blur-xs animate-backdrop-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiries-drawer-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl bg-paper h-full shadow-2xl border-l border-hairline flex flex-col animate-modal-in"
      >
        {/* Header */}
        <div className="px-6 py-5 bg-cedar text-white flex items-center justify-between shrink-0">
          <div>
            <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-gold-light">
              Local Inquiry Log
            </p>
            <h2 id="inquiries-drawer-title" className="font-serif text-2xl font-medium">
              Submitted Inquiries ({inquiries.length})
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close inquiries drawer"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:bg-white/10 text-white cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Info Banner */}
        <div className="px-6 py-3 bg-sand border-b border-hairline text-xs text-muted flex flex-wrap items-center justify-between gap-2">
          <span>Saved in this browser’s storage. Export CSV or configure a form endpoint for email.</span>
          {inquiries.length > 0 && (
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center gap-1 font-medium text-botanical hover:underline cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Export CSV
              </button>
              <button
                type="button"
                onClick={onClearAll}
                className="text-red-700 hover:underline font-medium cursor-pointer"
              >
                Clear all
              </button>
            </div>
          )}
        </div>

        {/* Inquiries List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {inquiries.length === 0 ? (
            <div className="py-20 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-sand mx-auto flex items-center justify-center text-muted">
                <Inbox className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-2xl text-ink">No Inquiries Yet</h3>
              <p className="text-sm text-muted max-w-xs mx-auto">
                Submit a quote request from any product card or the contact form below to see it recorded here.
              </p>
            </div>
          ) : (
            inquiries.map((inq) => {
              const replyText = `Hello ${inq.name}, regarding your Avni Global Trades inquiry (${inq.id}) for ${inq.product} (${inq.quantity}, ${inq.incoterm}) to ${inq.destination}.`;
              return (
                <article
                  key={inq.id}
                  className="bg-white rounded-2xl p-5 border border-hairline space-y-3 shadow-xs"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] font-medium text-gold">
                          {inq.id}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-mono uppercase ${
                            inq.status === 'replied'
                              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                              : 'bg-sand text-ink'
                          }`}
                        >
                          {inq.status}
                        </span>
                      </div>
                      <h3 className="font-serif text-xl font-medium text-ink mt-1">
                        {inq.product}
                      </h3>
                      <p className="text-xs text-muted">{inq.createdAt}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onDeleteInquiry(inq.id)}
                      aria-label={`Delete inquiry ${inq.id}`}
                      className="p-2 rounded-full text-muted hover:text-red-700 hover:bg-sand transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <dl className="grid grid-cols-2 gap-2.5 text-xs pt-2 border-t border-hairline">
                    <div>
                      <dt className="text-muted">Buyer</dt>
                      <dd className="font-medium text-ink">
                        {inq.name}
                        {inq.company ? ` (${inq.company})` : ''}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-muted">Contact</dt>
                      <dd className="font-medium text-ink break-all">{inq.contact}</dd>
                    </div>
                    <div>
                      <dt className="text-muted">Quantity &amp; Term</dt>
                      <dd className="font-mono font-medium text-ink">
                        {inq.quantity} · {inq.incoterm}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-muted">Destination</dt>
                      <dd className="font-medium text-ink">{inq.destination}</dd>
                    </div>
                  </dl>

                  {inq.notes && (
                    <p className="text-xs text-muted bg-paper p-2.5 rounded-xl border border-hairline">
                      {inq.notes}
                    </p>
                  )}

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-hairline">
                    <button
                      type="button"
                      onClick={() => onToggleStatus(inq.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-botanical hover:underline cursor-pointer"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {inq.status === 'replied' ? 'Mark as New' : 'Mark as Replied'}
                    </button>

                    <div className="flex items-center gap-2">
                      <a
                        href={buildMailtoLink(`Re: Avni Global Trades Quote (${inq.id})`, replyText)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-hairline text-xs text-ink hover:border-botanical"
                      >
                        <Mail className="w-3 h-3" />
                        Email
                      </a>
                      <a
                        href={buildWhatsAppLink(replyText)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-cedar text-white text-xs hover:bg-botanical"
                      >
                        <MessageCircle className="w-3 h-3 text-gold-light" />
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
