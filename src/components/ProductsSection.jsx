import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { products } from '../data/products';
import { FileText, ChevronRight, X } from 'lucide-react';
import { EDITORIAL_EASE, VIEWPORT_CONFIG } from '../utils/motion';

export default function ProductsSection({ lang, t, onSelectProductForQuote }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProductModal, setSelectedProductModal] = useState(null);

  const filteredProducts =
    activeCategory === 'all'
      ? products
      : products.filter((p) => p.category === activeCategory);

  const categories = [
    { id: 'all', label: t.products.categories.all },
    { id: 'table', label: t.products.categories.table },
    { id: 'organic', label: t.products.categories.organic },
    { id: 'specialty', label: t.products.categories.specialty },
  ];

  return (
    <section id="products" className="py-20 sm:py-28 bg-white border-b border-charcoal-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-charcoal-200/70 gap-6"
        >
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-[0.22em] text-yolk-700 font-bold block mb-3">
              {t.products.eyebrow}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-charcoal tracking-tight mb-3">
              {t.products.title}
            </h2>
            <p className="text-charcoal-600 text-base font-light">
              {t.products.subtitle}
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 text-xs uppercase tracking-wider font-semibold rounded-md transition-all ${
                  activeCategory === cat.id
                    ? 'bg-charcoal text-white shadow-xs'
                    : 'bg-cream-100 border border-charcoal-200 text-charcoal-700 hover:text-charcoal-950 hover:border-charcoal-400'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Products Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          <AnimatePresence mode="popLayout">
          {filteredProducts.map((product, idx) => {
            const eggTypeLabel =
              t.products.categoryLabels[product.category] || product.category;

            return (
              <motion.article
                layout
                key={product.id}
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: EDITORIAL_EASE }}
                whileHover={{ y: -6 }}
                className="bg-cream-50 rounded-xl border border-charcoal-200/80 hover:border-yolk-400 transition-colors duration-300 shadow-2xs hover:shadow-lift flex flex-col justify-between overflow-hidden group"
              >
                <div>
                  {/* Product Image */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-cream-200">
                    <img
                      src={product.image}
                      alt={lang === 'en' ? product.nameEn : product.nameAr}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3 rtl:left-auto rtl:right-3">
                      <span className="bg-charcoal-950/90 backdrop-blur-sm text-yolk-300 text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-md">
                        {product.badge}
                      </span>
                    </div>
                  </div>

                  {/* Product Details */}
                  <div className="p-6">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-yolk-700 mb-1.5">
                      {eggTypeLabel}
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-charcoal mb-2.5 group-hover:text-yolk-800 transition-colors">
                      {lang === 'en' ? product.nameEn : product.nameAr}
                    </h3>
                    <p className="text-sm text-charcoal-600 font-light leading-relaxed mb-5">
                      {lang === 'en' ? product.descriptionEn : product.descriptionAr}
                    </p>

                    {/* Structured Specifications */}
                    <div className="bg-white p-4 rounded-lg border border-charcoal-200/70 space-y-2.5 text-xs">
                      <div className="flex justify-between items-center gap-2 pb-2 border-b border-charcoal-100">
                        <span className="text-charcoal-500">{t.products.specLabels.eggType}:</span>
                        <span className="font-semibold text-charcoal-900 text-right rtl:text-left">
                          {lang === 'en' ? product.specs.color : product.specs.colorAr}
                        </span>
                      </div>
                      <div className="flex justify-between items-center gap-2 pb-2 border-b border-charcoal-100">
                        <span className="text-charcoal-500">{t.products.specLabels.grade}:</span>
                        <span className="font-semibold text-charcoal-900 text-right rtl:text-left">
                          {lang === 'en' ? product.specs.weight : product.specs.weightAr}
                        </span>
                      </div>
                      <div className="flex justify-between items-start gap-2">
                        <span className="text-charcoal-500 shrink-0">{t.products.specLabels.packaging}:</span>
                        <span className="font-semibold text-charcoal-900 text-right rtl:text-left">
                          {lang === 'en' ? product.specs.packaging : product.specs.packagingAr}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="px-6 pb-6 pt-1 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProductModal(product)}
                    className="text-xs font-semibold text-charcoal-700 hover:text-charcoal-950 flex items-center gap-1.5 underline underline-offset-4 decoration-charcoal-300 hover:decoration-charcoal-900"
                  >
                    <FileText className="w-3.5 h-3.5 text-yolk-600" />
                    <span>{t.products.viewSpecs}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onSelectProductForQuote(lang === 'en' ? product.nameEn : product.nameAr)
                    }
                    className="bg-charcoal hover:bg-charcoal-900 text-white text-xs font-semibold uppercase tracking-wider px-4 py-2.5 rounded-md transition-colors flex items-center gap-1.5"
                  >
                    <span>{t.products.specLabels.inquire}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-yolk-400 rtl:rotate-180" />
                  </button>
                </div>
              </motion.article>
            );
          })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Product Specifications Modal */}
      <AnimatePresence>
        {selectedProductModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal-950/65 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="bg-white max-w-xl w-full rounded-xl shadow-2xl border border-charcoal-200 overflow-hidden"
            >
              <div className="p-6 border-b border-charcoal-200 flex items-center justify-between bg-cream-100">
                <div>
                  <span className="text-[11px] uppercase font-bold tracking-widest text-yolk-800">
                    {selectedProductModal.badge}
                  </span>
                  <h4 className="font-serif text-2xl font-bold text-charcoal mt-1">
                    {lang === 'en' ? selectedProductModal.nameEn : selectedProductModal.nameAr}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProductModal(null)}
                  aria-label={t.products.closeSpecs}
                  className="p-1.5 rounded-full hover:bg-charcoal-200/60 text-charcoal-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto text-sm">
                <p className="text-charcoal-600 font-light leading-relaxed">
                  {lang === 'en'
                    ? selectedProductModal.descriptionEn
                    : selectedProductModal.descriptionAr}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="p-3.5 bg-cream-50 rounded-lg border border-charcoal-200/60">
                    <span className="text-[11px] uppercase tracking-wider text-charcoal-500 block">
                      {t.products.specLabels.weight}
                    </span>
                    <span className="font-semibold text-charcoal-900 mt-0.5 block">
                      {lang === 'en'
                        ? selectedProductModal.specs.weight
                        : selectedProductModal.specs.weightAr}
                    </span>
                  </div>

                  <div className="p-3.5 bg-cream-50 rounded-lg border border-charcoal-200/60">
                    <span className="text-[11px] uppercase tracking-wider text-charcoal-500 block">
                      {t.products.specLabels.color}
                    </span>
                    <span className="font-semibold text-charcoal-900 mt-0.5 block">
                      {lang === 'en'
                        ? selectedProductModal.specs.color
                        : selectedProductModal.specs.colorAr}
                    </span>
                  </div>

                  <div className="p-3.5 bg-cream-50 rounded-lg border border-charcoal-200/60">
                    <span className="text-[11px] uppercase tracking-wider text-charcoal-500 block">
                      {t.products.specLabels.packaging}
                    </span>
                    <span className="font-semibold text-charcoal-900 mt-0.5 block">
                      {lang === 'en'
                        ? selectedProductModal.specs.packaging
                        : selectedProductModal.specs.packagingAr}
                    </span>
                  </div>

                  <div className="p-3.5 bg-cream-50 rounded-lg border border-charcoal-200/60">
                    <span className="text-[11px] uppercase tracking-wider text-charcoal-500 block">
                      {t.products.specLabels.shelfLife}
                    </span>
                    <span className="font-semibold text-charcoal-900 mt-0.5 block">
                      {lang === 'en'
                        ? selectedProductModal.specs.shelfLife
                        : selectedProductModal.specs.shelfLifeAr}
                    </span>
                  </div>

                  <div className="p-3.5 bg-cream-50 rounded-lg border border-charcoal-200/60">
                    <span className="text-[11px] uppercase tracking-wider text-charcoal-500 block">
                      {t.products.specLabels.origin}
                    </span>
                    <span className="font-semibold text-charcoal-900 mt-0.5 block">
                      {lang === 'en'
                        ? selectedProductModal.specs.origin
                        : selectedProductModal.specs.originAr}
                    </span>
                  </div>

                  <div className="p-3.5 bg-cream-50 rounded-lg border border-charcoal-200/60">
                    <span className="text-[11px] uppercase tracking-wider text-charcoal-500 block">
                      {t.products.specLabels.haughUnit}
                    </span>
                    <span className="font-semibold text-charcoal-900 mt-0.5 block">
                      {lang === 'en'
                        ? selectedProductModal.specs.haughUnit
                        : selectedProductModal.specs.haughUnitAr}
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-5 bg-cream-100 border-t border-charcoal-200 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProductModal(null)}
                  className="px-4 py-2 text-xs font-semibold text-charcoal-700 hover:text-charcoal-950"
                >
                  {t.products.closeSpecs}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const name =
                      lang === 'en'
                        ? selectedProductModal.nameEn
                        : selectedProductModal.nameAr;
                    setSelectedProductModal(null);
                    onSelectProductForQuote(name);
                  }}
                  className="bg-charcoal hover:bg-charcoal-900 text-white text-xs font-semibold uppercase tracking-wider px-5 py-2.5 rounded-md"
                >
                  {t.products.specLabels.inquire}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
