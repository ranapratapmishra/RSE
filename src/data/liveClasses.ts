import { DemoVideo } from '../types';

export const liveClassFormats = {
  online: {
    title: 'Online Live Classes',
    subtitle: 'Interactive virtual cohorts with live speaking practice from anywhere.',
    imageKey: 'liveOnlineClass',
    highlights: [
      'Live mentor-led interactive sessions (not passive recordings)',
      'Real-time pronunciation & fluency feedback',
      'Small-group breakout conversation rounds',
      'Batch timings configurable — enquire via WhatsApp',
    ],
  },
  offline: {
    title: 'Offline Classroom Sessions',
    subtitle: 'Immersive in-person speaking studio with stage and group activities.',
    imageKey: 'offlineClassroom',
    highlights: [
      'Face-to-face group discussions and debate circles',
      'Dedicated podium and public speaking sessions',
      'Direct personal mentorship and body-language coaching',
      'Classroom location & schedule confirmed on enquiry',
    ],
  },
};

/**
 * Demo Video Slots
 * Add verified YouTube/Vimeo/video URLs to `videoUrl` when ready.
 * Null values render an intentional "Coming Soon" state with zero broken links.
 */
export const demoVideosData: DemoVideo[] = [
  {
    id: 'demo-01',
    title: 'Breaking Speaking Hesitation — Demo Session',
    category: 'Spoken English',
    duration: null,
    thumbnailKey: 'liveOnlineClass',
    videoUrl: 'https://youtu.be/ggTPapQ4V8U?si=aeWWh8d_ZH5Lsn1q',
  },
  {
    id: 'demo-02',
    title: 'Group Discussion & Debate Walkthrough',
    category: 'Communication',
    duration: null,
    thumbnailKey: 'groupDiscussion',
    videoUrl: 'https://youtu.be/bgebnHwUXLs?si=5t0lHimZPFwLXjfi',
  },
  {
    id: 'demo-03',
    title: 'Stage Presence & Public Speaking Demo',
    category: 'Public Speaking',
    duration: null,
    thumbnailKey: 'publicSpeaking',
    videoUrl: 'https://youtu.be/a5kRgOfT3NM',
  },
];
