import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Award,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Compass,
  Flame,
  MessageCircle,
  MessageSquare,
  Mic,
  Sparkles,
  Users,
  Volume2,
  MonitorPlay,
  MapPin,
} from 'lucide-react';
import { usePageTitle } from '../hooks/usePageTitle';
import { useWhatsApp } from '../context/WhatsAppContext';
import { siteConfig } from '../config/siteConfig';
import { courseService } from '../services/courseService';
import { statsService } from '../services/statsService';
import { activitiesData, testimonialsData } from '../data/activities';
import { faqsData } from '../data/faqs';
import { Course, CourseGrowthDataset } from '../types';
import { SmartImage } from '../components/common/SmartImage';
import { SectionHeader } from '../components/common/SectionHeader';
import { CourseCard } from '../components/courses/CourseCard';
import { CourseGrowthChart } from '../components/charts/CourseGrowthChart';
import { FAQAccordion } from '../components/common/FAQAccordion';

const learningBenefits = [
  {
    icon: Mic,
    title: 'Spoken English',
    text: 'Daily speaking drills that turn silent knowledge into natural fluency.',
  },
  {
    icon: BookOpen,
    title: 'Grammar',
    text: 'Practical sentence framing without heavy textbook memorisation.',
  },
  {
    icon: Sparkles,
    title: 'Vocabulary',
    text: 'Everyday words and expressions you actually recall in conversation.',
  },
  {
    icon: MessageSquare,
    title: 'Conversation',
    text: 'Guided dialogues and group talks built around real-world situations.',
  },
  {
    icon: Volume2,
    title: 'Pronunciation',
    text: 'Clear articulation, natural pacing, and confident voice modulation.',
  },
  {
    icon: Flame,
    title: 'Confidence Building',
    text: 'Overcome hesitation through supportive speaking rounds and feedback.',
  },
];

const whyChooseSteps = [
  {
    step: '01',
    icon: Compass,
    title: 'Expert Guidance',
    text: 'Direct mentorship under Kanhaiya Sir with clear, structured direction.',
  },
  {
    step: '02',
    icon: Mic,
    title: 'Practical Learning',
    text: 'Every class prioritizes active speaking over passive listening.',
  },
  {
    step: '03',
    icon: Users,
    title: 'Communication Practice',
    text: 'Group discussions, debates, and interactive conversation circles.',
  },
  {
    step: '04',
    icon: Award,
    title: 'Personality Development',
    text: 'Build stage composure, body language, and interview readiness.',
  },
];

