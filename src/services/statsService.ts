import { courseGrowthData } from '../data/courseGrowth';
import { CourseGrowthDataset } from '../types';

/**
 * Institute Course Growth & Analytics Service — Version 1.0
 * Future Version 2.0: Connect to `GET /api/analytics/course-growth`.
 */
export const statsService = {
  async getCourseGrowth(): Promise<CourseGrowthDataset> {
    return Promise.resolve(courseGrowthData);
  },
};
