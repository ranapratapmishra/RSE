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
    src: 'https://res.cloudinary.com/iccjj1qt/image/upload/v1797078502/Cinematic_Studio_Portrait_with_Colored_Rim_Lighting.png',
    alt: 'Kanhaiya Sir — Director and Lead Mentor at REBEL Spoken English',
    isTemporaryPlaceholder: false,
  },

  instructorProfile: {
    src: 'https://res.cloudinary.com/iccjj1qt/image/upload/v1797078976/Dramatic_Dual-Tone_Studio_Portrait.png',
    alt: 'Kanhaiya Sir — Director and Lead Mentor at REBEL Spoken English',
    isTemporaryPlaceholder: false,
  },


  groupDiscussion: {
    src: 'https://res.cloudinary.com/iccjj1qt/image/upload/v1797057019/rebel_clean_08.jpg',
    alt: 'REBEL Spoken English students participating in group discussions',
    isTemporaryPlaceholder: false,
  },
  offlineClassroom: {
    src: 'https://res.cloudinary.com/iccjj1qt/image/upload/v1797057019/rebel_clean_03.jpg',
    alt: 'REBEL Spoken English offline classroom sessions',
    isTemporaryPlaceholder: false,
  },
  spokenEnglishFoundation: {
    src: 'https://res.cloudinary.com/iccjj1qt/image/upload/v1797057021/rebel_clean_05.jpg',
    alt: 'REBEL Spoken English Foundation Course',
    isTemporaryPlaceholder: false,
  },
  publicSpeaking: {
    src: 'https://res.cloudinary.com/iccjj1qt/image/upload/v1797057021/rebel_clean_09.jpg',
    alt: 'Public Speaking and Stage Confidence Course',
    isTemporaryPlaceholder: false,
  },
  interviewCareer: {
    src: 'https://res.cloudinary.com/iccjj1qt/image/upload/v1797056677/rebel_clean_01.jpg',
    alt: 'Interview and Career Communication Course',
    isTemporaryPlaceholder: false,
  },
  liveOnlineClass: {
    src: 'https://res.cloudinary.com/iccjj1qt/image/upload/v1797057021/rebel_clean_05.jpg',
    alt: 'REBEL Spoken English Live Online Workshops',
    isTemporaryPlaceholder: false,
  },
  fluentCommunication: {
    src: 'https://res.cloudinary.com/iccjj1qt/image/upload/v1797057020/rebel_clean_07.jpg',
    alt: 'Fluent Communication and Confidence Course',
    isTemporaryPlaceholder: false,
  },
  bookCoverDefault: {
    src: '/src/assets/images/book_cover_english_1796836286363.jpg',
    alt: 'REBEL Spoken English hardcover book cover design (replaceable)',
    isTemporaryPlaceholder: true,
  },

  rebelCommunicationCover: {
    src: 'https://res.cloudinary.com/iccjj1qt/image/upload/v1797308370/Rebel_Communication_Guide_Cover.png',
    alt: 'Rebel Communication Guide by Kumar Kanhaiya',
    isTemporaryPlaceholder: false,
  },

  speakEnglishHeroCover: {
    src: 'https://res.cloudinary.com/iccjj1qt/image/upload/v1797308371/Speak_English_Become_a_Hero.png',
    alt: 'Speak English – Become a Hero from Zero book cover',
    isTemporaryPlaceholder: false,
  },

  personalitySoftSkillsCover: {
    src: 'https://res.cloudinary.com/iccjj1qt/image/upload/v1797308371/Mastering_Personality_and_Soft_Skills.png',
    alt: 'Mastering Personality and Soft Skills by Kumar Kanhaiya',
    isTemporaryPlaceholder: false,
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
