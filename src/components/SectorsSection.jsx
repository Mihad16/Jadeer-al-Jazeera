import { motion } from 'framer-motion';
import { Hotel, ShoppingCart, Cake, Plane, Quote } from 'lucide-react';

export default function SectorsSection({ t }) {
  const icons = [Hotel, ShoppingCart, Cake, Plane];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-16">
          <span className="text-xs uppercase tracking-[0.25em] text-yolk-700 font-bold block mb-3">
            {t.sectors.eyebrow}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium text-charcoal tracking-tight mb-4">
            {t.sectors.title}
          </h2>
          <p className="text-charcoal-600 text-base sm:text-lg font-light leading-relaxed">
            {t.sectors.subtitle}
          </p>
        </div>

        {/* Sectors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {t.sectors.list.map((sec, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-6 bg-white rounded-xs border border-charcoal-200/80 shadow-2xs hover:border-yolk-400 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xs bg-cream-100 flex items-center justify-center text-charcoal-800 mb-5">
                    <Icon className="w-5 h-5 text-yolk-700" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-charcoal mb-2">
                    {sec.name}
                  </h3>
                  <p className="text-xs text-charcoal-600 font-light leading-relaxed">
                    {sec.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Editorial Culinary Spotlight Card */}
        <div className="bg-cream-200/60 rounded-xs border border-charcoal-200/80 p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 relative rounded-xs overflow-hidden shadow-md">
            <img
              src="/assets/images/culinary-egg.jpg"
              alt="Culinary fine dining egg dish"
              className="w-full aspect-4/3 object-cover"
            />
          </div>

          <div className="lg:col-span-7 space-y-4">
            <Quote className="w-8 h-8 text-yolk-500 opacity-80" />
            <blockquote className="font-serif text-xl sm:text-2xl text-charcoal font-normal leading-relaxed italic">
              "For our signature breakfast and pastry kitchens, egg yolk richness and shell hygiene are non-negotiable. Jadeed Al Jazeera has consistently delivered flawless Grade A eggs at 5:30 AM every single morning across our Dubai properties."
            </blockquote>
            <div className="pt-2">
              <p className="text-sm font-bold text-charcoal">
                Executive Chef Christian M.
              </p>
              <p className="text-xs text-charcoal-500 font-light">
                Cluster Director of Culinary • Luxury Hospitality Group, Dubai
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
