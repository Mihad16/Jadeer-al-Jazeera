import { motion } from 'framer-motion';
import { EDITORIAL_EASE, VIEWPORT_CONFIG } from '../utils/motion';

export default function ProcessSection({ t }) {
  return (
    <section id="process" className="py-20 sm:py-28 bg-charcoal-950 text-white relative overflow-hidden">
      {/* Subtle decorative ambient glow */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.12, 0.22, 0.12], scale: [1, 1.06, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-0 right-0 w-96 h-96 bg-yolk-400/15 rounded-full blur-[120px] pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
          className="max-w-2xl mb-14"
        >
          <span className="text-xs uppercase tracking-[0.22em] text-yolk-400 font-bold block mb-3">
            {t.process.eyebrow}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white tracking-tight mb-4">
            {t.process.title}
          </h2>
          <p className="text-charcoal-300 text-base sm:text-lg font-light leading-relaxed">
            {t.process.subtitle}
          </p>
        </motion.div>

        <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Animated Desktop Horizontal Connecting Line */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.9, delay: 0.2, ease: EDITORIAL_EASE }}
            style={{ originX: 0 }}
            className="hidden lg:block absolute top-11 left-12 right-12 h-0.5 bg-gradient-to-r from-yolk-400/60 via-yolk-400/35 to-yolk-400/60 z-0"
          />

          {t.process.steps.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.55, delay: 0.1 + idx * 0.12, ease: EDITORIAL_EASE }}
              whileHover={{ y: -4 }}
              className="relative z-10 bg-charcoal-900/85 border border-white/10 hover:border-yolk-400/60 rounded-xl p-6 transition-colors duration-300 flex flex-col justify-between group"
            >
              <div>
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 0.45, delay: 0.18 + idx * 0.12, ease: EDITORIAL_EASE }}
                  className="w-12 h-12 rounded-full bg-yolk-400 text-charcoal-950 font-serif text-xl font-bold flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform duration-300"
                >
                  {step.number}
                </motion.div>
                <h3 className="font-serif text-2xl font-semibold text-white mb-3 group-hover:text-yolk-300 transition-colors">
                  {step.title}
                </h3>
                <p className="text-sm text-charcoal-300 font-light leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
