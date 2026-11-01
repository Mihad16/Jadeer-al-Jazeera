import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, CheckCircle2, PhoneCall } from 'lucide-react';

export default function ContactModal({ isOpen, onClose, t, lang, prefillData }) {
  const [formData, setFormData] = useState({
    company: '',
    name: '',
    email: '',
    phone: '',
    emirate: 'Dubai',
    grade: '',
    volume: '',
    notes: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [refId, setRefId] = useState('');

  useEffect(() => {
    if (prefillData) {
      setFormData((prev) => ({
        ...prev,
        company: prefillData.businessType || prev.company,
        emirate: prefillData.emirate || prev.emirate,
        grade: prefillData.selectedGrade || prev.grade,
        volume: prefillData.casesPerWeek ? `${prefillData.casesPerWeek} Master Cases / Week` : prev.volume,
        notes: prefillData.totalEggs ? `Estimated calculation: ${prefillData.totalEggs.toLocaleString()} eggs / week (${prefillData.frequency})` : prev.notes,
      }));
    }
  }, [prefillData]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setRefId(Math.floor(100000 + Math.random() * 900000).toString());
    }, 700);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal-950/70 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white max-w-lg w-full rounded-xs shadow-2xl border border-charcoal-200 overflow-hidden"
        >
          {/* Header */}
          <div className="p-6 bg-cream-100 border-b border-charcoal-200 flex items-center justify-between">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-yolk-800">
                {t.nav.quoteBtn}
              </span>
              <h3 className="font-serif text-2xl font-bold text-charcoal mt-0.5">
                {lang === 'en' ? 'Wholesale Supply Request' : 'طلب توريد تجاري بالجملة'}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-charcoal-200/60 text-charcoal-600"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="p-6 max-h-[75vh] overflow-y-auto">
            {submitted ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-yolk-100 text-yolk-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h4 className="font-serif text-2xl font-bold text-charcoal">
                  {t.contact.form.successTitle}
                </h4>
                <p className="text-xs text-charcoal-600 font-light leading-relaxed">
                  {t.contact.form.successDesc}
                </p>
                <div className="p-2.5 bg-cream-100 rounded-xs border border-charcoal-200 font-mono text-xs text-charcoal-800 w-fit mx-auto">
                  {t.contact.form.refNumber}{refId}
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-3 px-6 py-2 bg-charcoal text-white text-xs font-semibold uppercase tracking-wider rounded-xs"
                >
                  Close Window
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="block font-semibold uppercase tracking-wider text-charcoal-700 mb-1">
                    {t.contact.form.company} *
                  </label>
                  <input
                    type="text"
                    required
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder={t.contact.form.companyPlaceholder}
                    className="w-full bg-cream-50 border border-charcoal-200 rounded-xs p-2.5 text-charcoal focus:outline-none focus:border-charcoal"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold uppercase tracking-wider text-charcoal-700 mb-1">
                      {t.contact.form.name} *
                    </label>
                    <input
                      type="text"
                      required
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder={t.contact.form.namePlaceholder}
                      className="w-full bg-cream-50 border border-charcoal-200 rounded-xs p-2.5 text-charcoal focus:outline-none focus:border-charcoal"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold uppercase tracking-wider text-charcoal-700 mb-1">
                      {t.contact.form.phone} *
                    </label>
                    <input
                      type="tel"
                      required
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder={t.contact.form.phonePlaceholder}
                      className="w-full bg-cream-50 border border-charcoal-200 rounded-xs p-2.5 text-charcoal focus:outline-none focus:border-charcoal"
                      dir="ltr"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold uppercase tracking-wider text-charcoal-700 mb-1">
                      {t.contact.form.email} *
                    </label>
                    <input
                      type="email"
                      required
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder={t.contact.form.emailPlaceholder}
                      className="w-full bg-cream-50 border border-charcoal-200 rounded-xs p-2.5 text-charcoal focus:outline-none focus:border-charcoal"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold uppercase tracking-wider text-charcoal-700 mb-1">
                      {t.contact.form.emirate}
                    </label>
                    <select
                      name="emirate"
                      value={formData.emirate}
                      onChange={handleChange}
                      className="w-full bg-cream-50 border border-charcoal-200 rounded-xs p-2.5 text-charcoal focus:outline-none focus:border-charcoal"
                    >
                      <option value="Dubai">Dubai</option>
                      <option value="Abu Dhabi">Abu Dhabi</option>
                      <option value="Sharjah">Sharjah</option>
                      <option value="Ajman">Ajman</option>
                      <option value="Ras Al Khaimah">Ras Al Khaimah</option>
                      <option value="Fujairah">Fujairah</option>
                      <option value="Umm Al Quwain">Umm Al Quwain</option>
                    </select>
                  </div>
                </div>

                {formData.grade && (
                  <div>
                    <label className="block font-semibold uppercase tracking-wider text-charcoal-700 mb-1">
                      {t.contact.form.grade}
                    </label>
                    <input
                      type="text"
                      name="grade"
                      value={formData.grade}
                      onChange={handleChange}
                      className="w-full bg-cream-100 border border-charcoal-200 rounded-xs p-2.5 text-charcoal font-medium"
                    />
                  </div>
                )}

                <div>
                  <label className="block font-semibold uppercase tracking-wider text-charcoal-700 mb-1">
                    {t.contact.form.volume}
                  </label>
                  <input
                    type="text"
                    name="volume"
                    value={formData.volume}
                    onChange={handleChange}
                    placeholder={t.contact.form.volumePlaceholder}
                    className="w-full bg-cream-50 border border-charcoal-200 rounded-xs p-2.5 text-charcoal focus:outline-none focus:border-charcoal"
                  />
                </div>

                <div>
                  <label className="block font-semibold uppercase tracking-wider text-charcoal-700 mb-1">
                    {t.contact.form.notes}
                  </label>
                  <textarea
                    rows={2}
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    placeholder={t.contact.form.notesPlaceholder}
                    className="w-full bg-cream-50 border border-charcoal-200 rounded-xs p-2.5 text-charcoal focus:outline-none focus:border-charcoal"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-charcoal hover:bg-charcoal-900 text-white font-semibold uppercase tracking-wider py-3 rounded-xs flex items-center justify-center gap-2 mt-2"
                >
                  {submitting ? t.contact.form.submitting : t.contact.form.submit}
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
