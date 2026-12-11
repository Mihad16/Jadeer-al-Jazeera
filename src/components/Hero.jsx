import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, PackageCheck, Building2, ShieldCheck, Truck } from 'lucide-react';
import { EDITORIAL_EASE } from '../utils/motion';

export default function Hero({ t }) {
  const sectionRef = useRef(null);
  const highlightIcons = [Building2, PackageCheck, ShieldCheck, Truck];

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const words = t.hero.heading.split(' ');

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 overflow-hidden bg-charcoal-950 text-white"
    >
      {/* Full-width Background Photography with Cinematic Zoom & Subtle Parallax */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <motion.img
          src="/assets/images/hero-eggs.jpg"
          alt="Wholesale fresh eggs and packaging at Jadeed Al Jazeera Egg Trading LLC"
          initial={{ scale: 1.09, opacity: 0.25 }}
          animate={{ scale: 1, opacity: 0.45 }}
          transition={{ duration: 1.4, ease: EDITORIAL_EASE }}
          className="w-full h-full object-cover object-center"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950/95 via-charcoal-950/80 to-charcoal-950/55 rtl:bg-gradient-to-l" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-transparent to-charcoal-950/40" />
      </motion.div>

      {/* Subtle Floating Decorative Ambient Shape */}
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -14, 0], opacity: [0.16, 0.24, 0.16] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-20 right-1/4 w-80 h-80 rounded-full bg-yolk-400/20 blur-[110px] pointer-events-none z-0"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Primary Hero Copy */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-yolk-400/40 text-xs font-medium text-yolk-300"
            >
              <span className="w-2 h-2 rounded-full bg-yolk-400 animate-pulse" />
              <span>{t.hero.badge}</span>
            </motion.div>

            {/* Staggered Word-by-Word Headline Reveal */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.12] text-white flex flex-wrap gap-x-3 gap-y-1">
              {words.map((word, idx) => (
                <span key={`${word}-${idx}`} className="inline-block overflow-hidden">
                  <motion.span
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.08 + idx * 0.055,
                      ease: EDITORIAL_EASE,
                    }}
                    className="inline-block"
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.35, ease: EDITORIAL_EASE }}
              className="text-base sm:text-lg text-charcoal-200 font-light max-w-2xl leading-relaxed"
            >
              {t.hero.description}
            </motion.p>

            {/* Interactive CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.45, ease: EDITORIAL_EASE }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <motion.a
                href="#products"
                whileHover={{ y: -2, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="inline-flex items-center gap-2 bg-yolk-400 hover:bg-yolk-500 text-charcoal-950 font-semibold text-sm px-6 py-3.5 rounded-md transition-colors shadow-md hover:shadow-gold-glow group"
              >
                <span>{t.hero.ctaPrimary}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform rtl:rotate-180 rtl:group-hover:-translate-x-1" />
              </motion.a>

              <motion.a
                href="#contact"
                whileHover={{ y: -2, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/25 font-semibold text-sm px-6 py-3.5 rounded-md backdrop-blur-sm transition-colors"
              >
                <span>{t.hero.ctaSecondary}</span>
              </motion.a>
            </motion.div>
          </div>

          {/* Right Visual Collage Card with Gentle Float */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: EDITORIAL_EASE }}
            className="lg:col-span-5 hidden sm:block"
          >
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="relative rounded-xl overflow-hidden border border-white/15 bg-charcoal-900/60 backdrop-blur-md p-2.5 shadow-2xl"
            >
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden group">
                <img
                  src="/assets/images/grading-facility.jpg"
                  alt="Egg grading and wholesale carton preparation"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/75 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 bg-white/95 text-charcoal px-4 py-3 rounded-lg shadow-lg">
                  <div className="flex items-center gap-3">
                    <img
                      src="/assets/images/logo.jpg"
                      alt="Jadeed Al Jazeera"
                      className="w-10 h-10 object-contain rounded-md border border-charcoal-200/70 bg-white p-0.5 shrink-0"
                    />
                    <div>
                      <p className="text-xs font-bold text-charcoal leading-tight">
                        Jadeed Al Jazeera Egg Trading LLC
                      </p>
                      <p className="text-[11px] text-charcoal-500 mt-0.5">
                        Ajman Focus • UAE Wholesale Supply
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Operations Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.55, ease: EDITORIAL_EASE }}
          className="mt-14 pt-8 border-t border-white/15 grid grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {t.hero.highlights.map((item, idx) => {
            const Icon = highlightIcons[idx % highlightIcons.length];
            return (
              <div key={idx} className="flex items-start gap-3 group">
                <div className="w-10 h-10 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center text-yolk-400 shrink-0 group-hover:bg-yolk-400/20 transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-charcoal-300 font-medium">
                    {item.label}
                  </p>
                  <p className="text-sm sm:text-base font-semibold text-white mt-0.5">
                    {item.value}
                  </p>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
