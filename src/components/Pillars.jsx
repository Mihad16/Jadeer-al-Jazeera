import { motion } from 'framer-motion';
import { ThermometerSnowflake, Eye, Truck, CheckCircle2 } from 'lucide-react';

export default function Pillars({ t }) {
  const icons = [ThermometerSnowflake, Eye, Truck];

  return (
    <section id="quality" className="py-24 bg-cream-200/50 border-y border-charcoal-200/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <span className="text-xs uppercase tracking-[0.25em] text-yolk-700 font-bold block mb-3">
            {t.pillars.eyebrow}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium text-charcoal tracking-tight mb-4">
            {t.pillars.title}
          </h2>
          <p className="text-charcoal-600 text-base sm:text-lg font-light leading-relaxed">
            {t.pillars.subtitle}
          </p>
        </div>

        {/* 3 Pillar Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.pillars.cards.map((card, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="bg-[#FAF9F6] p-8 rounded-xs border border-charcoal-200/80 hover:border-yolk-400 transition-all duration-300 shadow-2xs hover:shadow-md flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <div className="w-12 h-12 rounded-xs bg-cream-200 border border-charcoal-200/60 flex items-center justify-center text-charcoal-900 group-hover:bg-yolk-400/20 group-hover:text-yolk-800 transition-colors">
                      <Icon className="w-6 h-6 stroke-[1.5]" />
                    </div>
                    <span className="text-xs font-mono font-medium text-charcoal-500 uppercase px-2.5 py-1 bg-cream-100 rounded-xs border border-charcoal-200/40">
                      {card.metric}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-charcoal mb-3">
                    {card.title}
                  </h3>
                  <p className="text-sm text-charcoal-600 font-light leading-relaxed mb-6">
                    {card.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-charcoal-200/50 flex items-center gap-2 text-xs font-medium text-charcoal-700">
                  <CheckCircle2 className="w-4 h-4 text-yolk-600" />
                  <span>Verified Operational Standard</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
