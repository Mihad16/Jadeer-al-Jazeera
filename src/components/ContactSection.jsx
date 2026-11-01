import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, MessageSquare } from 'lucide-react';

export default function ContactSection({ lang, t, prefillData }) {
  const [formData, setFormData] = useState({
    company: prefillData?.businessType || '',
    name: '',
    email: '',
    phone: '',
    emirate: prefillData?.emirate || 'Dubai',
    grade: prefillData?.selectedGrade || 'Grade A Large Table Eggs (Brown)',
    volume: prefillData?.casesPerWeek ? `${prefillData.casesPerWeek} Master Cases / Week` : '',
    notes: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [refId, setRefId] = useState('');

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
    }, 900);
  };

  return (
    <section id="contact" className="py-24 bg-cream-200/50 border-t border-charcoal-200/70 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-16">
          <span className="text-xs uppercase tracking-[0.25em] text-yolk-700 font-bold block mb-3">
            {t.contact.eyebrow}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium text-charcoal tracking-tight mb-4">
            {t.contact.title}
          </h2>
          <p className="text-charcoal-600 text-base sm:text-lg font-light leading-relaxed">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Commercial Office Info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white p-8 rounded-xs border border-charcoal-200/80 shadow-2xs space-y-6">
              <h3 className="font-serif text-2xl font-bold text-charcoal">
                {t.contact.direct.title}
              </h3>

              <div className="space-y-4 text-xs sm:text-sm text-charcoal-700">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-yolk-700 mt-1 shrink-0" />
                  <div>
                    <span className="text-charcoal-400 text-xs block">Landline Office</span>
                    <a href="tel:+97142883921" className="font-medium hover:text-charcoal-950" dir="ltr">
                      {t.contact.direct.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageSquare className="w-4 h-4 text-yolk-700 mt-1 shrink-0" />
                  <div>
                    <span className="text-charcoal-400 text-xs block">Wholesale WhatsApp / Mobile</span>
                    <a href="https://wa.me/971554218890" target="_blank" rel="noopener noreferrer" className="font-medium hover:text-charcoal-950" dir="ltr">
                      {t.contact.direct.mobile}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-yolk-700 mt-1 shrink-0" />
                  <div>
                    <span className="text-charcoal-400 text-xs block">Trade Inquiries Email</span>
                    <a href="mailto:sales@jadeedaljazeera.ae" className="font-medium hover:text-charcoal-950">
                      {t.contact.direct.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-yolk-700 mt-1 shrink-0" />
                  <div>
                    <span className="text-charcoal-400 text-xs block">Distribution Complex</span>
                    <span className="font-medium">
                      {t.contact.direct.address}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-yolk-700 mt-1 shrink-0" />
                  <div>
                    <span className="text-charcoal-400 text-xs block">Operational Schedule</span>
                    <span className="font-medium">
                      {t.contact.direct.hours}
                    </span>
                  </div>
                </div>
              </div>

              {/* UAE Cold Chain Dispatch Guarantee */}
              <div className="pt-4 border-t border-charcoal-200/50">
                <span className="text-[11px] font-mono text-charcoal-500 uppercase tracking-wider block">
                  Cold Logistics Response Time
                </span>
                <span className="text-xs font-semibold text-charcoal-800 mt-0.5 block">
                  Guaranteed 2-Hour Procurement Reply for UAE Enterprises
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Wholesale Inquiry Form */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-xs border border-charcoal-200/80 shadow-md">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center space-y-4"
              >
                <div className="w-16 h-16 rounded-full bg-yolk-100 text-yolk-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-3xl font-bold text-charcoal">
                  {t.contact.form.successTitle}
                </h3>
                <p className="text-sm text-charcoal-600 font-light max-w-md mx-auto leading-relaxed">
                  {t.contact.form.successDesc}
                </p>
                <div className="p-3 bg-cream-100 rounded-xs border border-charcoal-200 font-mono text-xs text-charcoal-800 w-fit mx-auto">
                  {t.contact.form.refNumber}{refId}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      company: '',
                      name: '',
                      email: '',
                      phone: '',
                      emirate: 'Dubai',
                      grade: '',
                      volume: '',
                      notes: '',
                    });
                  }}
                  className="mt-4 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-charcoal border border-charcoal-300 hover:border-charcoal-900 rounded-xs"
                >
                  Submit Another Request
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
                      {t.contact.form.company} *
                    </label>
                    <input
                      type="text"
                      name="company"
                      required
                      value={formData.company}
                      onChange={handleChange}
                      placeholder={t.contact.form.companyPlaceholder}
                      className="w-full text-xs bg-cream-50 border border-charcoal-200 rounded-xs px-3.5 py-3 text-charcoal placeholder:text-charcoal-400 focus:outline-none focus:border-charcoal focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
                      {t.contact.form.name} *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder={t.contact.form.namePlaceholder}
                      className="w-full text-xs bg-cream-50 border border-charcoal-200 rounded-xs px-3.5 py-3 text-charcoal placeholder:text-charcoal-400 focus:outline-none focus:border-charcoal focus:bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
                      {t.contact.form.email} *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder={t.contact.form.emailPlaceholder}
                      className="w-full text-xs bg-cream-50 border border-charcoal-200 rounded-xs px-3.5 py-3 text-charcoal placeholder:text-charcoal-400 focus:outline-none focus:border-charcoal focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
                      {t.contact.form.phone} *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder={t.contact.form.phonePlaceholder}
                      className="w-full text-xs bg-cream-50 border border-charcoal-200 rounded-xs px-3.5 py-3 text-charcoal placeholder:text-charcoal-400 focus:outline-none focus:border-charcoal focus:bg-white"
                      dir="ltr"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
                      {t.contact.form.emirate}
                    </label>
                    <select
                      name="emirate"
                      value={formData.emirate}
                      onChange={handleChange}
                      className="w-full text-xs bg-cream-50 border border-charcoal-200 rounded-xs px-3 py-3 text-charcoal focus:outline-none focus:border-charcoal"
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

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
                      {t.contact.form.volume}
                    </label>
                    <input
                      type="text"
                      name="volume"
                      value={formData.volume}
                      onChange={handleChange}
                      placeholder={t.contact.form.volumePlaceholder}
                      className="w-full text-xs bg-cream-50 border border-charcoal-200 rounded-xs px-3.5 py-3 text-charcoal placeholder:text-charcoal-400 focus:outline-none focus:border-charcoal focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
                    {t.contact.form.notes}
                  </label>
                  <textarea
                    rows={3}
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    placeholder={t.contact.form.notesPlaceholder}
                    className="w-full text-xs bg-cream-50 border border-charcoal-200 rounded-xs px-3.5 py-3 text-charcoal placeholder:text-charcoal-400 focus:outline-none focus:border-charcoal focus:bg-white"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-charcoal hover:bg-charcoal-900 text-white hover:text-yolk-300 font-semibold uppercase tracking-widest text-xs py-3.5 rounded-xs transition-colors flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <span>{t.contact.form.submitting}</span>
                  ) : (
                    <>
                      <span>{t.contact.form.submit}</span>
                      <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
