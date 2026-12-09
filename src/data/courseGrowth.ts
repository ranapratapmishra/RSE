import { CourseGrowthDataset } from '../types';

/**
 * Institute-Level Course Progress & Growth Dataset
 *
 * IMPORTANT:
 * - This tracks institute-level course offerings and completed course batches
 *   over time — NOT an individual student's personal learning progress.
 * - While `isSampleData: true`, the UI clearly labels all metrics and charts
 *   as Sample Data. Replace with verified institute records or a backend API
 *   response from `/api/analytics/course-growth` in Version 2.0.
 */
export const courseGrowthData: CourseGrowthDataset = {
  isSampleData: true,
  disclaimer:
    'Demonstration figures shown as Sample Data until verified institute-level records are connected.',
  unitLabel: 'Institute Courses',
  summary: {
    totalCourses: 48,
    completedCourses: 39,
    ongoingCourses: 9,
    completionRate: 81,
  },
  monthly: [
    { period: 'Jan', completedCourses: 2, cumulativeCourses: 2 },
    { period: 'Feb', completedCourses: 3, cumulativeCourses: 5 },
    { period: 'Mar', completedCourses: 3, cumulativeCourses: 8 },
    { period: 'Apr', completedCourses: 4, cumulativeCourses: 12 },
    { period: 'May', completedCourses: 3, cumulativeCourses: 15 },
    { period: 'Jun', completedCourses: 5, cumulativeCourses: 20 },
    { period: 'Jul', completedCourses: 4, cumulativeCourses: 24 },
    { period: 'Aug', completedCourses: 5, cumulativeCourses: 29 },
    { period: 'Sep', completedCourses: 4, cumulativeCourses: 33 },
    { period: 'Oct', completedCourses: 6, cumulativeCourses: 39 },
  ],
  yearly: [
    { period: '2022', completedCourses: 6, cumulativeCourses: 6 },
    { period: '2023', completedCourses: 9, cumulativeCourses: 15 },
    { period: '2024', completedCourses: 11, cumulativeCourses: 26 },
    { period: '2025', completedCourses: 13, cumulativeCourses: 39 },
  ],
  allTime: [
    { period: 'Y1 Q1', completedCourses: 2, cumulativeCourses: 2 },
    { period: 'Y1 Q3', completedCourses: 4, cumulativeCourses: 6 },
    { period: 'Y2 Q1', completedCourses: 4, cumulativeCourses: 10 },
    { period: 'Y2 Q3', completedCourses: 5, cumulativeCourses: 15 },
    { period: 'Y3 Q1', completedCourses: 5, cumulativeCourses: 20 },
    { period: 'Y3 Q3', completedCourses: 6, cumulativeCourses: 26 },
    { period: 'Y4 Q1', completedCourses: 6, cumulativeCourses: 32 },
    { period: 'Y4 Q3', completedCourses: 7, cumulativeCourses: 39 },
  ],
};
