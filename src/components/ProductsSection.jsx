import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { products } from '../data/products';
import { SlidersHorizontal, Check, FileText, ChevronRight, X, ArrowUpRight } from 'lucide-react';

export default function ProductsSection({ lang, t, onSelectProductForQuote }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProductModal, setSelectedProductModal] = useState(null);

  const filteredProducts = activeCategory === 'all'
    ? products
    : products.filter((p) => p.category === activeCategory);

  const categories = [
    { id: 'all', label: t.products.categories.all },
    { id: 'table', label: t.products.categories.table },
    { id: 'organic', label: t.products.categories.organic },
    { id: 'specialty', label: t.products.categories.specialty },
  ];

  return (
    <section id="products" className="py-24 sm:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-charcoal-200/60 gap-6">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-[0.25em] text-yolk-700 font-bold block mb-3">
              {t.products.eyebrow}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium text-charcoal tracking-tight mb-3">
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
                className={`px-4 py-2 text-xs uppercase tracking-wider font-semibold rounded-xs transition-all ${
                  activeCategory === cat.id
                    ? 'bg-charcoal text-white shadow-xs'
                    : 'bg-white border border-charcoal-200 text-charcoal-600 hover:text-charcoal-900 hover:border-charcoal-400'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white rounded-xs border border-charcoal-200/80 hover:border-yolk-400/80 transition-all duration-300 shadow-2xs hover:shadow-lg flex flex-col justify-between overflow-hidden group"
            >
              <div>
                {/* Product Photo Showcase */}
                <div className="relative aspect-16/10 overflow-hidden bg-cream-200">
                  <img
                    src={product.image}
                    alt={lang === 'en' ? product.nameEn : product.nameAr}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 rtl:left-auto rtl:right-3">
                    <span className="bg-charcoal-900/90 backdrop-blur-sm text-yolk-300 text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-xs">
                      {product.badge}
                    </span>
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-6">
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-charcoal mb-2 group-hover:text-yolk-800 transition-colors">
                    {lang === 'en' ? product.nameEn : product.nameAr}
                  </h3>
                  <p className="text-xs sm:text-sm text-charcoal-600 font-light leading-relaxed mb-6 line-clamp-3">
                    {lang === 'en' ? product.descriptionEn : product.descriptionAr}
                  </p>

                  {/* Core Specifications Table */}
                  <div className="bg-cream-100/70 p-4 rounded-xs border border-charcoal-200/50 space-y-2.5 text-xs font-light">
                    <div className="flex justify-between items-center pb-1.5 border-b border-charcoal-200/40">
                      <span className="text-charcoal-500 font-normal">{t.products.specLabels.weight}:</span>
                      <span className="font-medium text-charcoal-900">
                        {lang === 'en' ? product.specs.weight : product.specs.weightAr}
                      </span>
                    </div>
                    <div className="flex justify-between items-center pb-1.5 border-b border-charcoal-200/40">
                      <span className="text-charcoal-500 font-normal">{t.products.specLabels.packaging}:</span>
                      <span className="font-medium text-charcoal-900 truncate max-w-[180px]">
                        {lang === 'en' ? product.specs.packaging : product.specs.packagingAr}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-charcoal-500 font-normal">{t.products.specLabels.shelfLife}:</span>
                      <span className="font-medium text-charcoal-900">
                        {lang === 'en' ? product.specs.shelfLife : product.specs.shelfLifeAr}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="px-6 pb-6 pt-2 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProductModal(product)}
                  className="text-xs font-semibold text-charcoal-700 hover:text-charcoal-950 flex items-center gap-1 underline underline-offset-4 decoration-charcoal-300 hover:decoration-charcoal-900"
                >
                  <FileText className="w-3.5 h-3.5 text-yolk-600" />
                  <span>{t.products.viewSpecs}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onSelectProductForQuote(lang === 'en' ? product.nameEn : product.nameAr)}
                  className="bg-cream-200 hover:bg-yolk-400 text-charcoal text-xs font-semibold uppercase tracking-wider px-3.5 py-2 rounded-xs border border-charcoal-200/80 transition-colors flex items-center gap-1.5"
                >
                  <span>{t.products.specLabels.inquire}</span>
                  <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Technical Spec Sheet Modal */}
      <AnimatePresence>
        {selectedProductModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal-950/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="bg-white max-w-xl w-full rounded-xs shadow-2xl border border-charcoal-200 overflow-hidden"
            >
              <div className="p-6 border-b border-charcoal-200 flex items-center justify-between bg-cream-100">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-yolk-800">
                    Technical Specifications
                  </span>
                  <h4 className="font-serif text-2xl font-bold text-charcoal mt-1">
                    {lang === 'en' ? selectedProductModal.nameEn : selectedProductModal.nameAr}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProductModal(null)}
                  className="p-1.5 rounded-full hover:bg-charcoal-200/60 text-charcoal-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto text-sm">
                <p className="text-charcoal-600 font-light leading-relaxed">
                  {lang === 'en' ? selectedProductModal.descriptionEn : selectedProductModal.descriptionAr}
                </p>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="p-3 bg-cream-100 rounded-xs border border-charcoal-200/40">
                    <span className="text-[11px] uppercase tracking-wider text-charcoal-500 block">
                      {t.products.specLabels.weight}
                    </span>
                    <span className="font-semibold text-charcoal-900 text-sm mt-0.5 block">
                      {lang === 'en' ? selectedProductModal.specs.weight : selectedProductModal.specs.weightAr}
                    </span>
                  </div>

                  <div className="p-3 bg-cream-100 rounded-xs border border-charcoal-200/40">
                    <span className="text-[11px] uppercase tracking-wider text-charcoal-500 block">
                      {t.products.specLabels.color}
                    </span>
                    <span className="font-semibold text-charcoal-900 text-sm mt-0.5 block">
                      {lang === 'en' ? selectedProductModal.specs.color : selectedProductModal.specs.colorAr}
                    </span>
                  </div>

                  <div className="p-3 bg-cream-100 rounded-xs border border-charcoal-200/40">
                    <span className="text-[11px] uppercase tracking-wider text-charcoal-500 block">
                      {t.products.specLabels.packaging}
                    </span>
                    <span className="font-semibold text-charcoal-900 text-sm mt-0.5 block">
                      {lang === 'en' ? selectedProductModal.specs.packaging : selectedProductModal.specs.packagingAr}
                    </span>
                  </div>

                  <div className="p-3 bg-cream-100 rounded-xs border border-charcoal-200/40">
                    <span className="text-[11px] uppercase tracking-wider text-charcoal-500 block">
                      Freshness Haugh Unit
                    </span>
                    <span className="font-semibold text-charcoal-900 text-sm mt-0.5 block">
                      {lang === 'en' ? selectedProductModal.specs.haughUnit : selectedProductModal.specs.haughUnitAr}
                    </span>
                  </div>

                  <div className="col-span-2 p-3 bg-cream-100 rounded-xs border border-charcoal-200/40">
                    <span className="text-[11px] uppercase tracking-wider text-charcoal-500 block">
                      {t.products.specLabels.origin}
                    </span>
                    <span className="font-semibold text-charcoal-900 text-sm mt-0.5 block">
                      {lang === 'en' ? selectedProductModal.specs.origin : selectedProductModal.specs.originAr}
                    </span>
                  </div>
                </div>

                <div className="p-4 bg-yolk-50 border border-yolk-300 rounded-xs flex items-center justify-between">
                  <div className="text-xs text-charcoal-800">
                    <span className="font-bold block">Certified Cold-Chain Dispatch</span>
                    <span>Guaranteed constant 2°C – 4°C storage & delivery across the UAE.</span>
                  </div>
                </div>
              </div>

              <div className="p-4 border-t border-charcoal-200 bg-cream-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProductModal(null)}
                  className="px-4 py-2 text-xs font-semibold text-charcoal-600 hover:text-charcoal-900"
                >
                  {t.products.closeSpecs}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const gradeName = lang === 'en' ? selectedProductModal.nameEn : selectedProductModal.nameAr;
                    setSelectedProductModal(null);
                    onSelectProductForQuote(gradeName);
                  }}
                  className="bg-charcoal text-white hover:bg-charcoal-900 px-5 py-2 text-xs font-semibold uppercase tracking-wider rounded-xs flex items-center gap-1.5"
                >
                  <span>{t.products.specLabels.inquire}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
