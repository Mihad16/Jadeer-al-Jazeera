import { ArrowUp, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer({ lang, t }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-charcoal-950 text-white pt-16 pb-12 border-t border-charcoal-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-charcoal-800/80">
          {/* Company Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-cream-100 flex items-center justify-center p-1.5">
                <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
                  <path
                    d="M24 7C16 7 11 16 11 27C11 35.5 16.8 41 24 41C31.2 41 37 35.5 37 27C37 16 32 7 24 7Z"
                    fill="#F5C542"
                  />
                  <circle cx="27" cy="27" r="4.5" fill="#BD8A11" />
                </svg>
              </div>
              <div>
                <span className="font-serif text-xl font-bold tracking-tight block leading-tight text-white">
                  {lang === 'en' ? 'JADEED AL JAZEERA' : 'جديد الجزيرة'}
                </span>
                <span className="text-[10px] uppercase font-sans tracking-widest text-yolk-400 block">
                  {lang === 'en' ? 'Egg Trading LLC' : 'لتجارة البيض ذ.م.م'}
                </span>
              </div>
            </div>

            <p className="text-xs text-charcoal-400 font-light max-w-sm leading-relaxed">
              {t.footer.tagline}
            </p>

            <div className="pt-2 text-[11px] font-mono text-charcoal-500 space-y-1">
              <p>{t.footer.commercialReg}</p>
              <p>{t.footer.trn}</p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs uppercase tracking-widest font-semibold text-yolk-400">
              {t.footer.quickLinks}
            </h4>
            <ul className="space-y-2 text-xs text-charcoal-400 font-light">
              <li>
                <a href="#products" className="hover:text-white transition-colors">
                  {t.nav.products}
                </a>
              </li>
              <li>
                <a href="#quality" className="hover:text-white transition-colors">
                  {t.nav.quality}
                </a>
              </li>
              <li>
                <a href="#calculator" className="hover:text-white transition-colors">
                  {t.nav.calculator}
                </a>
              </li>
              <li>
                <a href="#logistics" className="hover:text-white transition-colors">
                  {t.nav.logistics}
                </a>
              </li>
              <li>
                <a href="#compliance" className="hover:text-white transition-colors">
                  {t.nav.compliance}
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  {t.nav.contact}
                </a>
              </li>
            </ul>
          </div>

          {/* Operations & Location */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs uppercase tracking-widest font-semibold text-yolk-400">
              UAE Distribution Hub
            </h4>
            <div className="space-y-2.5 text-xs text-charcoal-400 font-light">
              <p className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-yolk-500 mt-0.5 shrink-0" />
                <span>Al Aweer Central Food Distribution Complex, Dubai, United Arab Emirates</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-yolk-500 shrink-0" />
                <span dir="ltr">+971 4 288 3921 / +971 55 421 8890</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-yolk-500 shrink-0" />
                <span>sales@jadeedaljazeera.ae</span>
              </p>
              <div className="pt-2">
                <span className="inline-block px-2.5 py-1 bg-charcoal-900 border border-charcoal-800 text-yolk-400 text-[10px] uppercase font-mono tracking-wider rounded-xs">
                  24/7 Refrigerated Dispatch Active
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-charcoal-500 gap-4">
          <p>© {new Date().getFullYear()} {t.footer.companyName}. {t.footer.rights}</p>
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
