import { ActivityItem, TestimonialItem } from '../types';

export const activitiesData: ActivityItem[] = [
  {
    id: 'act-01',
    title: 'Group Discussions',
    caption: 'Interactive peer circles building natural thinking and listening fluency.',
    category: 'Classroom',
    imageKey: 'groupDiscussion',
  },
  {
    id: 'act-02',
    title: 'Public Speaking',
    caption: 'Guided stage speaking rounds to build poise and vocal clarity.',
    category: 'Stage Practice',
    imageKey: 'publicSpeaking',
  },
  {
    id: 'act-03',
    title: 'Live Online Workshops',
    caption: 'Real-time speaking drills and mentor feedback from anywhere.',
    category: 'Live Online',
    imageKey: 'liveOnlineClass',
  },
  {
    id: 'act-04',
    title: 'Structured Debates',
    caption: 'Expressing clear viewpoints with persuasion and calm composure.',
    category: 'Communication',
    imageKey: 'groupDiscussion',
  },
  {
    id: 'act-05',
    title: 'Student Interactions',
    caption: 'Collaborative speaking activities that turn practice into daily habit.',
    category: 'Community',
    imageKey: 'publicSpeaking',
  },
];

/**
 * Editable Testimonial Placeholders
 *
 * IMPORTANT: Do not publish fabricated student names or reviews.
 * Replace these editable slots with approved learner testimonials
 * once written permission is obtained.
 */
export const testimonialsData: TestimonialItem[] = [
  {
    id: 'test-slot-01',
    isPlaceholder: true,
    learnerLabel: 'Verified Student Slot 01 — Editable Placeholder',
    programLabel: 'Spoken English Foundation',
    quote:
      'Approved learner testimonial will appear here once submitted and verified by REBEL Spoken English.',
  },
  {
    id: 'test-slot-02',
    isPlaceholder: true,
    learnerLabel: 'Verified Student Slot 02 — Editable Placeholder',
    programLabel: 'Fluent Communication & Confidence',
    quote:
      'Approved learner feedback on group discussions, fluency habits, and mentorship will be published here.',
  },
  {
    id: 'test-slot-03',
    isPlaceholder: true,
    learnerLabel: 'Verified Student Slot 03 — Editable Placeholder',
    programLabel: 'Interview & Career Communication',
    quote:
      'Approved career and interview preparation story will be added here after student consent.',
  },
];
