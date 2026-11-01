import { motion } from 'framer-motion';
import { Truck, ThermometerSnowflake, ShieldAlert, Cpu, Navigation, Sparkles } from 'lucide-react';

export default function LogisticsSection({ t }) {
  return (
    <section id="logistics" className="py-24 sm:py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <span className="text-xs uppercase tracking-[0.25em] text-yolk-700 font-bold block mb-3">
            {t.logistics.eyebrow}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium text-charcoal tracking-tight mb-4">
            {t.logistics.title}
          </h2>
          <p className="text-charcoal-600 text-base sm:text-lg font-light leading-relaxed">
            {t.logistics.subtitle}
          </p>
        </div>

        {/* Feature 1: The Fleet */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-20 pb-20 border-b border-charcoal-200/60">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-xs overflow-hidden border border-charcoal-200/80 shadow-lg group">
              <img
                src="/assets/images/logistics-truck.jpg"
                alt="Jadeed Al Jazeera Refrigerated Fleet Dubai"
                className="w-full aspect-16/10 object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute top-4 left-4 bg-charcoal-900/90 backdrop-blur-sm text-white px-3 py-1.5 rounded-xs text-xs font-mono flex items-center gap-2">
                <ThermometerSnowflake className="w-3.5 h-3.5 text-yolk-400" />
                <span>Active 3.2°C Telemetry</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 space-y-5"
          >
            <div className="w-10 h-10 rounded-xs bg-cream-200 border border-charcoal-200 flex items-center justify-center text-charcoal-900">
              <Truck className="w-5 h-5 stroke-[1.5]" />
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal">
              {t.logistics.fleetTitle}
            </h3>

            <p className="text-charcoal-600 text-sm sm:text-base font-light leading-relaxed">
              {t.logistics.fleetDesc}
            </p>

            <ul className="space-y-3 pt-2 text-xs sm:text-sm text-charcoal-700">
              <li className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-yolk-500" />
                <span>Pre-cooled loading docks at Dubai Central Wholesale Hub</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-yolk-500" />
                <span>Multi-zone climate compartments for table eggs and liquid egg totes</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-yolk-500" />
                <span>Daily scheduled morning routes across Dubai, Abu Dhabi, and Northern Emirates</span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Feature 2: High Tech Sorting Facility */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 lg:order-2 relative"
          >
            <div className="relative rounded-xs overflow-hidden border border-charcoal-200/80 shadow-lg group">
              <img
                src="/assets/images/grading-facility.jpg"
                alt="Automated Egg Grading Facility"
                className="w-full aspect-16/10 object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute top-4 right-4 bg-charcoal-900/90 backdrop-blur-sm text-white px-3 py-1.5 rounded-xs text-xs font-mono flex items-center gap-2">
                <Cpu className="w-3.5 h-3.5 text-yolk-400" />
                <span>Optical Grading Active</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 lg:order-1 space-y-5"
          >
            <div className="w-10 h-10 rounded-xs bg-cream-200 border border-charcoal-200 flex items-center justify-center text-charcoal-900">
              <Sparkles className="w-5 h-5 stroke-[1.5]" />
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal">
              {t.logistics.facilityTitle}
            </h3>

            <p className="text-charcoal-600 text-sm sm:text-base font-light leading-relaxed">
              {t.logistics.facilityDesc}
            </p>

            <ul className="space-y-3 pt-2 text-xs sm:text-sm text-charcoal-700">
              <li className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-yolk-500" />
                <span>Acoustic resonance testing detects invisible micro-cracks</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-yolk-500" />
                <span>High-speed optical weighing to within 0.1-gram precision</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-yolk-500" />
                <span>Hygienic robotic tray packing reducing human contact to zero</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
