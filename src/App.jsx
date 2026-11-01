import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Pillars from './components/Pillars';
import ProductsSection from './components/ProductsSection';
import WholesaleCalculator from './components/WholesaleCalculator';
import LogisticsSection from './components/LogisticsSection';
import ComplianceSection from './components/ComplianceSection';
import SectorsSection from './components/SectorsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';
import { translations } from './data/translations';

export default function App() {
  const [lang, setLang] = useState('en');
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [prefillData, setPrefillData] = useState(null);

  const t = translations[lang];

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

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
    // Smooth scroll down to contact section
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    } else {
      setIsQuoteModalOpen(true);
    }
  };

  return (
    <div className={`min-h-screen bg-cream-100 text-charcoal font-sans selection:bg-yolk-400 selection:text-charcoal-950 ${lang === 'ar' ? 'rtl' : 'ltr'}`}>
      {/* Navigation */}
      <Navbar
        lang={lang}
        setLang={setLang}
        t={t}
        onOpenQuote={() => handleOpenQuote()}
      />

      <main>
        {/* Editorial Hero */}
        <Hero
          t={t}
          onOpenQuote={() => handleOpenQuote()}
        />

        {/* Core Pillars */}
        <Pillars t={t} />

        {/* Product Catalog */}
        <ProductsSection
          lang={lang}
          t={t}
          onSelectProductForQuote={handleSelectProductForQuote}
        />

        {/* Interactive Wholesale Volume & Logistics Estimator */}
        <WholesaleCalculator
          lang={lang}
          t={t}
          onApplyCalculationToQuote={handleApplyCalculationToQuote}
        />

        {/* Logistics & Automated Sorting Facility */}
        <LogisticsSection t={t} />

        {/* Certifications, HACCP & Compliance */}
        <ComplianceSection t={t} />

        {/* Sectors & Commercial Testimonial */}
        <SectorsSection t={t} />

        {/* Direct Trade Inquiries & Form */}
        <ContactSection
          lang={lang}
          t={t}
          prefillData={prefillData}
        />
      </main>

      {/* Corporate UAE Footer */}
      <Footer lang={lang} t={t} />

      {/* Floating Wholesale Quote Modal */}
      <ContactModal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
        t={t}
        lang={lang}
        prefillData={prefillData}
      />
    </div>
  );
}
