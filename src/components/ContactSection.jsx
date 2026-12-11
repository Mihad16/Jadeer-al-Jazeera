import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Building2, Copy, Check, Send, AlertCircle } from 'lucide-react';

function buildInitialMessage(prefillData) {
  if (!prefillData) return '';
  const parts = [];
  if (prefillData.selectedGrade) {
    parts.push(`Product: ${prefillData.selectedGrade}`);
  }
  if (prefillData.casesPerWeek) {
    parts.push(
      `Estimated Volume: ${prefillData.casesPerWeek} Master Cases/Week (${prefillData.totalEggs?.toLocaleString()} eggs), Frequency: ${prefillData.frequency}, Location: ${prefillData.location}`
    );
  }
  return parts.join('\n');
}

export default function ContactSection({ t, prefillData }) {
  const defaultBusinessType = t.contact.form.businessTypeOptions[0];

  const [formData, setFormData] = useState({
    businessName: '',
    contactPerson: '',
    phone: '',
    email: '',
    businessType: prefillData?.businessType || defaultBusinessType,
    message: buildInitialMessage(prefillData),
  });

  const [errors, setErrors] = useState({});
  const [isReady, setIsReady] = useState(false);
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!formData.businessName.trim()) {
      nextErrors.businessName = 'Required';
    }
    if (!formData.contactPerson.trim()) {
      nextErrors.contactPerson = 'Required';
    }
    const digits = formData.phone.replace(/\D/g, '');
    if (digits.length < 7) {
      nextErrors.phone = 'Enter a valid phone number';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Enter a valid email address';
    }
    if (!formData.message.trim()) {
      nextErrors.message = 'Required';
    }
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
    <section id="contact" className="py-20 sm:py-28 bg-cream-200/50 border-b border-charcoal-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <span className="text-xs uppercase tracking-[0.22em] text-yolk-700 font-bold block mb-3">
            {t.contact.eyebrow}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-charcoal tracking-tight mb-4">
            {t.contact.title}
          </h2>
          <p className="text-charcoal-600 text-base sm:text-lg font-light leading-relaxed">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Business Focus Info */}
          <div className="lg:col-span-5 bg-white p-8 rounded-xl border border-charcoal-200/80 shadow-2xs space-y-6">
            <div className="flex items-center gap-3.5 pb-5 border-b border-charcoal-100">
              <div className="h-14 w-14 rounded-lg bg-white border border-charcoal-200/70 p-1 shrink-0 flex items-center justify-center">
                <img
                  src="/assets/images/logo.jpg"
                  alt="Jadeed Al Jazeera Egg Trading LLC"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h3 className="font-serif text-2xl font-bold text-charcoal">
                  {t.contact.infoTitle}
                </h3>
                <p className="text-xs text-charcoal-500">Jadeed Al Jazeera Egg Trading LLC</p>
              </div>
            </div>

            <div className="space-y-4 text-sm text-charcoal-700">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-yolk-700 mt-1 shrink-0" />
                <div>
                  <span className="text-xs uppercase tracking-wider text-charcoal-400 block">
                    {t.contact.infoLocationLabel}
                  </span>
                  <span className="font-semibold text-charcoal">
                    {t.contact.infoLocationValue}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Building2 className="w-4 h-4 text-yolk-700 mt-1 shrink-0" />
                <div>
                  <span className="text-xs uppercase tracking-wider text-charcoal-400 block">
                    {t.contact.infoMarketLabel}
                  </span>
                  <span className="font-semibold text-charcoal">
                    {t.contact.infoMarketValue}
                  </span>
                </div>
              </div>
            </div>

            <p className="text-xs text-charcoal-600 font-light leading-relaxed pt-4 border-t border-charcoal-100">
              {t.contact.infoNote}
            </p>
          </div>

          {/* Right Column: Wholesale Enquiry Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-xl border border-charcoal-200/80 shadow-md">
            {isReady ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-5"
              >
                <div className="flex items-start gap-3 p-4 rounded-lg bg-yolk-50 border border-yolk-300 text-charcoal-800">
                  <AlertCircle className="w-5 h-5 text-yolk-700 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-serif text-xl font-bold text-charcoal">
                      {t.contact.form.readyTitle}
                    </h4>
                    <p className="text-xs text-charcoal-600 mt-1 leading-relaxed">
                      {t.contact.form.readyDesc}
                    </p>
                  </div>
                </div>

                <pre className="p-4 rounded-lg bg-cream-50 border border-charcoal-200 text-xs text-charcoal-800 whitespace-pre-wrap font-mono leading-relaxed">
                  {formattedSummary}
                </pre>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 bg-charcoal hover:bg-charcoal-900 text-white text-xs font-semibold uppercase tracking-wider px-5 py-3 rounded-md transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-yolk-400" />
                        <span>{t.contact.form.copiedBtn}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-yolk-400" />
                        <span>{t.contact.form.copyBtn}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsReady(false)}
                    className="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-charcoal border border-charcoal-300 hover:border-charcoal-900 rounded-md transition-colors"
                  >
                    {t.contact.form.editBtn}
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {Object.keys(errors).length > 0 && (
                  <div className="p-3 rounded-md bg-red-50 border border-red-200 text-xs text-red-700">
                    {t.contact.form.validationError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-businessName"
                      className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5"
                    >
                      {t.contact.form.businessName} *
                    </label>
                    <input
                      id="contact-businessName"
                      type="text"
                      name="businessName"
                      value={formData.businessName}
                      onChange={handleChange}
                      placeholder={t.contact.form.businessNamePlaceholder}
                      className={`w-full text-sm bg-cream-50 border rounded-md px-3.5 py-2.5 text-charcoal placeholder:text-charcoal-400 focus:outline-none focus:bg-white ${
                        errors.businessName
                          ? 'border-red-500'
                          : 'border-charcoal-200 focus:border-charcoal'
                      }`}
                    />
                    {errors.businessName && (
                      <p className="text-[11px] text-red-600 mt-1">{errors.businessName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-person"
                      className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5"
                    >
                      {t.contact.form.contactPerson} *
                    </label>
                    <input
                      id="contact-person"
                      type="text"
                      name="contactPerson"
                      value={formData.contactPerson}
                      onChange={handleChange}
                      placeholder={t.contact.form.contactPersonPlaceholder}
                      className={`w-full text-sm bg-cream-50 border rounded-md px-3.5 py-2.5 text-charcoal placeholder:text-charcoal-400 focus:outline-none focus:bg-white ${
                        errors.contactPerson
                          ? 'border-red-500'
                          : 'border-charcoal-200 focus:border-charcoal'
                      }`}
                    />
                    {errors.contactPerson && (
                      <p className="text-[11px] text-red-600 mt-1">{errors.contactPerson}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5"
                    >
                      {t.contact.form.phone} *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      name="phone"
                      dir="ltr"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder={t.contact.form.phonePlaceholder}
                      className={`w-full text-sm bg-cream-50 border rounded-md px-3.5 py-2.5 text-charcoal placeholder:text-charcoal-400 focus:outline-none focus:bg-white ${
                        errors.phone
                          ? 'border-red-500'
                          : 'border-charcoal-200 focus:border-charcoal'
                      }`}
                    />
                    {errors.phone && (
                      <p className="text-[11px] text-red-600 mt-1">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5"
                    >
                      {t.contact.form.email} *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder={t.contact.form.emailPlaceholder}
                      className={`w-full text-sm bg-cream-50 border rounded-md px-3.5 py-2.5 text-charcoal placeholder:text-charcoal-400 focus:outline-none focus:bg-white ${
                        errors.email
                          ? 'border-red-500'
                          : 'border-charcoal-200 focus:border-charcoal'
                      }`}
                    />
                    {errors.email && (
                      <p className="text-[11px] text-red-600 mt-1">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-businessType"
                    className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5"
                  >
                    {t.contact.form.businessType}
                  </label>
                  <select
                    id="contact-businessType"
                    name="businessType"
                    value={formData.businessType}
                    onChange={handleChange}
                    className="w-full text-sm bg-cream-50 border border-charcoal-200 rounded-md px-3.5 py-2.5 text-charcoal focus:outline-none focus:border-charcoal focus:bg-white"
                  >
                    {t.contact.form.businessTypeOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5"
                  >
                    {t.contact.form.message} *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder={t.contact.form.messagePlaceholder}
                    className={`w-full text-sm bg-cream-50 border rounded-md px-3.5 py-2.5 text-charcoal placeholder:text-charcoal-400 focus:outline-none focus:bg-white ${
                      errors.message
                        ? 'border-red-500'
                        : 'border-charcoal-200 focus:border-charcoal'
                    }`}
                  />
                  {errors.message && (
                    <p className="text-[11px] text-red-600 mt-1">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-charcoal hover:bg-charcoal-900 text-white text-xs font-semibold uppercase tracking-wider px-7 py-3.5 rounded-md transition-colors shadow-sm"
                >
                  <Send className="w-4 h-4 text-yolk-400" />
                  <span>{t.contact.form.submit}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
