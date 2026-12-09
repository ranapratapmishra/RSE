import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, MessageCircle } from 'lucide-react';
import { usePageTitle } from '../hooks/usePageTitle';
import { courseService } from '../services/courseService';
import { Course } from '../types';
import { CourseCard } from '../components/courses/CourseCard';
import { useWhatsApp } from '../context/WhatsAppContext';

export const CoursesPage: React.FC = () => {
  usePageTitle('Courses');
  const { openCourseEnquiry } = useWhatsApp();
  const [courses, setCourses] = useState<Course[]>([]);
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = courseService.getCategories();

  useEffect(() => {
    courseService.getAllCourses().then(setCourses);
  }, []);

  const filteredCourses =
    activeCategory === 'All'
      ? courses
      : courses.filter((course) => course.category === activeCategory);

  return (
    <div>
      {/* Header Banner */}
      <section className="py-14 sm:py-20 border-b border-white/8 relative overflow-hidden">
        <div
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[560px] h-[260px] rounded-full blur-[120px] opacity-25"
          style={{ background: 'var(--hero-gradient)' }}
          aria-hidden="true"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <p className="text-sm font-semibold text-[#FFD900] mb-2.5">
            REBEL Course Marketplace
          </p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight max-w-2xl">
            Courses Built for Real-World Fluency
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#A6ACBC] max-w-2xl leading-relaxed">
            Explore structured spoken English and communication tracks. Confirm batch
            durations, schedules, and fees directly via WhatsApp.
          </p>

          {/* Interactive Category Filters */}
          <div
            role="tablist"
            aria-label="Filter courses by category"
            className="mt-8 flex flex-wrap items-center gap-2"
          >
            {categories.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? 'bg-[#102D91] text-white'
                      : 'bg-[#17171E] border border-white/10 text-[#A6ACBC] hover:text-white hover:border-white/20'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredCourses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCourses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl surface-card p-12 text-center space-y-4">
              <BookOpen className="w-8 h-8 text-[#FFD900] mx-auto" />
              <h2 className="text-xl font-bold text-white">No courses in this filter</h2>
              <p className="text-sm text-[#A6ACBC]">
                Switch back to all categories to view available REBEL programmes.
              </p>
              <button
                type="button"
                onClick={() => setActiveCategory('All')}
                className="px-5 py-2.5 rounded-xl bg-[#102D91] text-white text-sm font-semibold cursor-pointer"
              >
                Show All Courses
              </button>
            </div>
          )}

          {/* Guidance Strip */}
          <div className="mt-14 rounded-3xl surface-card p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-xl">
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Unsure which level fits you best?
              </h2>
              <p className="text-sm text-[#A6ACBC]">
                Message REBEL Spoken English on WhatsApp or browse free practice guides in
                our Study Materials library.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/study-materials"
                className="px-5 py-3 rounded-xl bg-white/8 hover:bg-white/14 text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                Study Materials
              </Link>
              <button
                type="button"
                onClick={() => openCourseEnquiry()}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#102D91] hover:bg-[#183DB8] text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Get Course Guidance</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
