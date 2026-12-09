import React, { createContext, useContext, useState } from 'react';
import { Check, Copy, ExternalLink, MessageCircle, X } from 'lucide-react';
import { isWhatsAppConfigured, siteConfig } from '../config/siteConfig';
import {
  buildBookEnquiryMessage,
  buildCourseEnquiryMessage,
  buildLiveClassEnquiryMessage,
  buildWhatsAppUrl,
} from '../services/enquiryService';

interface WhatsAppContextValue {
  openCourseEnquiry: (courseName?: string) => void;
  openLiveClassEnquiry: (mode?: 'Online' | 'Offline') => void;
  openBookEnquiry: (bookTitle: string) => void;
  openCustomEnquiry: (subject: string, message: string) => void;
}

const WhatsAppContext = createContext<WhatsAppContextValue | null>(null);

export const WhatsAppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [modalState, setModalState] = useState<{
    open: boolean;
    subject: string;
    message: string;
  }>({
    open: false,
    subject: '',
    message: '',
  });
  const [copied, setCopied] = useState(false);

  const triggerEnquiry = (subject: string, message: string) => {
    setCopied(false);
    // Always open our crisp WhatsApp handoff drawer/modal or direct link cleanly:
    // Because AI Studio runs inside a sandboxed iframe and window.open can be blocked,
    // an explicit <a target="_blank" rel="noopener noreferrer"> inside a fast modal
    // guarantees zero pop-up blocker issues AND shows the exact pre-filled message!
    setModalState({
      open: true,
      subject,
      message,
    });
  };

  const openCourseEnquiry = (courseName?: string) => {
    triggerEnquiry(
      courseName ? `Course Enquiry — ${courseName}` : 'General Course Enquiry',
      buildCourseEnquiryMessage(courseName)
    );
  };

  const openLiveClassEnquiry = (mode?: 'Online' | 'Offline') => {
    triggerEnquiry(
      mode ? `${mode} Live Classes Enquiry` : 'Live Classes Enquiry',
      buildLiveClassEnquiryMessage(mode)
    );
  };

  const openBookEnquiry = (bookTitle: string) => {
    triggerEnquiry(`Book Enquiry — ${bookTitle}`, buildBookEnquiryMessage(bookTitle));
  };

  const openCustomEnquiry = (subject: string, message: string) => {
    triggerEnquiry(subject, message);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(modalState.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const whatsappHref = buildWhatsAppUrl(modalState.message);
  const configured = isWhatsAppConfigured();

  return (
    <WhatsAppContext.Provider
      value={{
        openCourseEnquiry,
        openLiveClassEnquiry,
        openBookEnquiry,
        openCustomEnquiry,
      }}
    >
      {children}

      {modalState.open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="whatsapp-modal-title"
          onClick={() => setModalState((s) => ({ ...s, open: false }))}
        >
          <div
            className="w-full max-w-lg rounded-3xl bg-[#17171E] border border-white/12 p-6 sm:p-8 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <p className="text-xs font-medium text-[#FFD900] mb-1">WhatsApp Direct Enquiry</p>
                <h3 id="whatsapp-modal-title" className="text-xl font-bold text-white">
                  {modalState.subject}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalState((s) => ({ ...s, open: false }))}
                className="p-2 rounded-xl text-[#A6ACBC] hover:text-white hover:bg-white/8 transition-colors cursor-pointer"
                aria-label="Close enquiry dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="rounded-2xl bg-[#101014] border border-white/10 p-4 mb-5">
              <p className="text-xs text-[#A6ACBC] mb-2">Pre-filled message ready to send</p>
              <p className="text-sm text-white/95 leading-relaxed whitespace-pre-line">
                {modalState.message}
              </p>
            </div>

            {!configured && (
              <p className="text-xs text-[#A6ACBC] mb-5 leading-relaxed">
                Official {siteConfig.brandName} WhatsApp number is being updated. You can still
                open WhatsApp with this prepared message or copy it directly.
              </p>
            )}

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#102D91] hover:bg-[#183DB8] text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Open WhatsApp</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80" />
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/6 hover:bg-white/12 border border-white/10 text-white text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#FFD900]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy Message</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </WhatsAppContext.Provider>
  );
};

export function useWhatsApp(): WhatsAppContextValue {
  const ctx = useContext(WhatsAppContext);
  if (!ctx) {
    throw new Error('useWhatsApp must be used within a WhatsAppProvider');
  }
  return ctx;
}
