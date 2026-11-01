import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, Truck, Box, Calendar, Clock, ChevronRight, Check } from 'lucide-react';

export default function WholesaleCalculator({ lang, t, onApplyCalculationToQuote }) {
  const [businessType, setBusinessType] = useState(t.calculator.businessTypes[0]);
  const [casesPerWeek, setCasesPerWeek] = useState(40);
  const [frequency, setFrequency] = useState(t.calculator.frequencyOptions[0]);
  const [emirate, setEmirate] = useState(t.calculator.emirates[0]);

  const totalEggs = casesPerWeek * 360;
  const palletCount = Math.ceil(casesPerWeek / 30);
  const fleetType = casesPerWeek > 100 ? 'Dedicated 7.5T Refrigerated Unit' : 'Multi-Drop 3.5T Chilled Van';

  const handleApply = () => {
    onApplyCalculationToQuote({
      businessType,
      casesPerWeek,
      totalEggs,
      frequency,
      emirate,
    });
  };

  return (
    <section id="calculator" className="py-24 bg-cream-200/40 border-y border-charcoal-200/70 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <span className="text-xs uppercase tracking-[0.25em] text-yolk-700 font-bold block mb-3">
            {t.calculator.eyebrow}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium text-charcoal tracking-tight mb-3">
            {t.calculator.title}
          </h2>
          <p className="text-charcoal-600 text-base font-light">
            {t.calculator.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Column */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-xs border border-charcoal-200/80 shadow-xs space-y-6">
            {/* Business Category */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-600 mb-2">
                {t.calculator.businessType}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {t.calculator.businessTypes.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setBusinessType(type)}
                    className={`px-3 py-2.5 text-xs text-left rtl:text-right font-medium rounded-xs border transition-all ${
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

            {/* Weekly Volume Slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-charcoal-600">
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
                type="range"
                min="5"
                max="300"
                step="5"
                value={casesPerWeek}
                onChange={(e) => setCasesPerWeek(Number(e.target.value))}
                className="w-full h-2 bg-cream-300 rounded-lg appearance-none cursor-pointer accent-yolk-500"
              />

              <div className="flex justify-between text-[11px] text-charcoal-400 mt-1 font-mono">
                <span>5 cases (1,800 eggs)</span>
                <span>150 cases (54,000 eggs)</span>
                <span>300+ cases (108,000+ eggs)</span>
              </div>
            </div>

            {/* Delivery Frequency & Destination Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-600 mb-2">
                  {t.calculator.deliveryFrequency}
                </label>
                <select
                  value={frequency}
                  onChange={(e) => setFrequency(e.target.value)}
                  className="w-full text-xs font-medium bg-cream-50 border border-charcoal-200 rounded-xs px-3 py-2.5 text-charcoal focus:outline-none focus:border-charcoal"
                >
                  {t.calculator.frequencyOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-600 mb-2">
                  {t.calculator.destination}
                </label>
                <select
                  value={emirate}
                  onChange={(e) => setEmirate(e.target.value)}
                  className="w-full text-xs font-medium bg-cream-50 border border-charcoal-200 rounded-xs px-3 py-2.5 text-charcoal focus:outline-none focus:border-charcoal"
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

          {/* Results Summary Column */}
          <div className="lg:col-span-5 bg-charcoal text-white p-6 sm:p-8 rounded-xs shadow-xl border border-charcoal-800 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-charcoal-700 mb-6">
                <span className="text-xs uppercase tracking-widest text-yolk-400 font-semibold flex items-center gap-1.5">
                  <Calculator className="w-4 h-4" />
                  Estimated Fleet Allocation
                </span>
                <span className="text-[11px] font-mono text-charcoal-400">
                  {emirate} Route
                </span>
              </div>

              {/* Big Stat */}
              <div className="mb-6">
                <span className="text-xs font-light text-charcoal-400 uppercase tracking-wider block mb-1">
                  {t.calculator.summary.totalEggs}
                </span>
                <span className="font-serif text-4xl sm:text-5xl font-bold text-white tracking-tight">
                  {totalEggs.toLocaleString()}
                </span>
                <span className="text-xs text-yolk-400 block mt-1">
                  Fresh Farm Packaged ({casesPerWeek} Master Cartons)
                </span>
              </div>

              {/* Breakdown Grid */}
              <div className="space-y-3.5 text-xs border-t border-charcoal-700/80 pt-4 mb-8">
                <div className="flex items-center justify-between">
                  <span className="text-charcoal-400 flex items-center gap-2">
                    <Box className="w-3.5 h-3.5 text-yolk-400" />
                    {t.calculator.summary.palletCount}
                  </span>
                  <span className="font-medium text-white">{palletCount} Euro Pallet(s)</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-charcoal-400 flex items-center gap-2">
                    <Truck className="w-3.5 h-3.5 text-yolk-400" />
                    {t.calculator.summary.fleetRequirement}
                  </span>
                  <span className="font-medium text-white">{fleetType}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-charcoal-400 flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-yolk-400" />
                    {t.calculator.summary.estimatedTurnaround}
                  </span>
                  <span className="font-medium text-yolk-300">Next Day 05:00 AM Delivery</span>
                </div>
              </div>
            </div>

            {/* Direct Proposal Button */}
            <button
              type="button"
              onClick={handleApply}
              className="w-full bg-yolk-400 hover:bg-yolk-300 text-charcoal-950 font-bold uppercase tracking-wider text-xs py-3.5 px-4 rounded-xs transition-colors flex items-center justify-center gap-2 group"
            >
              <span>{t.calculator.summary.actionBtn}</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform rtl:group-hover:-translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
