import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { usePageTitle } from '../hooks/usePageTitle';
import { isValidExternalUrl, siteConfig } from '../config/siteConfig';
import { coursesData } from '../data/courses';
import { enquiryService } from '../services/enquiryService';
import { EnquiryPayload, EnquiryResult } from '../types';
import { useWhatsApp } from '../context/WhatsAppContext';

const initialForm: EnquiryPayload = {
  name: '',
  phone: '',
  email: '',
  interestedCourse: coursesData[0]?.title ?? '',
  message: '',
};

export const ContactPage: React.FC = () => {
  usePageTitle('Contact');
  const { openCourseEnquiry } = useWhatsApp();

  const [form, setForm] = useState<EnquiryPayload>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof EnquiryPayload, string>>>({});
  const [result, setResult] = useState<EnquiryResult | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof EnquiryPayload, string>> = {};

    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }

    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone or WhatsApp number.';
    }

    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address or leave it blank.';
    }

    if (!form.message.trim() || form.message.trim().length < 6) {
      nextErrors.message = 'Please add a short message about your learning goals.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setResult(null);
    if (!validate()) return;

    setSubmitting(true);
    try {
      const response = await enquiryService.prepareEnquiry(form);
      setResult(response);
    } finally {
      setSubmitting(false);
    }
  };

  const socialItems = [
    { label: 'YouTube', url: siteConfig.socialLinks.youtube },
    { label: 'Instagram', url: siteConfig.socialLinks.instagram },
    { label: 'Facebook', url: siteConfig.socialLinks.facebook },
    { label: 'LinkedIn', url: siteConfig.socialLinks.linkedin },
  ].filter((item) => isValidExternalUrl(item.url));

  return (
    <div>
      {/* Header Banner */}
      <section className="py-14 sm:py-20 border-b border-white/8 relative overflow-hidden">
        <div
          className="pointer-events-none absolute -top-24 right-0 w-[440px] h-[260px] rounded-full blur-[120px] opacity-25"
          style={{ background: 'var(--hero-gradient)' }}
          aria-hidden="true"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <p className="text-sm font-semibold text-[#FFD900] mb-2.5">Get in Touch</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight max-w-2xl">
            Contact REBEL Spoken English
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#A6ACBC] max-w-2xl leading-relaxed">
            Reach out for batch schedules, course recommendations, live classes, or book
            availability.
          </p>
        </div>
      </section>

      {/* Two-Column Contact Layout */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Institute Contact Details & Location Placeholder */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl surface-card p-7 sm:p-8 space-y-6">
                <h2 className="text-xl font-bold text-white">Institute Details</h2>

                <div className="space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <MessageCircle className="w-5 h-5 text-[#FFD900] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-[#A6ACBC] mb-0.5">WhatsApp Enquiry</p>
                      <p className="font-semibold text-white">
                        {siteConfig.whatsappNumber || 'Configurable in siteConfig.ts'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone className="w-5 h-5 text-[#FFD900] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-[#A6ACBC] mb-0.5">Phone</p>
                      <p className="font-semibold text-white">
                        {siteConfig.contactPhone || 'Official phone pending confirmation'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail className="w-5 h-5 text-[#FFD900] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-[#A6ACBC] mb-0.5">Email</p>
                      <p className="font-semibold text-white">
                        {siteConfig.contactEmail || 'Official email pending confirmation'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <MapPin className="w-5 h-5 text-[#FFD900] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-[#A6ACBC] mb-0.5">Institute Address</p>
                      <p className="font-semibold text-white">
                        {siteConfig.address || 'Institute address configurable'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock className="w-5 h-5 text-[#FFD900] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-[#A6ACBC] mb-0.5">Enquiry Hours</p>
                      <p className="font-semibold text-white">
                        {siteConfig.officeHours || 'Confirmed via WhatsApp'}
                      </p>
                    </div>
                  </div>
                </div>

                {socialItems.length > 0 && (
                  <div className="pt-5 border-t border-white/8">
                    <p className="text-xs font-semibold text-[#A6ACBC] mb-3">
                      Social Channels
                    </p>
                    <div className="flex flex-wrap gap-3">
                      {socialItems.map((s) => (
                        <a
                          key={s.label}
                          href={s.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3.5 py-2 rounded-xl bg-white/6 hover:bg-white/12 text-xs font-semibold text-white transition-colors"
                        >
                          {s.label}
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => openCourseEnquiry()}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#102D91] hover:bg-[#183DB8] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Quick WhatsApp Chat</span>
                  </button>
                </div>
              </div>


              {/* Clickable Institute Location Map */}
              <a
                href="https://maps.app.goo.gl/brGeKQCh9H9UDfSj6"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Rebel Spoken English location in Google Maps"
                className="block rounded-3xl surface-card p-7 space-y-3 cursor-pointer group hover:border-[#FFD900]/40 transition-all duration-300"
              >
                <div className="flex items-center gap-2 text-sm font-bold text-white">
                  <MapPin className="w-4 h-4 text-[#FFD900]" />
                  <span>Institute Location Map</span>
                </div>

                <div
                  className="rounded-2xl h-44 flex flex-col items-center justify-center text-center p-5 border border-white/8 group-hover:border-[#FFD900]/30 transition-all duration-300"
                  style={{
                    background:
                      'linear-gradient(135deg, rgba(16,45,145,0.22), rgba(101,0,128,0.18), rgba(16,16,20,0.9))',
                  }}
                >
                  <MapPin className="w-7 h-7 text-[#FFD900] mb-2 group-hover:scale-110 transition-transform" />

                  <p className="text-sm font-semibold text-white">
                    Rebel Spoken English
                  </p>

                  <p className="text-xs text-[#A6ACBC] mt-1 max-w-xs">
                    3rd Floor Pandui Place, Boring Road Chauraha,
                    Patna Bihar 800001
                  </p>

                  <span className="text-xs text-[#FFD900] mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    Click to View on Google Maps ↗
                  </span>
                </div>
              </a>

            </div>

            {/* Right Column: Validated Enquiry Form with WhatsApp Handoff */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl surface-card p-7 sm:p-10">
                <h2 className="text-2xl font-bold text-white mb-2">Send an Enquiry</h2>
                <p className="text-sm text-[#A6ACBC] mb-8">
                  Fill in your details below to prepare a structured course enquiry ready
                  for instant WhatsApp delivery.
                </p>

                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-white/90 mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Enter your name"
                        className="w-full px-4 py-3 rounded-xl bg-[#101014] border border-white/12 text-sm text-white placeholder:text-[#A6ACBC]/60 focus:border-[#FFD900] focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-[#FF6B7A] flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-semibold text-white/90 mb-2"
                      >
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="e.g. 9876543210"
                        className="w-full px-4 py-3 rounded-xl bg-[#101014] border border-white/12 text-sm text-white placeholder:text-[#A6ACBC]/60 focus:border-[#FFD900] focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-[#FF6B7A] flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-white/90 mb-2"
                      >
                        Email Address (Optional)
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#101014] border border-white/12 text-sm text-white placeholder:text-[#A6ACBC]/60 focus:border-[#FFD900] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-[#FF6B7A] flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-course"
                        className="block text-xs font-semibold text-white/90 mb-2"
                      >
                        Interested Course
                      </label>
                      <select
                        id="contact-course"
                        value={form.interestedCourse}
                        onChange={(e) =>
                          setForm({ ...form, interestedCourse: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-[#101014] border border-white/12 text-sm text-white focus:border-[#FFD900] focus:outline-none"
                      >
                        {coursesData.map((course) => (
                          <option key={course.id} value={course.title}>
                            {course.title}
                          </option>
                        ))}
                        <option value="Live Classes (Online / Offline)">
                          Live Classes (Online / Offline)
                        </option>
                        <option value="Books & Study Materials">
                          Books &amp; Study Materials
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-white/90 mb-2"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Share your current level, preferred timing, or question..."
                      className="w-full px-4 py-3 rounded-xl bg-[#101014] border border-white/12 text-sm text-white placeholder:text-[#A6ACBC]/60 focus:border-[#FFD900] focus:outline-none resize-y"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-[#FF6B7A] flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#102D91] hover:bg-[#183DB8] text-white text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60"
                  >
                    <Send className="w-4 h-4" />
                    <span>{submitting ? 'Preparing...' : 'Prepare WhatsApp Enquiry'}</span>
                  </button>
                </form>

                {/* Honest Frontend Validation & WhatsApp Handoff Result */}
                {result && (
                  <div
                    role="status"
                    className="mt-7 rounded-2xl bg-[#101014] border border-[#FFD900]/35 p-6 space-y-4"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#FFD900] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-bold text-white">
                          Enquiry Ready to Send
                        </p>
                        <p className="text-xs sm:text-sm text-[#A6ACBC] mt-1 leading-relaxed">
                          {result.message}
                        </p>
                      </div>
                    </div>

                    <div className="rounded-xl bg-[#17171E] border border-white/8 p-4 text-xs text-white/90 whitespace-pre-line leading-relaxed">
                      {result.formattedMessage}
                    </div>

                    {result.whatsappUrl && (
                      <div className="flex flex-wrap gap-3">
                        <a
                          href={result.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#102D91] hover:bg-[#183DB8] text-white text-sm font-semibold transition-colors"
                        >
                          <MessageCircle className="w-4 h-4" />
                          <span>Send on WhatsApp</span>
                          <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                        </a>
                        <button
                          type="button"
                          onClick={() => {
                            setForm(initialForm);
                            setResult(null);
                          }}
                          className="px-4 py-3 rounded-xl bg-white/6 hover:bg-white/12 text-white text-sm font-medium transition-colors cursor-pointer"
                        >
                          Reset Form
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
