import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { Course } from '../../types';
import { SmartImage } from '../common/SmartImage';
import { useWhatsApp } from '../../context/WhatsAppContext';

interface CourseCardProps {
  course: Course;
  showEnrollButton?: boolean;
}

export const CourseCard: React.FC<CourseCardProps> = ({
  course,
  showEnrollButton = true,
}) => {
  const { openCourseEnquiry } = useWhatsApp();

  return (
    <article className="group rounded-3xl surface-card overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:border-white/20">
      <Link to={`/courses/${course.slug}`} className="block relative overflow-hidden">
        <SmartImage
          assetKey={course.imageKey}
          altOverride={course.title}
          aspectClass="aspect-[4/3]"
          className="transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#101014]/80 via-transparent to-transparent pointer-events-none"
          aria-hidden="true"
        />
      </Link>

      <div className="p-6 flex-1 flex flex-col">
        {/* Clean unboxed metadata with typographic separators */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#A6ACBC] mb-2.5">
          <span className="text-[#FFD900]">{course.category}</span>
          {course.level && (
            <>
              <span aria-hidden="true">·</span>
              <span>{course.level}</span>
            </>
          )}
          <span aria-hidden="true">·</span>
          <span>{course.duration ?? 'Duration on Enquiry'}</span>
        </div>

        <h3 className="text-xl font-bold text-white leading-snug mb-2 group-hover:text-white">
          <Link to={`/courses/${course.slug}`} className="hover:underline underline-offset-4">
            {course.title}
          </Link>
        </h3>

        <p className="text-sm text-[#A6ACBC] leading-relaxed mb-6 flex-1">
          {course.shortBenefit}
        </p>

        <div className="flex items-center gap-3 pt-4 border-t border-white/8">
          <Link
            to={`/courses/${course.slug}`}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/6 hover:bg-white/12 text-white text-sm font-semibold transition-colors whitespace-nowrap"
          >
            <span>View Course</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          {showEnrollButton && course.enquiryEnabled && (
            <button
              type="button"
              onClick={() => openCourseEnquiry(course.title)}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#102D91] hover:bg-[#183DB8] text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Enroll Now</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
};
