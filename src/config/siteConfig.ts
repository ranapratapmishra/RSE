/**
 * Central Brand & Business Configuration for REBEL Spoken English
 *
 * Update values here to configure contact details, WhatsApp integration,
 * social links, and institute profile across the entire website.
 * Empty strings keep placeholder / "Coming Soon" states active safely.
 */
export const siteConfig = {
  brandName: 'REBEL Spoken English',
  shortName: 'REBEL',
  directorName: 'Kanhaiya Sir',
  directorRole: 'Director & Lead Mentor',
  tagline: 'Speak English With Confidence',

  // Configure with country code and digits only (no +, spaces, or dashes).
  // Example: "919876543210"
  whatsappNumber: '83406 22445',

  // Confirmed contact details (leave empty until verified by institute)
  contactPhone: '83406 22445',
  contactEmail: 'rebelspokenenglishbihar@gmail.com',
  address: '3rd Floor Pandui Place, Boring Road Chauraha, Patna, Bihar 800001',
  officeHours: '6:00 AM - 9:00 PM (Mon-Sat)',

  // Social links (only valid URLs render as active links)
  socialLinks: {
    youtube: 'https://www.youtube.com/@rebelspokenenglish',
    instagram: 'https://www.instagram.com/rebelspokenenglish?evlk=b2s5OGVqd3ZkbGtn',
    facebook: '',
    linkedin: '',
  },

  // Editable mentor profile placeholders (do not fabricate credentials)
  mentor: {
    name: 'Kanhaiya Sir',
    designation: 'Director & Mentor',
    intro:
      'Dedicated to practical spoken English mentorship, clear communication habits, and building natural stage and workplace confidence for learners of every background.',
    philosophy:
      'Fluency grows through daily speaking practice, structured feedback, and a supportive environment where learners overcome hesitation step by step.',
    highlights: [
      {
        label: 'Focus Area',
        value: 'Spoken English & Communication',
      },
      {
        label: 'Teaching Style',
        value: 'Practical, Interactive & Guided',
      },
      {
        label: 'Credentials & Milestones',
        value: 'Verified profile details — Editable in siteConfig',
      },
    ],
    achievements: [
      {
        title: 'Structured Communication Framework',
        detail: 'Placeholder — Replace with verified institute milestone.',
      },
      {
        title: 'Live & Classroom Mentorship',
        detail: 'Placeholder — Replace with confirmed teaching milestone.',
      },
      {
        title: 'Published Learning Guides',
        detail: 'Placeholder — Replace with verified publication milestone.',
      },
    ],
  },

  about: {
    story:
      'REBEL Spoken English is an educational initiative led by Kanhaiya Sir, created to help students, job seekers, and professionals communicate clearly and confidently in real-world situations.',
    mission:
      'Replace rote grammar memorisation with active speaking practice, pronunciation clarity, and everyday conversational confidence.',
    vision:
      'Build an accessible, modern English learning platform combining guided live mentorship, classroom immersion, and structured study resources.',
  },
} as const;

export const isWhatsAppConfigured = (): boolean => {
  const cleaned = siteConfig.whatsappNumber.replace(/\D/g, '');
  return cleaned.length >= 10;
};

export const isValidExternalUrl = (url: string | null | undefined): boolean => {
  if (!url) return false;
  const trimmed = url.trim();
  if (
    !trimmed ||
    trimmed.includes('https://amzn.in/d/05F8Exon') ||
    trimmed.includes('PLACEHOLDER')
  ) {
    return false;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
};
