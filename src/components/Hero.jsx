import { motion } from 'framer-motion';
import { ShieldCheck, Snowflake, Truck, Award, ArrowDown, ChevronRight } from 'lucide-react';

export default function Hero({ t, onOpenQuote }) {
  const statIcons = [Award, Snowflake, Truck, ShieldCheck];

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Subtle background ambient mesh */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-yolk-300/15 rounded-full blur-[140px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Editorial Headline & Actions */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Top Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cream-200 border border-charcoal-200/70 text-xs font-medium text-charcoal-700 w-fit mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-yolk-500 animate-pulse" />
              <span className="tracking-wide">{t.hero.badge}</span>
            </motion.div>

            {/* Main Editorial Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-serif text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-normal tracking-tight text-charcoal leading-[1.08] mb-6"
            >
              <span className="block">{t.hero.headingLine1}</span>
              <span className="block italic text-charcoal-900 font-light underline decoration-yolk-400/80 decoration-4 underline-offset-8">
                {t.hero.headingLine2}
              </span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-base sm:text-lg text-charcoal-600 font-light max-w-2xl leading-relaxed mb-9"
            >
              {t.hero.description}
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 mb-14"
            >
              <button
                type="button"
                onClick={onOpenQuote}
                className="bg-charcoal text-white hover:bg-charcoal-900 px-7 py-3.5 text-sm uppercase tracking-widest font-semibold rounded-xs transition-all shadow-md hover:shadow-lg flex items-center gap-2 border border-charcoal group"
              >
                <span>{t.hero.ctaPrimary}</span>
                <ChevronRight className="w-4 h-4 text-yolk-400 group-hover:translate-x-1 transition-transform rtl:group-hover:-translate-x-1" />
              </button>

              <a
                href="#products"
                className="px-6 py-3.5 text-sm uppercase tracking-widest font-semibold text-charcoal-800 hover:text-charcoal-950 border border-charcoal-300 hover:border-charcoal-700 rounded-xs transition-colors bg-white/40"
              >
                {t.hero.ctaSecondary}
              </a>
            </motion.div>

            {/* Verification Stats Grid */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-charcoal-200/70"
            >
              {t.hero.stats.map((stat, idx) => {
                const Icon = statIcons[idx % statIcons.length];
                return (
                  <div key={idx} className="flex flex-col">
                    <div className="flex items-center gap-1.5 text-yolk-700 mb-1">
                      <Icon className="w-3.5 h-3.5" />
                      <span className="font-serif text-xl sm:text-2xl font-bold text-charcoal tracking-tight">
                        {stat.value}
                      </span>
                    </div>
                    <span className="text-[11px] uppercase tracking-wider text-charcoal-500 font-medium">
                      {stat.label}
                    </span>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* Right Column: Hero Visual Artwork */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            {/* Outer subtle framed container */}
            <div className="relative rounded-sm overflow-hidden p-2 bg-white/70 border border-charcoal-200/60 shadow-xl">
              <div className="relative aspect-4/3 sm:aspect-16/11 overflow-hidden rounded-xs group">
                <img
                  src="/assets/images/hero-eggs.jpg"
                  alt="Farm Fresh Premium Eggs - Jadeed Al Jazeera"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-linear-to-t from-charcoal-950/60 via-transparent to-transparent opacity-60" />

                {/* Floating Authenticity Badge */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md p-3.5 rounded-xs border border-white/60 shadow-md flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-yolk-100 flex items-center justify-center text-yolk-700 font-bold text-xs">
                      A+
                    </div>
                    <div>
                      <p className="text-xs font-bold text-charcoal leading-tight">
                        Grade A Standard Inspected
                      </p>
                      <p className="text-[10px] text-charcoal-500">
                        Haugh Unit 80+ • 100% Guaranteed Freshness
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="inline-block text-[10px] uppercase font-semibold text-yolk-800 bg-yolk-200/80 px-2 py-0.5 rounded-xs">
                      Daily Dispatch
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative minimalist corner element */}
            <div className="absolute -bottom-6 -right-6 w-24 h-24 border-r-2 border-b-2 border-yolk-400/50 pointer-events-none hidden sm:block" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
