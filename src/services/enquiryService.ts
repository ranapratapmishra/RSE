import { isWhatsAppConfigured, siteConfig } from '../config/siteConfig';
import { EnquiryPayload, EnquiryResult } from '../types';

/**
 * WhatsApp & Contact Enquiry Service — Version 1.0
 * Future Version 2.0: Submit form payloads to `POST /api/enquiries`
 * alongside direct WhatsApp handoff.
 */

export function buildCourseEnquiryMessage(courseName?: string): string {
  if (courseName) {
    return `Hello ${siteConfig.brandName}, I am interested in joining the ${courseName}. Please share the course details, fees, and admission process.`;
  }
  return `Hello ${siteConfig.brandName}, I would like to learn more about your Spoken English courses, upcoming batches, and admission process.`;
}

export function buildLiveClassEnquiryMessage(mode?: 'Online' | 'Offline'): string {
  const modeLabel = mode ? `${mode} Live Classes` : 'Live Classes';
  return `Hello ${siteConfig.brandName}, I am interested in joining your ${modeLabel}. Please share the upcoming schedule, demo class details, and admission process.`;
}

export function buildBookEnquiryMessage(bookTitle: string): string {
  return `Hello ${siteConfig.brandName}, I would like to enquire about the availability and Amazon link for the book "${bookTitle}".`;
}

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  if (isWhatsAppConfigured()) {
    const cleanNumber = siteConfig.whatsappNumber.replace(/\D/g, '');
    return `https://wa.me/${cleanNumber}?text=${encoded}`;
  }
  // Safe fallback URL when institute number is awaiting configuration
  return `https://wa.me/?text=${encoded}`;
}

export function formatContactEnquiryMessage(payload: EnquiryPayload): string {
  const lines = [
    `Hello ${siteConfig.brandName},`,
    `Name: ${payload.name.trim()}`,
    `Phone: ${payload.phone.trim()}`,
    payload.email.trim() ? `Email: ${payload.email.trim()}` : null,
    payload.interestedCourse ? `Interested Course: ${payload.interestedCourse}` : null,
    payload.message.trim() ? `Message: ${payload.message.trim()}` : null,
  ].filter(Boolean);

  return lines.join('\n');
}

export const enquiryService = {
  async prepareEnquiry(payload: EnquiryPayload): Promise<EnquiryResult> {
    const formattedMessage = formatContactEnquiryMessage(payload);
    const configured = isWhatsAppConfigured();
    const whatsappUrl = buildWhatsAppUrl(formattedMessage);

    if (configured) {
      return Promise.resolve({
        status: 'ready_for_whatsapp',
        message: 'Your enquiry is validated and ready to send via WhatsApp.',
        whatsappUrl,
        formattedMessage,
      });
    }

    return Promise.resolve({
      status: 'validated_local',
      message:
        'Your enquiry details have been validated on this page (Version 1.0 does not store form data on a server). You can send this prepared message via WhatsApp or copy it below.',
      whatsappUrl,
      formattedMessage,
    });
  },
};
