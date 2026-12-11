import { ArrowUp, MapPin, Building2 } from 'lucide-react';
import { products } from '../data/products';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer({ lang, t }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-charcoal-950 text-white pt-16 pb-10 border-t border-charcoal-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-charcoal-800/80">
          {/* Brand Column with Official Logo */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="h-14 w-14 rounded-lg bg-white p-1 shrink-0 flex items-center justify-center shadow-sm">
                <img
                  src="/assets/images/logo.jpg"
                  alt="Jadeed Al Jazeera Egg Trading LLC Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="font-serif text-xl font-bold tracking-tight block leading-tight text-white">
                  {t.footer.companyName}
                </span>
                <span className="text-[11px] font-sans text-yolk-400 block mt-0.5">
                  {t.footer.companyArabic}
                </span>
              </div>
            </div>

            <p className="text-xs text-charcoal-300 font-light leading-relaxed max-w-sm">
              {t.footer.description}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs uppercase tracking-widest font-semibold text-yolk-400">
              {t.footer.navTitle}
            </h4>
            <ul className="space-y-2 text-xs text-charcoal-300 font-light">
              <li>
                <a href="#home" className="hover:text-white transition-colors">
                  {t.nav.home}
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  {t.nav.about}
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-white transition-colors">
                  {t.nav.products}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  {t.nav.services}
                </a>
              </li>
              <li>
                <a href="#customers" className="hover:text-white transition-colors">
                  {t.nav.customers}
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  {t.nav.contact}
                </a>
              </li>
            </ul>
          </div>

          {/* Product Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs uppercase tracking-widest font-semibold text-yolk-400">
              {t.footer.productsTitle}
            </h4>
            <ul className="space-y-2 text-xs text-charcoal-300 font-light">
              {products.map((product) => (
                <li key={product.id}>
                  <a href="#products" className="hover:text-white transition-colors">
                    {lang === 'en' ? product.nameEn : product.nameAr}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Business Focus */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs uppercase tracking-widest font-semibold text-yolk-400">
              {t.footer.locationTitle}
            </h4>
            <div className="space-y-3 text-xs text-charcoal-300 font-light">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-yolk-400 mt-0.5 shrink-0" />
                <span>{t.footer.locationValue}</span>
              </p>
              <p className="flex items-start gap-2.5">
                <Building2 className="w-4 h-4 text-yolk-400 mt-0.5 shrink-0" />
                <span>{t.footer.marketValue}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-charcoal-400 gap-4">
          <p>
            © {CURRENT_YEAR} {t.footer.companyName}. {t.footer.rights}
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="flex items-center gap-1.5 hover:text-white transition-colors text-[11px] uppercase tracking-wider font-semibold"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-yolk-400" />
          </button>
        </div>
      </div>
    </footer>
  );
}
