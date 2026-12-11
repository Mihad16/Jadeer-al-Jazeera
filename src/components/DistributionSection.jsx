import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { MapPin, ArrowUpRight } from 'lucide-react';
import { EDITORIAL_EASE, VIEWPORT_CONFIG } from '../utils/motion';

const MAP_PINS = [
  { id: 'sharjah', label: 'Sharjah', x: 356, y: 102, labelX: 256, labelY: 112 },
  { id: 'ajman', label: 'Ajman', x: 378, y: 84, labelX: 268, labelY: 50 },
  { id: 'rak', label: 'Ras Al Khaimah', x: 422, y: 54, labelX: 304, labelY: 14 },
];

export default function DistributionSection({ t }) {
  const sectionRef = useRef(null);
  const [activeId, setActiveId] = useState('ajman');

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const truckY = useTransform(scrollYProgress, [0, 1], [12, -12]);

  return (
    <section
      ref={sectionRef}
      id="distribution"
      className="py-20 sm:py-28 bg-white border-b border-charcoal-200/70 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
          className="max-w-2xl mb-14"
        >
          <span className="text-xs uppercase tracking-[0.22em] text-yolk-700 font-bold block mb-3">
            {t.distribution.eyebrow}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-charcoal tracking-tight mb-4">
            {t.distribution.title}
          </h2>
          <p className="text-charcoal-600 text-base sm:text-lg font-light leading-relaxed">
            {t.distribution.subtitle}
          </p>
        </motion.div>

        {/* Top Grid: Interactive UAE Map + Logistics Imagery */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-10">
          {/* UAE Map Highlighting Ajman, Sharjah & Ras Al Khaimah */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
            className="lg:col-span-7 bg-charcoal-950 text-white rounded-2xl p-6 sm:p-8 border border-charcoal-800 shadow-xl flex flex-col justify-between relative overflow-hidden"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-yolk-400" />
                <span className="text-xs font-semibold uppercase tracking-wider text-yolk-300">
                  {t.distribution.mapTitle}
                </span>
              </div>
              <span className="text-[11px] font-mono bg-white/10 px-3 py-1 rounded-md text-charcoal-200">
                {t.distribution.mapSubtitle}
              </span>
            </div>

            <div className="relative py-2">
              <svg
                viewBox="0 0 500 290"
                className="w-full h-auto"
                role="img"
                aria-label="UAE distribution map highlighting Ajman, Sharjah, and Ras Al Khaimah"
              >
                <defs>
                  <radialGradient id="pinGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#F5C542" stopOpacity="0.7" />
                    <stop offset="100%" stopColor="#F5C542" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Subtle grid lines */}
                <line x1="0" y1="145" x2="500" y2="145" stroke="#ffffff" strokeOpacity="0.05" />
                <line x1="250" y1="0" x2="250" y2="290" stroke="#ffffff" strokeOpacity="0.05" />

                {/* UAE Landmass Silhouette */}
                <motion.path
                  initial={{ pathLength: 0, opacity: 0.25 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 1.1, ease: EDITORIAL_EASE }}
                  d="M45 225 L95 215 L145 190 L215 165 L295 145 L345 110 L390 75 L430 48 L452 62 L442 105 L455 135 L435 165 L405 155 L385 178 L345 190 L315 232 L240 245 L165 255 L85 262 L40 245 Z"
                  fill="#232B34"
                  stroke="#4A5563"
                  strokeWidth="2"
                />

                {/* Animated Connecting Route Lines: Sharjah -> Ajman -> Ras Al Khaimah */}
                <motion.path
                  d="M356 102 L378 84 L422 54"
                  fill="none"
                  stroke="#F5C542"
                  strokeWidth="2.2"
                  strokeDasharray="5 4"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 0.9 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 1, delay: 0.4, ease: EDITORIAL_EASE }}
                />

                {/* Animated Location Pins */}
                {MAP_PINS.map((pin, idx) => {
                  const isActive = activeId === pin.id;
                  return (
                    <g
                      key={pin.id}
                      className="cursor-pointer"
                      onMouseEnter={() => setActiveId(pin.id)}
                      onClick={() => setActiveId(pin.id)}
                    >
                      {/* Pulsing Glow */}
                      <motion.circle
                        cx={pin.x}
                        cy={pin.y}
                        r={isActive ? 28 : 20}
                        fill="url(#pinGlow)"
                        animate={{
                          scale: isActive ? [1, 1.25, 1] : [1, 1.12, 1],
                          opacity: isActive ? [0.85, 1, 0.85] : [0.45, 0.7, 0.45],
                        }}
                        transition={{
                          duration: 2.6,
                          repeat: Infinity,
                          delay: idx * 0.3,
                          ease: 'easeInOut',
                        }}
                        style={{ transformOrigin: `${pin.x}px ${pin.y}px` }}
                      />

                      {/* Pin Core */}
                      <motion.circle
                        initial={{ scale: 0, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={VIEWPORT_CONFIG}
                        transition={{
                          duration: 0.4,
                          delay: 0.35 + idx * 0.12,
                          ease: EDITORIAL_EASE,
                        }}
                        cx={pin.x}
                        cy={pin.y}
                        r={isActive ? 8.5 : 6.5}
                        fill={isActive ? '#F5C542' : '#FAF9F6'}
                        stroke="#12161B"
                        strokeWidth="2.5"
                      />

                      {/* Pin Label Pill */}
                      <motion.g
                        initial={{ opacity: 0, y: 4 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={VIEWPORT_CONFIG}
                        transition={{
                          duration: 0.4,
                          delay: 0.45 + idx * 0.12,
                          ease: EDITORIAL_EASE,
                        }}
                      >
                        <rect
                          x={pin.labelX}
                          y={pin.labelY}
                          width={pin.id === 'rak' ? 114 : 76}
                          height="24"
                          rx="5"
                          fill={isActive ? '#F5C542' : '#161C22'}
                          stroke={isActive ? '#F5C542' : '#4A5563'}
                          strokeWidth="1"
                        />
                        <text
                          x={pin.labelX + (pin.id === 'rak' ? 57 : 38)}
                          y={pin.labelY + 16}
                          textAnchor="middle"
                          fill={isActive ? '#12161B' : '#FAF9F6'}
                          fontSize="11"
                          fontWeight="600"
                          fontFamily="Plus Jakarta Sans, sans-serif"
                        >
                          {pin.label}
                        </text>
                      </motion.g>
                    </g>
                  );
                })}
              </svg>
            </div>
          </motion.div>

          {/* Right: UAE Distribution & Logistics Photography */}
          <motion.div
            style={{ y: truckY }}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.65, delay: 0.1, ease: EDITORIAL_EASE }}
            className="lg:col-span-5 rounded-2xl overflow-hidden border border-charcoal-200/80 shadow-md relative min-h-[280px] will-change-transform group"
          >
            <motion.img
              initial={{ scale: 1.06 }}
              whileInView={{ scale: 1 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
              src="/assets/images/logistics-truck.jpg"
              alt="Jadeed Al Jazeera wholesale egg distribution vehicle in the UAE"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/75 via-charcoal-950/15 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 text-white">
              <span className="inline-block text-[10px] uppercase tracking-widest font-bold bg-yolk-400 text-charcoal-950 px-2.5 py-1 rounded-md mb-2">
                {t.distribution.mapSubtitle}
              </span>
              <p className="font-serif text-xl font-semibold leading-snug">
                Jadeed Al Jazeera Egg Trading LLC
              </p>
            </div>
          </motion.div>
        </div>

        {/* 3 Modern Location Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.distribution.locations.map((loc, idx) => {
            const isActive = activeId === loc.id;
            return (
              <motion.div
                key={loc.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.5, delay: idx * 0.1, ease: EDITORIAL_EASE }}
                whileHover={{ y: -5 }}
                onMouseEnter={() => setActiveId(loc.id)}
                className={`p-6 rounded-xl border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                  isActive
                    ? 'bg-cream-50 border-yolk-400 shadow-lift'
                    : 'bg-white border-charcoal-200/80 hover:border-yolk-400 shadow-2xs hover:shadow-md'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
                        isActive
                          ? 'bg-yolk-400 text-charcoal-950'
                          : 'bg-cream-100 text-yolk-700 border border-charcoal-200/60'
                      }`}
                    >
                      <MapPin className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md bg-cream-100 text-charcoal-700 border border-charcoal-200/60">
                      {loc.tag}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl font-bold text-charcoal mb-2 flex items-center justify-between">
                    <span>{loc.name}</span>
                    <ArrowUpRight className="w-4 h-4 text-yolk-700 opacity-70" />
                  </h3>

                  <p className="text-sm text-charcoal-600 font-light leading-relaxed">
                    {loc.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
