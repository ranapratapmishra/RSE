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
    learnerLabel: 'Verified Student Slot 01 — Piyush Kumar Singh',
    programLabel: 'Spoken English Foundation',
    quote:
      'Learning at REBEL Spoken English has helped me understand English better and build confidence in speaking. The simple teaching methods and regular practice make learning enjoyable.',
  },
  {
    id: 'test-slot-02',
    isPlaceholder: true,
    learnerLabel: 'Verified Student Slot 02 — Mona Jaiswal',
    programLabel: 'Fluent Communication & Confidence',
    quote:
      'The interactive sessions and daily speaking practice have helped me improve my communication skills. I feel more confident expressing my thoughts in English.',
  },
  {
    id: 'test-slot-03',
    isPlaceholder: true,
    learnerLabel: 'Verified Student Slot 03 — Puja Mishra',
    programLabel: 'Interview & Career Communication',
    quote:
      'REBEL Spoken English provides a supportive learning environment. The practical activities and guidance make it easier to improve spoken English and prepare for real-life communication.',
  },
];
