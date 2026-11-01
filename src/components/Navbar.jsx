import { useState, useEffect } from 'react';
import { Globe, Menu, X, ArrowUpRight, PhoneCall } from 'lucide-react';

export default function Navbar({ lang, setLang, t, onOpenQuote }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: t.nav.products, href: '#products' },
    { label: t.nav.quality, href: '#quality' },
    { label: t.nav.calculator, href: '#calculator' },
    { label: t.nav.logistics, href: '#logistics' },
    { label: t.nav.compliance, href: '#compliance' },
    { label: t.nav.contact, href: '#contact' },
  ];

  const toggleLanguage = () => {
    const nextLang = lang === 'en' ? 'ar' : 'en';
    setLang(nextLang);
    document.documentElement.dir = nextLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = nextLang;
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#FAF9F6]/95 backdrop-blur-md shadow-sm border-b border-[#202020]/5 py-3'
            : 'bg-transparent py-5 border-b border-[#202020]/5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo & Signature */}
            <a href="#" className="flex items-center gap-3.5 group">
              <div className="w-10 h-10 rounded-full bg-cream-200 border border-yolk-400/40 flex items-center justify-center p-1.5 shadow-sm group-hover:border-yolk-400 transition-colors">
                <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
                  <path
                    d="M24 7C16 7 11 16 11 27C11 35.5 16.8 41 24 41C31.2 41 37 35.5 37 27C37 16 32 7 24 7Z"
                    fill="#F5C542"
                  />
                  <path
                    d="M21 13C17 17 16 23 16 28C16 33 18 36 21 38C19 35 18 31 18 27C18 21 20 16 21 13Z"
                    fill="#FFF9E6"
                    opacity="0.8"
                  />
                  <circle cx="27" cy="27" r="4.5" fill="#BD8A11" opacity="0.6" />
                </svg>
              </div>

              <div className="flex flex-col text-left rtl:text-right">
                <span className="font-serif text-lg sm:text-xl font-bold tracking-tight text-charcoal leading-none">
                  {lang === 'en' ? 'JADEED AL JAZEERA' : 'جديد الجزيرة'}
                </span>
                <span className="text-[10px] sm:text-[11px] font-sans uppercase tracking-[0.2em] text-charcoal-500 font-medium mt-1">
                  {lang === 'en' ? 'Egg Trading LLC • UAE' : 'لتجارة البيض ذ.م.م • الإمارات'}
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8 rtl:space-x-reverse text-sm font-medium text-charcoal-700">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="transition-colors hover:text-charcoal-950 hover:underline underline-offset-8 decoration-yolk-400 decoration-2 font-normal"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Right Side Actions */}
            <div className="hidden sm:flex items-center space-x-3.5 rtl:space-x-reverse">
              {/* Language Switcher */}
              <button
                type="button"
                onClick={toggleLanguage}
                aria-label="Switch Language"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border border-charcoal-200/80 hover:border-yolk-400 text-charcoal bg-white/60 hover:bg-white transition-all shadow-2xs"
              >
                <Globe className="w-3.5 h-3.5 text-yolk-600" />
                <span>{lang === 'en' ? 'العربية' : 'English'}</span>
              </button>

              {/* Quick Call Direct */}
              <a
                href="tel:+97142883921"
                className="hidden xl:flex items-center gap-1.5 text-xs text-charcoal-600 hover:text-charcoal-900 font-medium px-2"
              >
                <PhoneCall className="w-3.5 h-3.5 text-charcoal-400" />
                <span dir="ltr">+971 4 288 3921</span>
              </a>

              {/* Wholesale Inquiry Primary CTA */}
              <button
                type="button"
                onClick={onOpenQuote}
                className="inline-flex items-center gap-1.5 bg-charcoal-900 hover:bg-charcoal-800 text-white hover:text-yolk-300 px-4 py-2 text-xs uppercase tracking-wider font-semibold rounded-xs transition-all shadow-sm group"
              >
                <span>{t.nav.quoteBtn}</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex sm:hidden items-center gap-2">
              <button
                type="button"
                onClick={toggleLanguage}
                className="p-1.5 rounded-md border border-charcoal-200 text-xs font-semibold"
              >
                {lang === 'en' ? 'عربي' : 'EN'}
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-charcoal-700 hover:text-charcoal-900"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="sm:hidden bg-[#FAF9F6] border-b border-charcoal-200 px-6 py-6 space-y-4 shadow-lg animate-in fade-in duration-200">
            <nav className="flex flex-col space-y-3.5">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-medium text-charcoal-800 hover:text-yolk-700 py-1"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="pt-4 border-t border-charcoal-200/60 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenQuote();
                }}
                className="w-full text-center bg-charcoal-900 text-white font-medium py-3 text-sm uppercase tracking-wider rounded-xs"
              >
                {t.nav.quoteBtn}
              </button>
              <a
                href="tel:+97142883921"
                className="flex items-center justify-center gap-2 text-xs text-charcoal-600 py-2"
              >
                <PhoneCall className="w-4 h-4 text-yolk-600" />
                <span dir="ltr">+971 4 288 3921 (UAE Desk)</span>
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
