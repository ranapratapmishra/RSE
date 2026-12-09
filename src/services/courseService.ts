import { coursesData } from '../data/courses';
import { Course } from '../types';

/**
 * Course Service — Version 1.0 (Local Data)
 * Future Version 2.0: Replace implementation with `fetch('/api/courses')`
 * without modifying any UI component.
 */
export const courseService = {
  async getAllCourses(): Promise<Course[]> {
    return Promise.resolve(coursesData);
  },

  async getFeaturedCourses(): Promise<Course[]> {
    return Promise.resolve(coursesData.filter((course) => course.featured));
  },

  async getCourseBySlug(slug: string): Promise<Course | undefined> {
    return Promise.resolve(coursesData.find((course) => course.slug === slug || course.id === slug));
  },

  getCategories(): string[] {
    return ['All', ...Array.from(new Set(coursesData.map((c) => c.category)))];
  },
};
