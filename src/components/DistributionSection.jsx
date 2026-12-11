import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { MapPin, CheckCircle2, Truck } from 'lucide-react';
import { EDITORIAL_EASE, VIEWPORT_CONFIG } from '../utils/motion';

export default function DistributionSection({ t }) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const truckY = useTransform(scrollYProgress, [0, 1], [14, -14]);

  return (
    <section
      ref={sectionRef}
      id="distribution"
      className="py-20 sm:py-28 bg-white border-b border-charcoal-200/70 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Stylized UAE & Ajman Focus Map Visual */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
            className="lg:col-span-6 bg-charcoal-950 text-white rounded-2xl p-6 sm:p-8 border border-charcoal-800 shadow-xl relative overflow-hidden"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-yolk-400" />
                <span className="text-xs font-semibold uppercase tracking-wider text-yolk-300">
                  United Arab Emirates
                </span>
              </div>
              <span className="text-[11px] font-mono bg-white/10 px-2.5 py-1 rounded-md text-charcoal-200">
                Ajman Business Focus
              </span>
            </div>

            {/* Clean Stylized UAE Outline SVG highlighting Ajman */}
            <div className="relative py-4">
              <svg
                viewBox="0 0 500 300"
                className="w-full h-auto"
                role="img"
                aria-label="Map of UAE highlighting Ajman business focus"
              >
                <defs>
                  <radialGradient id="ajmanGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#F5C542" stopOpacity="0.65" />
                    <stop offset="100%" stopColor="#F5C542" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Simplified UAE landmass silhouette */}
                <motion.path
                  initial={{ pathLength: 0, opacity: 0.3 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 1.1, ease: EDITORIAL_EASE }}
                  d="M45 225 L95 215 L145 190 L215 165 L295 145 L345 110 L390 75 L430 48 L452 62 L442 105 L455 135 L435 165 L405 155 L385 178 L345 190 L315 232 L240 245 L165 255 L85 262 L40 245 Z"
                  fill="#262E37"
                  stroke="#4A5563"
                  strokeWidth="2"
                />

                <line x1="0" y1="150" x2="500" y2="150" stroke="#ffffff" strokeOpacity="0.05" />
                <line x1="250" y1="0" x2="250" y2="300" stroke="#ffffff" strokeOpacity="0.05" />

                {/* Ajman Focus Marker with Gentle Pulse */}
                <motion.circle
                  cx="386"
                  cy="82"
                  r="38"
                  fill="url(#ajmanGlow)"
                  animate={{ scale: [1, 1.18, 1], opacity: [0.75, 1, 0.75] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ transformOrigin: '386px 82px' }}
                />
                <circle cx="386" cy="82" r="10" fill="#F5C542" stroke="#12161B" strokeWidth="3" />

                {/* Callout Badge */}
                <g transform="translate(230, 32)">
                  <rect
                    x="0"
                    y="0"
                    width="136"
                    height="36"
                    rx="6"
                    fill="#12161B"
                    stroke="#F5C542"
                    strokeWidth="1.5"
                  />
                  <text
                    x="68"
                    y="22"
                    textAnchor="middle"
                    fill="#FAF9F6"
                    fontSize="12"
                    fontWeight="600"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    Ajman Focus • UAE
                  </text>
                </g>
                <line
                  x1="366"
                  y1="56"
                  x2="380"
                  y2="74"
                  stroke="#F5C542"
                  strokeWidth="1.5"
                  strokeDasharray="3 3"
                />
              </svg>
            </div>

            <div className="mt-4 pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <p className="text-yolk-400 font-semibold uppercase tracking-wider mb-1">
                  {t.distribution.focusTitle}
                </p>
                <p className="text-charcoal-300 font-light leading-relaxed">
                  {t.distribution.focusDesc}
                </p>
              </div>
              <div>
                <p className="text-yolk-400 font-semibold uppercase tracking-wider mb-1">
                  {t.distribution.marketTitle}
                </p>
                <p className="text-charcoal-300 font-light leading-relaxed">
                  {t.distribution.marketDesc}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: Logistics Photography with Subtle Parallax */}
          <motion.div
            style={{ y: truckY }}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.65, delay: 0.1, ease: EDITORIAL_EASE }}
            className="lg:col-span-6 space-y-6 will-change-transform"
          >
            <div className="rounded-2xl overflow-hidden border border-charcoal-200/80 shadow-md">
              <motion.img
                initial={{ scale: 1.06 }}
                whileInView={{ scale: 1 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
                src="/assets/images/logistics-truck.jpg"
                alt="Jadeed Al Jazeera wholesale egg distribution vehicle"
                className="w-full aspect-[16/10] object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>

            <div className="bg-cream-50 rounded-xl p-6 border border-charcoal-200/70 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-yolk-100 border border-yolk-200 flex items-center justify-center text-yolk-800">
                  <Truck className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-charcoal">
                  {t.distribution.focusTitle}
                </h3>
              </div>

              <ul className="space-y-3">
                {t.distribution.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-charcoal-700">
                    <CheckCircle2 className="w-4 h-4 text-forest-600 mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
