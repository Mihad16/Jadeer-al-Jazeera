import { motion } from 'framer-motion';
import {
  Package,
  SearchCheck,
  Box,
  Layers,
  Truck,
  Handshake,
} from 'lucide-react';
import { EDITORIAL_EASE, VIEWPORT_CONFIG } from '../utils/motion';

export default function ServicesSection({ t }) {
  const icons = [Package, SearchCheck, Box, Layers, Truck, Handshake];

  return (
    <section id="services" className="py-20 sm:py-28 bg-cream-100 border-b border-charcoal-200/70 relative overflow-hidden">
      {/* Subtle ambient background accent */}
      <div className="absolute -bottom-24 left-1/3 w-96 h-96 bg-yolk-300/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
          className="max-w-2xl mb-14"
        >
          <span className="text-xs uppercase tracking-[0.22em] text-yolk-700 font-bold block mb-3">
            {t.services.eyebrow}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-charcoal tracking-tight mb-4">
            {t.services.title}
          </h2>
          <p className="text-charcoal-600 text-base sm:text-lg font-light leading-relaxed">
            {t.services.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.services.cards.map((card, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: EDITORIAL_EASE }}
                whileHover={{ y: -5 }}
                className="bg-white p-7 rounded-xl border border-charcoal-200/80 hover:border-yolk-400 shadow-2xs hover:shadow-lift transition-colors duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-lg bg-yolk-100 border border-yolk-200 flex items-center justify-center text-yolk-800 mb-6 group-hover:bg-yolk-400 group-hover:text-charcoal-950 group-hover:scale-110 group-hover:-rotate-3 transition-all duration-300">
                    <Icon className="w-6 h-6 stroke-[1.75]" />
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-charcoal mb-3 group-hover:text-yolk-800 transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-sm text-charcoal-600 font-light leading-relaxed">
                    {card.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-charcoal-100 text-[11px] font-semibold uppercase tracking-wider text-charcoal-400 group-hover:text-yolk-700 transition-colors">
                  0{idx + 1} • Jadeed Al Jazeera
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
