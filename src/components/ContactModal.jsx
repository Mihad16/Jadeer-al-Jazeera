import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Copy, Check, AlertCircle } from 'lucide-react';

export default function ContactModal({ isOpen, onClose, t, lang, prefillData }) {
  const [formData, setFormData] = useState({
    businessName: '',
    contactPerson: '',
    phone: '',
    email: '',
    businessType: prefillData?.businessType || t.contact.form.businessTypeOptions[0],
    message: prefillData?.selectedGrade ? `Interested product: ${prefillData.selectedGrade}` : '',
  });

  const [errors, setErrors] = useState({});
  const [isReady, setIsReady] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const validate = () => {
    const nextErrors = {};
    if (!formData.businessName.trim()) nextErrors.businessName = 'Required';
    if (!formData.contactPerson.trim()) nextErrors.contactPerson = 'Required';
    if (formData.phone.replace(/\D/g, '').length < 7) nextErrors.phone = 'Valid phone required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim()))
      nextErrors.email = 'Valid email required';
    if (!formData.message.trim()) nextErrors.message = 'Required';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setIsReady(true);
    setCopied(false);
  };

  const formattedSummary = [
    `Wholesale Enquiry — Jadeed Al Jazeera Egg Trading LLC`,
    `Business Name: ${formData.businessName}`,
    `Contact Person: ${formData.contactPerson}`,
    `Phone Number: ${formData.phone}`,
    `Email: ${formData.email}`,
    `Business Type: ${formData.businessType}`,
    `Message: ${formData.message}`,
  ].join('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal-950/70 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          className="bg-white max-w-lg w-full rounded-xl shadow-2xl border border-charcoal-200 overflow-hidden"
        >
          {/* Header */}
          <div className="p-5 sm:p-6 bg-cream-100 border-b border-charcoal-200 flex items-center justify-between">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-yolk-800">
                {t.nav.quoteBtn}
              </span>
              <h3 className="font-serif text-2xl font-bold text-charcoal mt-0.5">
                {lang === 'en' ? 'Wholesale Enquiry' : 'استفسار الجملة'}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="p-1.5 rounded-full hover:bg-charcoal-200/60 text-charcoal-600"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="p-5 sm:p-6 max-h-[78vh] overflow-y-auto">
            {isReady ? (
              <div className="space-y-4">
                <div className="flex items-start gap-2.5 p-3.5 rounded-lg bg-yolk-50 border border-yolk-300 text-xs text-charcoal-800">
                  <AlertCircle className="w-4 h-4 text-yolk-700 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-sm text-charcoal">{t.contact.form.readyTitle}</p>
                    <p className="mt-1 text-charcoal-600 leading-relaxed">
                      {t.contact.form.readyDesc}
                    </p>
                  </div>
                </div>

                <pre className="p-3.5 rounded-lg bg-cream-50 border border-charcoal-200 text-xs text-charcoal-800 whitespace-pre-wrap font-mono leading-relaxed">
                  {formattedSummary}
                </pre>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 bg-charcoal hover:bg-charcoal-900 text-white text-xs font-semibold uppercase tracking-wider px-4 py-2.5 rounded-md"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-yolk-400" /> : <Copy className="w-3.5 h-3.5 text-yolk-400" />}
                    <span>{copied ? t.contact.form.copiedBtn : t.contact.form.copyBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsReady(false)}
                    className="px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-charcoal border border-charcoal-300 rounded-md"
                  >
                    {t.contact.form.editBtn}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4 text-xs">
                <div>
                  <label className="block font-semibold uppercase tracking-wider text-charcoal-700 mb-1">
                    {t.contact.form.businessName} *
                  </label>
                  <input
                    type="text"
                    name="businessName"
                    value={formData.businessName}
                    onChange={handleChange}
                    placeholder={t.contact.form.businessNamePlaceholder}
                    className={`w-full bg-cream-50 border rounded-md p-2.5 text-charcoal focus:outline-none ${
                      errors.businessName ? 'border-red-500' : 'border-charcoal-200 focus:border-charcoal'
                    }`}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold uppercase tracking-wider text-charcoal-700 mb-1">
                      {t.contact.form.contactPerson} *
                    </label>
                    <input
                      type="text"
                      name="contactPerson"
                      value={formData.contactPerson}
                      onChange={handleChange}
                      placeholder={t.contact.form.contactPersonPlaceholder}
                      className={`w-full bg-cream-50 border rounded-md p-2.5 text-charcoal focus:outline-none ${
                        errors.contactPerson ? 'border-red-500' : 'border-charcoal-200 focus:border-charcoal'
                      }`}
                    />
                  </div>
                  <div>
                    <label className="block font-semibold uppercase tracking-wider text-charcoal-700 mb-1">
                      {t.contact.form.phone} *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      dir="ltr"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder={t.contact.form.phonePlaceholder}
                      className={`w-full bg-cream-50 border rounded-md p-2.5 text-charcoal focus:outline-none ${
                        errors.phone ? 'border-red-500' : 'border-charcoal-200 focus:border-charcoal'
                      }`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold uppercase tracking-wider text-charcoal-700 mb-1">
                      {t.contact.form.email} *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder={t.contact.form.emailPlaceholder}
                      className={`w-full bg-cream-50 border rounded-md p-2.5 text-charcoal focus:outline-none ${
                        errors.email ? 'border-red-500' : 'border-charcoal-200 focus:border-charcoal'
                      }`}
                    />
                  </div>
                  <div>
                    <label className="block font-semibold uppercase tracking-wider text-charcoal-700 mb-1">
                      {t.contact.form.businessType}
                    </label>
                    <select
                      name="businessType"
                      value={formData.businessType}
                      onChange={handleChange}
                      className="w-full bg-cream-50 border border-charcoal-200 rounded-md p-2.5 text-charcoal focus:outline-none focus:border-charcoal"
                    >
                      {t.contact.form.businessTypeOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-semibold uppercase tracking-wider text-charcoal-700 mb-1">
                    {t.contact.form.message} *
                  </label>
                  <textarea
                    name="message"
                    rows="3"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder={t.contact.form.messagePlaceholder}
                    className={`w-full bg-cream-50 border rounded-md p-2.5 text-charcoal focus:outline-none ${
                      errors.message ? 'border-red-500' : 'border-charcoal-200 focus:border-charcoal'
                    }`}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-charcoal hover:bg-charcoal-900 text-white font-semibold uppercase tracking-wider py-3 rounded-md flex items-center justify-center gap-2 transition-colors"
                >
                  <Send className="w-3.5 h-3.5 text-yolk-400" />
                  <span>{t.contact.form.submit}</span>
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
