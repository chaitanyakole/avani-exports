import { useCallback, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import IntroSplash from './components/IntroSplash';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BrandIntro from './components/BrandIntro';
import ProductCatalog from './components/ProductCatalog';
import SeasonalShowcase from './components/SeasonalShowcase';
import ExportStandards from './components/ExportStandards';
import QuickInquirySection from './components/QuickInquirySection';
import ProductSpecModal from './components/ProductSpecModal';
import QuickInquiryModal from './components/QuickInquiryModal';
import Footer from './components/Footer';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeSpecProduct, setActiveSpecProduct] = useState(null);
  const [inquiryState, setInquiryState] = useState({ open: false, product: null });
  const [introDone, setIntroDone] = useState(false);
  const [introRunId, setIntroRunId] = useState(0);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  const handleReplayIntro = () => {
    setIntroDone(false);
    setIntroRunId((n) => n + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenInquiry = (product = null) => {
    setInquiryState({ open: true, product });
  };

  const handleCloseInquiry = () => {
    setInquiryState({ open: false, product: null });
  };

  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink">
      <IntroSplash key={introRunId} onComplete={handleIntroComplete} />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-full focus:bg-cedar focus:text-white focus:text-sm focus:font-medium focus:shadow-lg"
      >
        Skip to main content
      </a>

      <Navbar onOpenInquiry={handleOpenInquiry} />

      <main id="main-content" className="flex-1">
        <Hero onOpenInquiry={handleOpenInquiry} ready={introDone} />

        <BrandIntro />

        <ProductCatalog
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onOpenSpecs={setActiveSpecProduct}
          onOpenInquiry={handleOpenInquiry}
        />

        <SeasonalShowcase
          onSelectCategory={setSelectedCategory}
          onOpenInquiry={handleOpenInquiry}
        />

        <ExportStandards />

        <QuickInquirySection />
      </main>

      <Footer
        onOpenInquiry={handleOpenInquiry}
        onReplayIntro={handleReplayIntro}
      />

      {/* Subtle Floating Trade Desk WhatsApp Pill */}
      <a
        href="https://wa.me/912248907720?text=Hello%20Avani%20Exports%2C%20I%20would%20like%20an%20export%20quote."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Avani Trade Desk on WhatsApp"
        className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-cedar hover:bg-botanical text-white text-xs sm:text-sm font-medium shadow-lg shadow-cedar/25 border border-white/10 transition-all duration-200 hover:-translate-y-0.5"
      >
        <MessageCircle className="w-4 h-4 text-gold-light" />
        <span className="hidden sm:inline">Trade Desk</span>
      </a>

      <ProductSpecModal
        key={activeSpecProduct?.id || 'spec-empty'}
        product={activeSpecProduct}
        onClose={() => setActiveSpecProduct(null)}
        onInquire={handleOpenInquiry}
      />

      <QuickInquiryModal
        key={inquiryState.open ? inquiryState.product?.id || 'general' : 'closed'}
        isOpen={inquiryState.open}
        initialProduct={inquiryState.product}
        onClose={handleCloseInquiry}
      />
    </div>
  );
}
