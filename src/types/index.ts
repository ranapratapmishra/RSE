export interface CourseModule {
  step: string;
  title: string;
  topics: string[];
}

export interface CourseFAQ {
  question: string;
  answer: string;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  category: 'Spoken English' | 'Career & Interviews' | 'Communication' | 'Public Speaking';
  shortBenefit: string;
  overview: string;
  level: string | null;
  duration: string | null;
  schedule: string | null;
  feeNote: string | null;
  imageKey: string;
  featured: boolean;
  outcomes: string[];
  curriculum: CourseModule[];
  methodology: string[];
  timeline: { phase: string; focus: string }[];
  faqs: CourseFAQ[];
  enquiryEnabled: boolean;
}

export interface Book {
  id: string;
  title: string;
  author: string | null;
  category: string;
  description: string;
  price: string | null;
  coverKey: string;
  amazonUrl: string | null;
  editionNote?: string;
}

export interface GrowthDataPoint {
  period: string;
  completedCourses: number;
  cumulativeCourses: number;
}

export interface CourseGrowthSummary {
  totalCourses: number;
  completedCourses: number;
  ongoingCourses: number;
  completionRate: number;
}

export interface CourseGrowthDataset {
  isSampleData: boolean;
  disclaimer: string;
  unitLabel: string;
  summary: CourseGrowthSummary;
  monthly: GrowthDataPoint[];
  yearly: GrowthDataPoint[];
  allTime: GrowthDataPoint[];
}

export interface StudyMaterial {
  id: string;
  title: string;
  category: 'Grammar Notes' | 'Vocabulary' | 'Practice Sheets' | 'Interview Guides' | 'Pronunciation';
  format: 'PDF' | 'Workbook' | 'Checklist' | 'Audio Guide';
  description: string;
  fileUrl: string | null;
}

export interface DemoVideo {
  id: string;
  title: string;
  category: string;
  duration: string | null;
  thumbnailKey: string;
  videoUrl: string | null;
}

export interface ActivityItem {
  id: string;
  title: string;
  caption: string;
  category: string;
  imageKey: string;
}

export interface TestimonialItem {
  id: string;
  isPlaceholder: boolean;
  learnerLabel: string;
  programLabel: string;
  quote: string;
}

export interface FAQItem {
  id: string;
  category: 'Courses' | 'Fees' | 'Live Classes' | 'Books' | 'Admission' | 'General Questions';
  question: string;
  answer: string;
}

export interface EnquiryPayload {
  name: string;
  phone: string;
  email: string;
  interestedCourse: string;
  message: string;
}

export interface EnquiryResult {
  status: 'ready_for_whatsapp' | 'validated_local';
  message: string;
  whatsappUrl: string | null;
  formattedMessage: string;
}
