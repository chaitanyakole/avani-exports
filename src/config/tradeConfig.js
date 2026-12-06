// Centralized contact & inquiry delivery settings for Avni Global Trades.
// Update WHATSAPP_NUMBER and EMAIL to your real business channels.
// To receive email notifications automatically from the static site,
// paste a free Formspree or Web3Forms endpoint URL in FORM_ENDPOINT.

export const TRADE_CONFIG = {
  companyName: 'Avni Global Trades',
  email: 'exports@avniglobaltrades.com',
  whatsappNumber: '919970722185', // Country code + number, no '+' or spaces
  phoneDisplay: '+91 99707 22185',
  formEndpoint: '', // e.g. 'https://formspree.io/f/your-form-id'
};

export function buildWhatsAppLink(text) {
  return `https://wa.me/${TRADE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function buildMailtoLink(subject, body) {
  return `mailto:${TRADE_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
