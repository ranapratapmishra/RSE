import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useWhatsApp } from '../../context/WhatsAppContext';

export const FloatingWhatsApp: React.FC = () => {
  const { openCourseEnquiry } = useWhatsApp();

  return (
    <button
      type="button"
      onClick={() => openCourseEnquiry()}
      aria-label="Enquire on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 h-12 px-4 sm:px-5 rounded-full text-white text-sm font-semibold shadow-xl border border-white/15 transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
      style={{ background: 'var(--hero-gradient)' }}
    >
      <MessageCircle className="w-5 h-5 shrink-0" />
      <span className="hidden sm:inline whitespace-nowrap">WhatsApp Enquiry</span>
    </button>
  );
};
