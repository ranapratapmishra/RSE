import { Course } from '../types';

/**
 * Configurable Course Catalogue — Version 1.0
 * Replace placeholder titles, levels, durations, and topics once confirmed.
 * Unknown fee/schedule values remain null so no unverified promises are shown.
 */
export const coursesData: Course[] = [
  {
    id: 'course-spoken-foundation',
    slug: 'spoken-english-foundation',
    title: 'Spoken English Foundation',
    category: 'Spoken English',
    shortBenefit: 'Build daily speaking fluency, clear sentence framing, and everyday confidence.',
    overview:
      'Designed for learners starting their spoken English journey. Focuses on practical sentence building, everyday vocabulary, and overcoming speaking hesitation.',
    level: 'Beginner (Configurable)',
    duration: null,
    schedule: null,
    feeNote: null,
    imageKey: 'spokenEnglishFoundation',
    featured: true,
    outcomes: [
      'Form clear, natural sentences in daily conversations',
      'Use functional grammar without translating word-by-word',
      'Speak aloud with guided mentor feedback',
      'Build a reliable everyday vocabulary bank',
    ],
    curriculum: [
      {
        step: '01',
        title: 'Sentence Structure & Core Grammar',
        topics: ['Everyday tenses in spoken form', 'Question framing', 'Common error correction'],
      },
      {
        step: '02',
        title: 'Everyday Conversation Practice',
        topics: ['Introductions & small talk', 'Real-life situational dialogues', 'Listening comprehension'],
      },
      {
        step: '03',
        title: 'Pronunciation & Speaking Flow',
        topics: ['Sound clarity drills', 'Pacing & natural pauses', 'Voice projection basics'],
      },
    ],
    methodology: [
      'Guided speaking drills in every session',
      'Direct mentor correction and clarity notes',
      'Structured group dialogues and role-play',
    ],
    timeline: [
      { phase: 'Phase 1', focus: 'Foundation & Hesitation Removal' },
      { phase: 'Phase 2', focus: 'Structured Daily Conversations' },
      { phase: 'Phase 3', focus: 'Independent Fluent Expression' },
    ],
    faqs: [
      {
        question: 'Who is this programme suitable for?',
        answer: 'School students, college learners, and beginners wanting structured spoken English practice.',
      },
      {
        question: 'How do I confirm batch duration and fees?',
        answer: 'Click Enroll Now to message REBEL Spoken English on WhatsApp for current batch details.',
      },
    ],
    enquiryEnabled: true,
  },
  {
    id: 'course-fluent-communication',
    slug: 'fluent-communication-confidence',
    title: 'Fluent Communication & Confidence',
    category: 'Communication',
    shortBenefit: 'Transition from hesitant speaking to structured, confident conversations.',
    overview:
      'Ideal for learners who understand English but hesitate while speaking. Combines group discussions, structured debates, and pronunciation refinement.',
    level: 'Intermediate (Configurable)',
    duration: null,
    schedule: null,
    feeNote: null,
    imageKey: 'fluentCommunication',
    featured: true,
    outcomes: [
      'Think directly in English during fast conversations',
      'Participate actively in group discussions and debates',
      'Improve tone, clarity, and expressive vocabulary',
      'Present ideas concisely without losing composure',
    ],
    curriculum: [
      {
        step: '01',
        title: 'Fluency & Spontaneous Thinking',
        topics: ['Extempore speaking drills', 'Connecting ideas smoothly', 'Active listening responses'],
      },
      {
        step: '02',
        title: 'Group Discussions & Debates',
        topics: ['Presenting balanced viewpoints', 'Polite disagreement & persuasion', 'Topic structuring'],
      },
      {
        step: '03',
        title: 'Voice Modulation & Presence',
        topics: ['Word stress & intonation', 'Body language alignment', 'Audience engagement'],
      },
    ],
    methodology: [
      'Interactive live group discussions',
      'Timed extempore speaking rounds',
      'Individual mentor review after presentations',
    ],
    timeline: [
      { phase: 'Phase 1', focus: 'Spontaneous Response Practice' },
      { phase: 'Phase 2', focus: 'Group Discussions & Debates' },
      { phase: 'Phase 3', focus: 'Confident Independent Delivery' },
    ],
    faqs: [
      {
        question: 'Is prior spoken English experience required?',
        answer: 'Basic understanding of English reading and writing helps learners get the most from this module.',
      },
      {
        question: 'Are online and offline modes available?',
        answer: 'Enquire via WhatsApp to confirm the currently open online and classroom batches.',
      },
    ],
    enquiryEnabled: true,
  },
  {
    id: 'course-interview-career',
    slug: 'interview-career-communication',
    title: 'Interview & Career Communication',
    category: 'Career & Interviews',
    shortBenefit: 'Prepare for job interviews, workplace meetings, and professional introductions.',
    overview:
      'Focused training for job seekers, final-year students, and working professionals aiming to communicate clearly in interviews and workplace settings.',
    level: 'Career-Focused (Configurable)',
    duration: null,
    schedule: null,
    feeNote: null,
    imageKey: 'interviewCareer',
    featured: true,
    outcomes: [
      'Deliver structured self-introductions and career stories',
      'Answer behavioural and situational interview questions clearly',
      'Communicate professionally in team meetings and emails',
      'Project calm confidence under interview pressure',
    ],
    curriculum: [
      {
        step: '01',
        title: 'Professional Introductions & Framing',
        topics: ['Structuring your background', 'Highlighting strengths naturally', 'Clear articulation'],
      },
      {
        step: '02',
        title: 'Mock Interview Simulations',
        topics: ['Common HR & panel questions', 'Handling tricky follow-ups', 'Concise storytelling'],
      },
      {
        step: '03',
        title: 'Workplace Communication Essentials',
        topics: ['Meeting participation', 'Presentation clarity', 'Professional etiquette'],
      },
    ],
    methodology: [
      'Realistic mock interview practice',
      'Constructive feedback on answers and delivery',
      'Workplace communication scenarios',
    ],
    timeline: [
      { phase: 'Phase 1', focus: 'Profile & Answer Structuring' },
      { phase: 'Phase 2', focus: 'Guided Mock Interviews' },
      { phase: 'Phase 3', focus: 'Final Readiness Polish' },
    ],
    faqs: [
      {
        question: 'Can working professionals join this programme?',
        answer: 'Yes. Enquire via WhatsApp to confirm evening or weekend batch availability.',
      },
      {
        question: 'Does it include mock speaking sessions?',
        answer: 'Yes, practical speaking and simulated Q&A practice are central to the training.',
      },
    ],
    enquiryEnabled: true,
  },
  {
    id: 'course-public-speaking',
    slug: 'public-speaking-personality',
    title: 'Public Speaking & Stage Confidence',
    category: 'Public Speaking',
    shortBenefit: 'Overcome stage fear and deliver memorable speeches with clarity and poise.',
    overview:
      'Built for learners who want to command a room, lead presentations, and develop an authentic, confident speaking presence.',
    level: 'All Levels (Configurable)',
    duration: null,
    schedule: null,
    feeNote: null,
    imageKey: 'publicSpeaking',
    featured: false,
    outcomes: [
      'Structure engaging speeches with strong openings and closings',
      'Manage stage nervousness through practical techniques',
      'Use eye contact, posture, and vocal variety effectively',
      'Handle live audience questions calmly',
    ],
    curriculum: [
      {
        step: '01',
        title: 'Overcoming Stage Hesitation',
        topics: ['Breathing & composure', 'First-minute confidence', 'Microphone comfort'],
      },
      {
        step: '02',
        title: 'Speech Structuring & Delivery',
        topics: ['Clear narrative flow', 'Emphasis and pacing', 'Audience connection'],
      },
      {
        step: '03',
        title: 'Live Stage Practice',
        topics: ['Short speeches & pitches', 'Peer and mentor feedback', 'Q&A handling'],
      },
    ],
    methodology: [
      'Progressive stage speaking exercises',
      'Voice and body language coaching',
      'Supportive group presentation rounds',
    ],
    timeline: [
      { phase: 'Phase 1', focus: 'Stage Comfort & Clarity' },
      { phase: 'Phase 2', focus: 'Structured Presentation Skills' },
      { phase: 'Phase 3', focus: 'Live Keynote Practice' },
    ],
    faqs: [
      {
        question: 'What if I have never spoken on a stage before?',
        answer: 'The training starts with small supportive speaking rounds and builds step by step.',
      },
    ],
    enquiryEnabled: true,
  },
];
