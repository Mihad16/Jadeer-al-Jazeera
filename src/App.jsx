import { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import ProcessSection from './components/ProcessSection';
import ProductsSection from './components/ProductsSection';
import WholesaleCalculator from './components/WholesaleCalculator';
import SectorsSection from './components/SectorsSection';
import DistributionSection from './components/DistributionSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';
import PageLoader from './components/PageLoader';
import { translations } from './data/translations';

export default function App() {
  const [lang, setLang] = useState('en');
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [prefillData, setPrefillData] = useState(null);
  const [showLoader, setShowLoader] = useState(true);

  const t = translations[lang];

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLoader(false);
    }, 680);
    return () => clearTimeout(timer);
  }, []);

  const handleOpenQuote = (data = null) => {
    if (data) {
      setPrefillData(data);
    }
    setIsQuoteModalOpen(true);
  };

  const handleSelectProductForQuote = (gradeName) => {
    setPrefillData({ selectedGrade: gradeName });
    setIsQuoteModalOpen(true);
  };

  const handleApplyCalculationToQuote = (calcData) => {
    setPrefillData(calcData);
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    } else {
      setIsQuoteModalOpen(true);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <PageLoader isVisible={showLoader} />

      <div
        className={`min-h-screen bg-cream-100 text-charcoal font-sans selection:bg-yolk-400 selection:text-charcoal-950 ${
          lang === 'ar' ? 'rtl' : 'ltr'
        }`}
      >
        {/* A. Sticky Header */}
        <Navbar
          lang={lang}
          setLang={setLang}
          t={t}
          onOpenQuote={() => handleOpenQuote()}
        />

        <main>
          {/* B. Hero Section */}
          <Hero t={t} />

          {/* C. About Us */}
          <AboutSection t={t} />

          {/* D. What We Do */}
          <ServicesSection t={t} />

          {/* E. Our Supply Process */}
          <ProcessSection t={t} />

          {/* F. Product Catalogue */}
          <ProductsSection
            lang={lang}
            t={t}
            onSelectProductForQuote={handleSelectProductForQuote}
          />

          {/* Wholesale Volume Estimator */}
          <WholesaleCalculator
            t={t}
            onApplyCalculationToQuote={handleApplyCalculationToQuote}
          />

          {/* G. Who We Supply */}
          <SectorsSection t={t} />

          {/* H. Our Distribution */}
          <DistributionSection t={t} />

          {/* I. Wholesale Enquiry */}
          <ContactSection
            key={`section-${JSON.stringify(prefillData)}`}
            t={t}
            prefillData={prefillData}
          />
        </main>

        {/* J. Footer */}
        <Footer lang={lang} t={t} />

        {/* Wholesale Enquiry Modal */}
        <ContactModal
          key={`modal-${JSON.stringify(prefillData)}`}
          isOpen={isQuoteModalOpen}
          onClose={() => setIsQuoteModalOpen(false)}
          t={t}
          lang={lang}
          prefillData={prefillData}
        />
      </div>
    </MotionConfig>
  );
}
