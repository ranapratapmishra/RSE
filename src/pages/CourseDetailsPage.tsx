import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  Clock,
  GraduationCap,
  Layers,
  MessageCircle,
} from 'lucide-react';
import { usePageTitle } from '../hooks/usePageTitle';
import { courseService } from '../services/courseService';
import { Course } from '../types';
import { SmartImage } from '../components/common/SmartImage';
import { useWhatsApp } from '../context/WhatsAppContext';

export const CourseDetailsPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { openCourseEnquiry } = useWhatsApp();
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);
  const [openModule, setOpenModule] = useState<string>('01');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  useEffect(() => {
    setLoading(true);
    if (!slug) {
      setCourse(null);
      setLoading(false);
      return;
    }
    courseService.getCourseBySlug(slug).then((found) => {
      setCourse(found ?? null);
      setOpenModule(found?.curriculum[0]?.step ?? '01');
      setLoading(false);
    });
  }, [slug]);

  usePageTitle(course ? course.title : 'Course Details');

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center text-[#A6ACBC]">
        Loading course details...
      </div>
    );
  }

  if (!course) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-24 text-center space-y-5">
        <h1 className="text-3xl font-extrabold text-white">Course Not Found</h1>
        <p className="text-[#A6ACBC]">
          The course you requested may have moved or is being updated.
        </p>
        <Link
          to="/courses"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#102D91] text-white text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Courses</span>
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* 1. Course Intro Hero */}
      <section className="py-12 sm:py-16 border-b border-white/8 relative overflow-hidden">
        <div
          className="pointer-events-none absolute -top-24 right-0 w-[440px] h-[440px] rounded-full blur-[130px] opacity-25"
          style={{ background: 'var(--hero-gradient)' }}
          aria-hidden="true"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <Link
            to="/courses"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#A6ACBC] hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Courses</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium text-[#A6ACBC]">
                <span className="text-[#FFD900] font-semibold">{course.category}</span>
                {course.level && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{course.level}</span>
                  </>
                )}
                <span aria-hidden="true">·</span>
                <span>{course.duration ?? 'Duration Configurable via Enquiry'}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.1]">
                {course.title}
              </h1>

              <p className="text-base sm:text-lg text-[#A6ACBC] leading-relaxed max-w-2xl">
                {course.overview}
              </p>

              <div className="pt-2 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => openCourseEnquiry(course.title)}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#102D91] hover:bg-[#183DB8] text-white text-sm sm:text-base font-semibold transition-colors whitespace-nowrap cursor-pointer"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Enroll Now on WhatsApp</span>
                </button>
                <Link
                  to="/live-classes"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/6 hover:bg-white/12 border border-white/10 text-white text-sm sm:text-base font-semibold transition-colors whitespace-nowrap"
                >
                  <span>Explore Live Classes</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden border border-white/12">
                <SmartImage
                  assetKey={course.imageKey}
                  altOverride={course.title}
                  aspectClass="aspect-[4/3]"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Summary Card */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Details Column */}
            <div className="lg:col-span-8 space-y-12">
              {/* 3. What You Will Learn */}
              <div>
                <h2 className="text-2xl font-bold text-white mb-5">What You Will Learn</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {course.outcomes.map((outcome) => (
                    <div
                      key={outcome}
                      className="rounded-2xl surface-card p-5 flex items-start gap-3"
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#FFD900] shrink-0 mt-0.5" />
                      <span className="text-sm text-white/90 leading-relaxed">{outcome}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 4. Expandable Course Curriculum */}
              <div>
                <h2 className="text-2xl font-bold text-white mb-5">Course Curriculum</h2>
                <div className="space-y-3">
                  {course.curriculum.map((mod) => {
                    const isOpen = openModule === mod.step;
                    return (
                      <div
                        key={mod.step}
                        className="rounded-2xl surface-card overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenModule(isOpen ? '' : mod.step)}
                          aria-expanded={isOpen}
                          className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-white/[0.02] transition-colors"
                        >
                          <div className="flex items-center gap-4">
                            <span className="font-mono-num text-sm font-bold text-[#FFD900]">
                              {mod.step}.
                            </span>
                            <span className="text-base sm:text-lg font-bold text-white">
                              {mod.title}
                            </span>
                          </div>
                          <ChevronDown
                            className={`w-5 h-5 text-[#A6ACBC] transition-transform duration-200 ${
                              isOpen ? 'rotate-180 text-white' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <ul className="px-6 pb-5 pt-1 space-y-2.5 border-t border-white/6">
                            {mod.topics.map((topic) => (
                              <li
                                key={topic}
                                className="flex items-center gap-2.5 text-sm text-[#A6ACBC]"
                              >
                                <span
                                  className="w-1.5 h-1.5 rounded-full bg-[#C00072] shrink-0"
                                  aria-hidden="true"
                                />
                                <span>{topic}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 5. Learning Methodology */}
              <div>
                <h2 className="text-2xl font-bold text-white mb-5">Learning Methodology</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {course.methodology.map((method, idx) => (
                    <div key={method} className="rounded-2xl surface-card p-5 space-y-2">
                      <span className="font-mono-num text-xs font-bold text-[#FFD900]">
                        0{idx + 1}
                      </span>
                      <p className="text-sm font-medium text-white/90 leading-relaxed">
                        {method}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 6. Visual Course Timeline */}
              <div>
                <h2 className="text-2xl font-bold text-white mb-5">Learning Timeline</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {course.timeline.map((step) => (
                    <div
                      key={step.phase}
                      className="rounded-2xl surface-card p-5 space-y-2"
                    >
                      <p className="text-xs font-semibold text-[#FFD900]">{step.phase}</p>
                      <p className="text-sm font-bold text-white">{step.focus}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 7. Course FAQs */}
              {course.faqs.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold text-white mb-5">
                    Course Questions
                  </h2>
                  <div className="divide-y divide-white/10 rounded-3xl surface-card px-6">
                    {course.faqs.map((item, idx) => {
                      const isOpen = openFaqIdx === idx;
                      return (
                        <div key={item.question} className="py-4">
                          <button
                            type="button"
                            onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                            aria-expanded={isOpen}
                            className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                          >
                            <span className="text-base font-semibold text-white">
                              {item.question}
                            </span>
                            <ChevronDown
                              className={`w-4 h-4 text-[#A6ACBC] shrink-0 transition-transform ${
                                isOpen ? 'rotate-180 text-white' : ''
                              }`}
                            />
                          </button>
                          {isOpen && (
                            <p className="pt-2.5 text-sm text-[#A6ACBC] leading-relaxed">
                              {item.answer}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Right Sticky Enrolment Panel */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24">
              <div className="rounded-3xl surface-card p-7 space-y-6">
                <div>
                  <p className="text-xs font-semibold text-[#FFD900] mb-1">
                    Programme Snapshot
                  </p>
                  <h3 className="text-xl font-bold text-white">{course.title}</h3>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <GraduationCap className="w-4 h-4 text-[#FFD900] mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs text-[#A6ACBC]">Level</p>
                      <p className="font-medium text-white">
                        {course.level ?? 'Confirmed on Enquiry'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#FFD900] mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs text-[#A6ACBC]">Duration &amp; Timings</p>
                      <p className="font-medium text-white">
                        {course.duration ?? 'Configurable — Enquire for Batches'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Layers className="w-4 h-4 text-[#FFD900] mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs text-[#A6ACBC]">Fees &amp; Admission</p>
                      <p className="font-medium text-white">
                        {course.feeNote ?? 'Shared directly via WhatsApp'}
                      </p>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => openCourseEnquiry(course.title)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#102D91] hover:bg-[#183DB8] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Enroll Now</span>
                </button>

                <p className="text-xs text-[#A6ACBC] leading-relaxed">
                  Tapping Enroll Now prepares a WhatsApp message with this course name
                  pre-filled so you can confirm fees and batch dates quickly.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
};
