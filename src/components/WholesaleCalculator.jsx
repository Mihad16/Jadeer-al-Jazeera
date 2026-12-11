import { useState } from 'react';
import { motion } from 'framer-motion';
import { Truck, Box, Calendar, ChevronRight } from 'lucide-react';
import { EDITORIAL_EASE, VIEWPORT_CONFIG } from '../utils/motion';

export default function WholesaleCalculator({ t, onApplyCalculationToQuote }) {
  const [businessType, setBusinessType] = useState(t.calculator.businessTypes[0]);
  const [casesPerWeek, setCasesPerWeek] = useState(40);
  const [frequency, setFrequency] = useState(t.calculator.frequencyOptions[0]);
  const [location, setLocation] = useState(t.calculator.emirates[0]);

  const totalEggs = casesPerWeek * 360;
  const palletCount = Math.ceil(casesPerWeek / 30);
  const orderScale = casesPerWeek >= 90 ? 'Palletized Wholesale' : 'Master Case Wholesale';

  const handleApply = () => {
    onApplyCalculationToQuote({
      businessType,
      casesPerWeek,
      totalEggs,
      frequency,
      location,
    });
  };

  return (
    <section id="calculator" className="py-20 sm:py-24 bg-cream-100 border-b border-charcoal-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
          className="max-w-2xl mb-12"
        >
          <span className="text-xs uppercase tracking-[0.22em] text-yolk-700 font-bold block mb-3">
            {t.calculator.eyebrow}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal tracking-tight mb-3">
            {t.calculator.title}
          </h2>
          <p className="text-charcoal-600 text-base font-light">
            {t.calculator.subtitle}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.6, delay: 0.08, ease: EDITORIAL_EASE }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          {/* Controls Column */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-xl border border-charcoal-200/80 shadow-2xs space-y-6">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-600 mb-2.5">
                {t.calculator.businessType}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {t.calculator.businessTypes.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setBusinessType(type)}
                    className={`px-3.5 py-2.5 text-xs text-left rtl:text-right font-medium rounded-md border transition-all ${
                      businessType === type
                        ? 'border-charcoal bg-charcoal text-white'
                        : 'border-charcoal-200 bg-cream-50 text-charcoal hover:border-charcoal-400'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label
                  htmlFor="weekly-cases-range"
                  className="text-xs font-semibold uppercase tracking-wider text-charcoal-600"
                >
                  {t.calculator.weeklyCases}
                </label>
                <div className="text-right">
                  <span className="font-serif text-2xl font-bold text-charcoal">
                    {casesPerWeek}
                  </span>
                  <span className="text-xs text-charcoal-500 font-normal ml-1">cases</span>
                </div>
              </div>

              <input
                id="weekly-cases-range"
                type="range"
                min="5"
                max="300"
                step="5"
                value={casesPerWeek}
                onChange={(e) => setCasesPerWeek(Number(e.target.value))}
                className="w-full h-2 bg-cream-300 rounded-lg appearance-none cursor-pointer accent-yolk-500"
              />

              <div className="flex justify-between text-[11px] text-charcoal-400 mt-1.5 font-mono">
                <span>5 cases (1,800 eggs)</span>
                <span>150 cases (54,000 eggs)</span>
                <span>300 cases (108,000 eggs)</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="calc-frequency"
                  className="block text-xs font-semibold uppercase tracking-wider text-charcoal-600 mb-2"
                >
                  {t.calculator.deliveryFrequency}
                </label>
                <select
                  id="calc-frequency"
                  value={frequency}
                  onChange={(e) => setFrequency(e.target.value)}
                  className="w-full text-xs font-medium bg-cream-50 border border-charcoal-200 rounded-md px-3 py-2.5 text-charcoal focus:outline-none focus:border-charcoal"
                >
                  {t.calculator.frequencyOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="calc-location"
                  className="block text-xs font-semibold uppercase tracking-wider text-charcoal-600 mb-2"
                >
                  {t.calculator.destination}
                </label>
                <select
                  id="calc-location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full text-xs font-medium bg-cream-50 border border-charcoal-200 rounded-md px-3 py-2.5 text-charcoal focus:outline-none focus:border-charcoal"
                >
                  {t.calculator.emirates.map((em) => (
                    <option key={em} value={em}>
                      {em}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Summary Card */}
          <div className="lg:col-span-5 bg-charcoal-950 text-white p-6 sm:p-8 rounded-xl shadow-xl space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-yolk-400 block">
                  Estimated Requirement
                </span>
                <span className="font-serif text-xl font-semibold text-white">
                  {businessType}
                </span>
              </div>
              <Box className="w-6 h-6 text-yolk-400" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                <span className="text-[11px] uppercase tracking-wider text-charcoal-300 block mb-1">
                  {t.calculator.summary.totalEggs}
                </span>
                <span className="font-serif text-2xl font-bold text-white">
                  {totalEggs.toLocaleString()}
                </span>
              </div>

              <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                <span className="text-[11px] uppercase tracking-wider text-charcoal-300 block mb-1">
                  {t.calculator.summary.palletCount}
                </span>
                <span className="font-serif text-2xl font-bold text-yolk-400">
                  {palletCount} {palletCount === 1 ? 'Pallet' : 'Pallets'}
                </span>
              </div>
            </div>

            <div className="space-y-2.5 text-xs text-charcoal-300 pt-1">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-yolk-400" />
                  {t.calculator.summary.fleetRequirement}
                </span>
                <span className="font-semibold text-white">{orderScale}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-yolk-400" />
                  {t.calculator.deliveryFrequency}
                </span>
                <span className="font-semibold text-white">{frequency}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleApply}
              className="w-full bg-yolk-400 hover:bg-yolk-500 text-charcoal-950 font-semibold text-xs uppercase tracking-wider py-3.5 px-5 rounded-md transition-colors flex items-center justify-center gap-2"
            >
              <span>{t.calculator.summary.actionBtn}</span>
              <ChevronRight className="w-4 h-4 rtl:rotate-180" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
