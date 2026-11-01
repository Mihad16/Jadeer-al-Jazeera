import { motion } from 'framer-motion';
import { ShieldCheck, Award, CheckCircle, FileCheck2, QrCode } from 'lucide-react';

export default function ComplianceSection({ t }) {
  const icons = [ShieldCheck, Award, CheckCircle, FileCheck2];

  return (
    <section id="compliance" className="py-24 bg-cream-200/50 border-t border-charcoal-200/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-16">
          <span className="text-xs uppercase tracking-[0.25em] text-yolk-700 font-bold block mb-3">
            {t.compliance.eyebrow}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium text-charcoal tracking-tight mb-4">
            {t.compliance.title}
          </h2>
          <p className="text-charcoal-600 text-base sm:text-lg font-light leading-relaxed">
            {t.compliance.subtitle}
          </p>
        </div>

        {/* Compliance Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.compliance.items.map((item, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white p-6 rounded-xs border border-charcoal-200/80 shadow-2xs hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-full bg-cream-100 border border-charcoal-200/70 flex items-center justify-center text-charcoal-900 mb-6">
                    <Icon className="w-5 h-5 text-yolk-700" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-charcoal mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-charcoal-600 font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-charcoal-100 flex items-center gap-1.5 text-[11px] font-semibold text-charcoal-500 uppercase tracking-wider">
                  <CheckCircle className="w-3.5 h-3.5 text-yolk-600" />
                  <span>Audited Standard</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* UAE Traceability Callout */}
        <div className="mt-12 bg-white p-6 rounded-xs border border-charcoal-200/80 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xs bg-cream-200 flex items-center justify-center shrink-0">
              <QrCode className="w-6 h-6 text-charcoal-800" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-charcoal">
                Batch Traceability & Digital Bill of Lading
              </h4>
              <p className="text-xs text-charcoal-600 font-light mt-0.5">
                Every shipment includes digital temperature logs and farm verification certificates accepted by Dubai Municipality & ADDA.
              </p>
            </div>
          </div>

          <div className="text-xs font-mono font-medium text-charcoal-600 px-3 py-1.5 bg-cream-100 rounded-xs border border-charcoal-200 shrink-0">
            UAE MOHAP & DET Compliant
          </div>
        </div>
      </div>
    </section>
  );
}
