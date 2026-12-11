import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { EDITORIAL_EASE, VIEWPORT_CONFIG } from '../utils/motion';

export default function AboutSection({ t }) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], [16, -16]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-20 sm:py-28 bg-white border-b border-charcoal-200/70 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Photography Grid with Subtle Parallax & Image Reveal */}
          <motion.div
            style={{ y: photoY }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
            className="lg:col-span-6 relative will-change-transform"
          >
            <div className="grid grid-cols-12 gap-4 items-end">
              <div className="col-span-8 rounded-xl overflow-hidden border border-charcoal-200/80 shadow-md">
                <motion.img
                  initial={{ scale: 1.07 }}
                  whileInView={{ scale: 1 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
                  src="/assets/images/grading-facility.jpg"
                  alt="Egg sorting and wholesale warehouse operations"
                  className="w-full aspect-[4/3] object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="col-span-4 rounded-xl overflow-hidden border border-charcoal-200/80 shadow-md">
                <motion.img
                  initial={{ scale: 1.07 }}
                  whileInView={{ scale: 1 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 0.9, delay: 0.1, ease: EDITORIAL_EASE }}
                  src="/assets/images/culinary-egg.jpg"
                  alt="Fresh farm egg yolk and shell quality"
                  className="w-full aspect-[3/4] object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.55, delay: 0.15, ease: EDITORIAL_EASE }}
              className="mt-4 rounded-xl bg-cream-100 border border-charcoal-200/80 p-5 flex items-center gap-4 shadow-2xs"
            >
              <div className="h-14 w-14 rounded-lg bg-white border border-charcoal-200/70 p-1.5 shrink-0 flex items-center justify-center">
                <img
                  src="/assets/images/logo.jpg"
                  alt="Jadeed Al Jazeera Egg Trading LLC"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <p className="font-serif text-lg font-bold text-charcoal">
                  Jadeed Al Jazeera Egg Trading LLC
                </p>
                <p className="text-xs text-charcoal-600 mt-0.5">
                  Wholesale Egg Sourcing, Packaging & Distribution • UAE
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.65, delay: 0.1, ease: EDITORIAL_EASE }}
            className="lg:col-span-6 space-y-6"
          >
            <div>
              <span className="text-xs uppercase tracking-[0.22em] text-yolk-700 font-bold block mb-3">
                {t.about.eyebrow}
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-charcoal tracking-tight leading-tight">
                {t.about.title}
              </h2>
            </div>

            <p className="text-base sm:text-lg text-charcoal-700 font-normal leading-relaxed">
              {t.about.lead}
            </p>

            <p className="text-sm sm:text-base text-charcoal-600 font-light leading-relaxed">
              {t.about.body}
            </p>

            <ul className="space-y-3 pt-2">
              {t.about.points.map((point, idx) => (
                <motion.li
                  key={idx}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 0.45, delay: 0.12 + idx * 0.07, ease: EDITORIAL_EASE }}
                  className="flex items-start gap-3 text-sm text-charcoal-800"
                >
                  <CheckCircle2 className="w-5 h-5 text-forest-600 shrink-0 mt-0.5" />
                  <span>{point}</span>
                </motion.li>
              ))}
            </ul>

            <div className="pt-2">
              <motion.a
                href="#contact"
                whileHover={{ y: -2, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 bg-charcoal hover:bg-charcoal-900 text-white text-xs uppercase tracking-wider font-semibold px-6 py-3.5 rounded-md transition-colors shadow-sm group"
              >
                <span>{t.about.cta}</span>
                <ArrowRight className="w-4 h-4 text-yolk-400 group-hover:translate-x-1 transition-transform rtl:rotate-180" />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
