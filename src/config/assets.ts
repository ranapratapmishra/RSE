/**
 * Centralized Asset Management for REBEL Spoken English
 *
 * All imagery across the website resolves through this single registry.
 * When real institute photographs, instructor portraits, student activities,
 * or book covers are supplied, replace the paths here to update the entire site.
 *
 * Recommended future public folder structure:
 *   /images/brand/logo.webp
 *   /images/instructor/kanhaiya-sir.webp
 *   /images/courses/...
 *   /images/activities/...
 *   /images/books/...
 */

export interface AssetEntry {
  src: string;
  alt: string;
  isTemporaryPlaceholder: boolean;
}

export const assets: Record<string, AssetEntry> = {
  instructorHero: {
    src: '/src/assets/images/hero_mentor_studio_1796836285296.jpg',
    alt: 'Kanhaiya Sir — Director and Lead Mentor at REBEL Spoken English (replaceable portrait)',
    isTemporaryPlaceholder: true,
  },
  instructorProfile: {
    src: '/src/assets/images/hero_mentor_studio_1796836285296.jpg',
    alt: 'Mentor portrait placeholder for Kanhaiya Sir',
    isTemporaryPlaceholder: true,
  },
  groupDiscussion: {
    src: '/src/assets/images/activity_group_discussion_1796836285726.jpg',
    alt: 'Learners participating in a spoken English group discussion workshop',
    isTemporaryPlaceholder: true,
  },
  publicSpeaking: {
    src: '/src/assets/images/activity_public_speaking_1796836286786.jpg',
    alt: 'Learner practising public speaking and presentation delivery on stage',
    isTemporaryPlaceholder: true,
  },
  liveOnlineClass: {
    src: '/src/assets/images/live_online_class_1796836287610.jpg',
    alt: 'Interactive online live English class studio setup',
    isTemporaryPlaceholder: true,
  },
  bookCoverDefault: {
    src: '/src/assets/images/book_cover_english_1796836286363.jpg',
    alt: 'REBEL Spoken English hardcover book cover design (replaceable)',
    isTemporaryPlaceholder: true,
  },
};

export function getAsset(key: string): AssetEntry {
  return (
    assets[key] ?? {
      src: '/src/assets/images/activity_group_discussion_1796836285726.jpg',
      alt: 'REBEL Spoken English visual',
      isTemporaryPlaceholder: true,
    }
  );
}
