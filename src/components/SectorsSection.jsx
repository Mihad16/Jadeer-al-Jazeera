import { motion } from 'framer-motion';
import {
  UtensilsCrossed,
  Hotel,
  Store,
  ShoppingCart,
  Boxes,
  ChefHat,
} from 'lucide-react';
import { EDITORIAL_EASE, VIEWPORT_CONFIG } from '../utils/motion';

export default function SectorsSection({ t }) {
  const icons = [UtensilsCrossed, Hotel, Store, ShoppingCart, Boxes, ChefHat];

  return (
    <section id="customers" className="py-20 sm:py-28 bg-cream-100 border-b border-charcoal-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
          className="max-w-2xl mb-14"
        >
          <span className="text-xs uppercase tracking-[0.22em] text-yolk-700 font-bold block mb-3">
            {t.customers.eyebrow}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-charcoal tracking-tight mb-4">
            {t.customers.title}
          </h2>
          <p className="text-charcoal-600 text-base sm:text-lg font-light leading-relaxed">
            {t.customers.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.customers.list.map((customer, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <motion.div
                key={customer.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: EDITORIAL_EASE }}
                whileHover={{ y: -5 }}
                className="p-7 bg-white rounded-xl border border-charcoal-200/80 shadow-2xs hover:border-yolk-400 hover:shadow-lift transition-colors duration-300 group"
              >
                <div className="w-12 h-12 rounded-lg bg-cream-100 border border-charcoal-200/60 flex items-center justify-center text-yolk-700 mb-5 group-hover:bg-yolk-400 group-hover:text-charcoal-950 group-hover:scale-110 transition-all duration-300">
                  <Icon className="w-6 h-6 stroke-[1.75]" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-charcoal mb-2.5 group-hover:text-yolk-800 transition-colors">
                  {customer.name}
                </h3>
                <p className="text-sm text-charcoal-600 font-light leading-relaxed">
                  {customer.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
