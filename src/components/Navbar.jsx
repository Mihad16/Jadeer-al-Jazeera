import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Menu, X, ArrowUpRight } from 'lucide-react';
import { EDITORIAL_EASE } from '../utils/motion';

export default function Navbar({ lang, setLang, t, onOpenQuote }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: t.nav.home, href: '#home' },
    { label: t.nav.about, href: '#about' },
    { label: t.nav.products, href: '#products' },
    { label: t.nav.services, href: '#services' },
    { label: t.nav.customers, href: '#customers' },
    { label: t.nav.contact, href: '#contact' },
  ];

  const toggleLanguage = () => {
    const nextLang = lang === 'en' ? 'ar' : 'en';
    setLang(nextLang);
    document.documentElement.dir = nextLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = nextLang;
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-charcoal-200/80 py-2.5'
          : 'bg-white/90 backdrop-blur-sm border-b border-charcoal-200/50 py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Official Company Logo & Brand Name */}
          <a href="#home" className="flex items-center gap-3 group shrink-0">
            <div className="h-12 w-12 sm:h-14 sm:w-14 rounded-lg bg-white border border-charcoal-200/70 p-1 shadow-2xs flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover:scale-[1.03]">
              <img
                src="/assets/images/logo.jpg"
                alt="Jadeed Al Jazeera Egg Trading LLC Logo"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="flex flex-col text-left rtl:text-right">
              <span className="font-serif text-lg sm:text-xl font-bold tracking-tight text-charcoal leading-none group-hover:text-yolk-800 transition-colors">
                {lang === 'en' ? 'JADEED AL JAZEERA' : 'جديد الجزيرة'}
              </span>
              <span className="text-[10px] sm:text-[11px] font-sans uppercase tracking-[0.18em] text-charcoal-500 font-semibold mt-1">
                {lang === 'en' ? 'Egg Trading LLC • UAE' : 'لتجارة البيض ذ.م.م • الإمارات'}
              </span>
            </div>
          </a>

          {/* Desktop Navigation with Animated Underline */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-charcoal-700"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1.5 transition-colors hover:text-charcoal-950 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:origin-left rtl:after:origin-right after:scale-x-0 after:bg-yolk-500 after:transition-transform after:duration-300 hover:after:scale-x-100"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Side Actions */}
          <div className="hidden sm:flex items-center gap-3">
            <motion.button
              type="button"
              onClick={toggleLanguage}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              aria-label="Switch Language"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border border-charcoal-200 hover:border-yolk-500 text-charcoal-700 bg-cream-50 hover:bg-white transition-colors"
            >
              <Globe className="w-3.5 h-3.5 text-yolk-600" />
              <span>{lang === 'en' ? 'العربية' : 'English'}</span>
            </motion.button>

            <motion.button
              type="button"
              onClick={onOpenQuote}
              whileHover={{ y: -1, scale: 1.01 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-1.5 bg-charcoal hover:bg-charcoal-900 text-white px-4 py-2.5 text-xs uppercase tracking-wider font-semibold rounded-md transition-colors shadow-sm hover:shadow-md group"
            >
              <span>{t.nav.quoteBtn}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-yolk-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </motion.button>
          </div>

          {/* Mobile Menu Controls */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              type="button"
              onClick={toggleLanguage}
              className="px-2.5 py-1.5 rounded-md border border-charcoal-200 text-xs font-semibold text-charcoal-700 bg-cream-50"
            >
              {lang === 'en' ? 'عربي' : 'EN'}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-charcoal-700 hover:text-charcoal-950 hover:bg-cream-100"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            className="lg:hidden overflow-hidden bg-white border-t border-charcoal-200/80 shadow-lg"
          >
            <div className="px-6 py-5 space-y-4">
              <nav className="flex flex-col space-y-3">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-sm font-medium text-charcoal-800 hover:text-yolk-700 py-1.5 border-b border-charcoal-100 last:border-b-0"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenQuote();
                }}
                className="w-full text-center bg-charcoal text-white font-semibold py-3 text-xs uppercase tracking-wider rounded-md"
              >
                {t.nav.quoteBtn}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