export const HomePage: React.FC = () => {
  usePageTitle();
  const { openCourseEnquiry } = useWhatsApp();
  const [featuredCourses, setFeaturedCourses] = useState<Course[]>([]);
  const [growthDataset, setGrowthDataset] = useState<CourseGrowthDataset | null>(null);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    courseService.getFeaturedCourses().then(setFeaturedCourses);
    statsService.getCourseGrowth().then(setGrowthDataset);
  }, []);

  const handlePrevTestimonial = () => {
    setActiveTestimonial((prev) =>
      prev === 0 ? testimonialsData.length - 1 : prev - 1
    );
  };

  const handleNextTestimonial = () => {
    setActiveTestimonial((prev) =>
      prev === testimonialsData.length - 1 ? 0 : prev + 1
    );
  };

  const currentTestimonial = testimonialsData[activeTestimonial];

  return (
    <div>
      {/* A. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-white/8">
        {/* Controlled Brand Gradient Atmosphere */}
        <div
          className="pointer-events-none absolute -top-32 right-[-10%] w-[560px] h-[560px] rounded-full blur-[120px] opacity-35 animate-ambient-glow"
          style={{ background: 'var(--hero-gradient)' }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-[-160px] left-[-120px] w-[420px] h-[420px] rounded-full blur-[130px] opacity-20"
          style={{ background: 'linear-gradient(135deg, #650080, #102D91)' }}
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Copy Column */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#FFD900]">
                <span
                  className="w-8 h-0.5 rounded-full"
                  style={{ background: 'var(--hero-gradient)' }}
                  aria-hidden="true"
                />
                <span>Premium English Learning · Directed by {siteConfig.directorName}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.65rem] font-extrabold text-white tracking-tight leading-[1.08] max-w-2xl">
                Speak English With{' '}
                <span className="hero-gradient-text">Confidence</span>
              </h1>

              <p className="text-base sm:text-lg text-[#A6ACBC] leading-relaxed max-w-xl">
                Master practical spoken English, natural conversation, and stage presence
                through interactive online and classroom mentorship at REBEL Spoken English.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => openCourseEnquiry()}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#102D91] hover:bg-[#183DB8] text-white text-sm sm:text-base font-semibold transition-colors whitespace-nowrap cursor-pointer shadow-lg shadow-[#102D91]/25"
                >
                  <span>Start Learning</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <Link
                  to="/courses"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white/6 hover:bg-white/12 border border-white/12 text-white text-sm sm:text-base font-semibold transition-colors whitespace-nowrap"
                >
                  <span>Explore Courses</span>
                </Link>
              </div>

              {/* Clean unboxed proof strip */}
              <div className="pt-6 border-t border-white/8 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs sm:text-sm text-[#A6ACBC]">
                <div>
                  <span className="text-white font-semibold">Live &amp; Classroom</span>{' '}
                  Interactive Practice
                </div>
                <div>
                  <span className="text-white font-semibold">Direct Mentorship</span>{' '}
                  by {siteConfig.directorName}
                </div>
                <div>
                  <span className="text-white font-semibold">WhatsApp</span>{' '}
                  Instant Course Guidance
                </div>
              </div>
            </motion.div>

            {/* Right Mentor Portrait Column */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-5 relative flex justify-center lg:justify-end"
            >
              <div className="relative w-full max-w-[440px]">
                {/* Brand gradient rim frame */}
                <div
                  className="absolute -inset-1 rounded-[28px] opacity-70 blur-sm pointer-events-none"
                  style={{ background: 'var(--hero-gradient)' }}
                  aria-hidden="true"
                />
                <div className="relative rounded-3xl overflow-hidden bg-[#17171E] border border-white/15 shadow-2xl">
                  <SmartImage
                    assetKey="instructorHero"
                    priority
                    aspectClass="aspect-[3/4]"
                    className="object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#101014] via-[#101014]/75 to-transparent p-6 pt-16">
                    <p className="text-xs font-semibold text-[#FFD900] mb-0.5">
                      {siteConfig.directorRole}
                    </p>
                    <p className="font-display text-xl font-bold text-white">
                      {siteConfig.directorName}
                    </p>
                    <p className="text-xs text-[#A6ACBC] mt-1">
                      {siteConfig.brandName} · Replaceable Studio Portrait
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>



      {/* B. ONLINE & OFFLINE LIVE CLASSES */}
      <section
        className="relative overflow-hidden py-16 sm:py-20 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=2000&q=85')",
        }}
      >
        {/* Dark Background Overlay */}
        <div className="absolute inset-0 bg-[#080D20]/85" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Heading */}
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-xs font-bold tracking-[0.2em] text-[#FFD900]">
              LEARN YOUR WAY
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">
              Learn Online. Learn Offline.
            </h2>

            <p className="text-sm text-white/75 mt-3">
              One goal. Two ways to become confident in English.
            </p>
          </div>

          {/* Class Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-4xl mx-auto">

            {/* Online Card */}
            <div className="rounded-2xl border border-white/20
        bg-white/10 backdrop-blur-md p-6 sm:p-8
        hover:bg-white/15 transition-all duration-300">

              <MonitorPlay className="w-9 h-9 text-[#FFD900] mb-5" />

              <h3 className="text-xl font-bold text-white mb-2">
                Online Live Classes
              </h3>

              <p className="text-sm text-white/70 mb-6">
                Live sessions from the comfort of your home.
              </p>

              <Link
                to="/live-classes"
                className="inline-flex items-center gap-2 text-sm
            font-semibold text-[#FFD900] hover:text-white">
                Explore Classes <ArrowRight size={17} />
              </Link>
            </div>

            {/* Offline Card */}
            <div className="rounded-2xl border border-white/20
        bg-white/10 backdrop-blur-md p-6 sm:p-8
        hover:bg-white/15 transition-all duration-300">

              <MapPin className="w-9 h-9 text-[#FFD900] mb-5" />

              <h3 className="text-xl font-bold text-white mb-2">
                Offline Classroom
              </h3>

              <p className="text-sm text-white/70 mb-6">
                Face-to-face learning with practical speaking activities.
              </p>

              <Link
                to="/live-classes"
                className="inline-flex items-center gap-2 text-sm
            font-semibold text-[#FFD900] hover:text-white">
                Explore Classes <ArrowRight size={17} />
              </Link>
            </div>

          </div>

        </div>
      </section>


      {/* B. LEARNING BENEFITS */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            kicker="Core Skills"
            title="Six Pillars of Fluent English"
            subtitle="Focused, practical skill-building designed for everyday speaking and career readiness."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {learningBenefits.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-3xl surface-card p-6 sm:p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/20"
                >
                  <div className="w-11 h-11 rounded-2xl bg-[#102D91]/25 border border-[#102D91]/40 flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5 text-[#FFD900]" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-[#A6ACBC] leading-relaxed">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* C. POPULAR COURSES */}
      <section className="py-16 sm:py-24 border-t border-white/8 bg-[#121218]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            kicker="Learning Programmes"
            title="Popular Courses at REBEL"
            subtitle="Structured tracks for students, job seekers, and working professionals."
            action={
              <Link
                to="/courses"
                className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#FFD900] transition-colors whitespace-nowrap"
              >
                <span>View All Courses</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* D. WHY CHOOSE REBEL — HORIZONTAL TIMELINE */}
      <section className="py-16 sm:py-24 border-t border-white/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            kicker="The REBEL Method"
            title="Why Learners Choose REBEL"
            subtitle="A practical, step-by-step path from hesitation to clear expression."
          />

          <div className="relative">
            {/* Horizontal connecting gradient line on desktop */}
            <div
              className="hidden lg:block absolute top-8 left-0 right-0 h-0.5 opacity-45"
              style={{ background: 'var(--hero-gradient)' }}
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
              {whyChooseSteps.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="rounded-3xl surface-card p-6 sm:p-7 flex flex-col"
                  >
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-mono-num text-sm font-bold text-[#FFD900]">
                        {item.step}.
                      </span>
                      <div className="w-10 h-10 rounded-xl bg-white/6 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-white" aria-hidden="true" />
                      </div>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-sm text-[#A6ACBC] leading-relaxed">{item.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* E. MEET YOUR MENTOR */}
      <section className="py-16 sm:py-24 border-t border-white/8 bg-[#121218]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden border border-white/12 bg-[#17171E]">
                <SmartImage
                  assetKey="instructorProfile"
                  aspectClass="aspect-[4/5]"
                  className="object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-sm font-semibold text-[#FFD900] mb-2">
                  Meet Your Mentor
                </p>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  {siteConfig.mentor.name}
                </h2>
                <p className="text-sm font-medium text-[#A6ACBC] mt-1">
                  {siteConfig.mentor.designation} · {siteConfig.brandName}
                </p>
              </div>

              <p className="text-base text-white/90 leading-relaxed">
                {siteConfig.mentor.intro}
              </p>

              <div className="rounded-2xl bg-[#17171E] border border-white/8 p-5">
                <p className="text-xs font-semibold text-[#FFD900] mb-1.5">
                  Teaching Philosophy
                </p>
                <p className="text-sm text-[#A6ACBC] leading-relaxed">
                  {siteConfig.mentor.philosophy}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {siteConfig.mentor.achievements.map((ach) => (
                  <div
                    key={ach.title}
                    className="rounded-2xl bg-[#101014] border border-white/8 p-4"
                  >
                    <p className="text-sm font-semibold text-white mb-1">{ach.title}</p>
                    <p className="text-xs text-[#A6ACBC] leading-relaxed">{ach.detail}</p>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/8 hover:bg-white/14 text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <span>Full Mentor Profile</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => openCourseEnquiry()}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#102D91] hover:bg-[#183DB8] text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Connect on WhatsApp</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* F. LEARNING ACTIVITIES GALLERY */}
      <section className="py-16 sm:py-24 border-t border-white/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            kicker="Active Learning"
            title="Inside REBEL Learning Sessions"
            subtitle="Group discussions, debates, and public speaking rounds that build lasting confidence."
            action={
              <Link
                to="/live-classes"
                className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#FFD900] transition-colors whitespace-nowrap"
              >
                <span>Explore Live Classes</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {activitiesData.map((activity, index) => {
              const spanClass =
                index === 0
                  ? 'md:col-span-7'
                  : index === 1
                    ? 'md:col-span-5'
                    : 'md:col-span-4';

              return (
                <div
                  key={activity.id}
                  className={`${spanClass} group relative rounded-3xl overflow-hidden border border-white/10 min-h-[250px] sm:min-h-[280px]`}
                >
                  <SmartImage
                    assetKey={activity.imageKey}
                    altOverride={activity.title}
                    containerClassName="w-full h-full"
                    className="transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101014]/92 via-[#101014]/35 to-transparent p-6 flex flex-col justify-end">
                    <p className="text-xs font-semibold text-[#FFD900] mb-1">
                      {activity.category}
                    </p>
                    <h3 className="text-xl font-bold text-white mb-1">{activity.title}</h3>
                    <p className="text-xs sm:text-sm text-white/80 max-w-md">
                      {activity.caption}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* G. COURSE GROWTH HIGHLIGHT */}
      {growthDataset && (
        <section className="py-16 sm:py-24 border-t border-white/8 bg-[#121218]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader
              kicker="Institute Trajectory"
              title="Course Completion & Growth"
              subtitle="Visual overview of REBEL's institute-level course completions across time."
              action={
                <Link
                  to="/course-growth"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#FFD900] transition-colors whitespace-nowrap"
                >
                  <span>Open Full Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              }
            />
            <CourseGrowthChart dataset={growthDataset} compact />
          </div>
        </section>
      )}

      {/* H. TESTIMONIALS CAROUSEL (Editable Non-Fabricated Placeholders) */}
      <section className="py-16 sm:py-24 border-t border-white/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            kicker="Learner Voices"
            title="Student Stories"
            subtitle="Editable showcase reserved exclusively for verified, approved learner testimonials."
          />

          <div className="rounded-3xl surface-card p-7 sm:p-10 max-w-4xl">
            <div className="flex items-center justify-between gap-4 mb-6">
              <p className="text-xs font-semibold text-[#FFD900]">
                {currentTestimonial.programLabel}
                {currentTestimonial.isPlaceholder ? ' · Placeholder Slot' : ''}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrevTestimonial}
                  aria-label="Previous testimonial"
                  className="w-10 h-10 rounded-xl bg-white/6 hover:bg-white/14 flex items-center justify-center text-white transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNextTestimonial}
                  aria-label="Next testimonial"
                  className="w-10 h-10 rounded-xl bg-white/6 hover:bg-white/14 flex items-center justify-center text-white transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            <blockquote className="text-lg sm:text-2xl font-display font-semibold text-white leading-snug mb-6">
              “{currentTestimonial.quote}”
            </blockquote>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 border-t border-white/8">
              <p className="text-sm font-medium text-[#A6ACBC]">
                {currentTestimonial.learnerLabel}
              </p>
              <div className="flex items-center gap-2" role="tablist" aria-label="Testimonial slides">
                {testimonialsData.map((t, idx) => (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeTestimonial}
                    aria-label={`View slide ${idx + 1}`}
                    onClick={() => setActiveTestimonial(idx)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${idx === activeTestimonial
                      ? 'w-7 bg-[#FFD900]'
                      : 'w-2 bg-white/25 hover:bg-white/45'
                      }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* I. FAQ PREVIEW */}
      <section className="py-16 sm:py-24 border-t border-white/8 bg-[#121218]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            kicker="Quick Answers"
            title="Frequently Asked Questions"
            action={
              <Link
                to="/faq"
                className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#FFD900] transition-colors whitespace-nowrap"
              >
                <span>View All FAQs</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            }
          />
          <div className="max-w-4xl">
            <FAQAccordion items={faqsData.slice(0, 4)} />
          </div>
        </div>
      </section>

      {/* J. FINAL GRADIENT CTA */}
      <section className="py-16 sm:py-24 border-t border-white/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="rounded-[32px] p-8 sm:p-14 lg:p-16 relative overflow-hidden border border-white/15"
            style={{ background: 'var(--hero-gradient)' }}
          >
            <div className="relative z-10 max-w-2xl space-y-5">
              <p className="text-sm font-semibold text-[#FFD900]">
                Begin With Guided Practice
              </p>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.1]">
                Start Your English Journey
              </h2>
              <p className="text-base sm:text-lg text-white/90 leading-relaxed">
                Message REBEL Spoken English on WhatsApp to confirm upcoming batches,
                timings, and the right programme for your goals.
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => openCourseEnquiry()}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#101014] hover:bg-[#191922] text-white text-sm sm:text-base font-bold transition-colors whitespace-nowrap cursor-pointer shadow-xl"
                >
                  <MessageCircle className="w-5 h-5 text-[#FFD900]" />
                  <span>Join REBEL Today</span>
                </button>
                <Link
                  to="/books"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-white/15 hover:bg-white/25 text-white text-sm sm:text-base font-semibold transition-colors whitespace-nowrap backdrop-blur-sm"
                >
                  <span>Explore Books</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
