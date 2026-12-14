import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, MessageCircle } from 'lucide-react';
import { usePageTitle } from '../hooks/usePageTitle';
import { statsService } from '../services/statsService';
import { CourseGrowthDataset } from '../types';
import { CourseGrowthChart } from '../components/charts/CourseGrowthChart';
import { useWhatsApp } from '../context/WhatsAppContext';

export const CourseGrowthPage: React.FC = () => {
  usePageTitle('Course Progress & Growth');
  const { openCourseEnquiry } = useWhatsApp();
  const [dataset, setDataset] = useState<CourseGrowthDataset | null>(null);

  useEffect(() => {
    statsService.getCourseGrowth().then(setDataset);
  }, []);

  return (
    <div>
      {/* Header Banner */}
      <section className="py-14 sm:py-20 border-b border-white/8 relative overflow-hidden">
        <div
          className="pointer-events-none absolute -top-24 left-1/3 w-[520px] h-[260px] rounded-full blur-[120px] opacity-25"
          style={{ background: 'var(--hero-gradient)' }}
          aria-hidden="true"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#FFD900] mb-2.5">
            <BarChart3 className="w-4 h-4" />
            <span>Institute Course Analytics</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight max-w-2xl">
            Course Progress &amp; Growth
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#A6ACBC] max-w-2xl leading-relaxed">
            Visual tracking of REBEL Spoken English&apos;s institute-level course
            offerings and completed cohorts over time.
          </p>
        </div>
      </section>

      {/* Interactive Analytics Dashboard */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {dataset ? (
            <CourseGrowthChart dataset={dataset} hideSampleNotice />
          ) : (
            <div className="rounded-3xl surface-card p-12 text-center text-[#A6ACBC]">
              Loading course growth data...
            </div>
          )}

          {/* Context & Action Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-3xl surface-card p-7 space-y-2.5">
              <p className="text-xs font-semibold text-[#FFD900]">What This Measures</p>
              <h2 className="text-xl font-bold text-white">
                Institute-Level Offerings &amp; Completions
              </h2>
              <p className="text-sm text-[#A6ACBC] leading-relaxed">
                This dashboard communicates how REBEL&apos;s courses and completed
                cohorts grow over time across Monthly, Yearly, and All-Time windows. It
                does not represent individual student grades or personal account tracking.
              </p>
            </div>

            <div className="rounded-3xl surface-card p-7 flex flex-col justify-between gap-5">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#FFD900]">Ready to Join a Cohort?</p>
                <h2 className="text-xl font-bold text-white">
                  Explore Open Spoken English Courses
                </h2>
                <p className="text-sm text-[#A6ACBC] leading-relaxed">
                  Review our structured tracks or message REBEL directly on WhatsApp for
                  upcoming batch dates.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/courses"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/8 hover:bg-white/14 text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <span>Browse Courses</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => openCourseEnquiry()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#102D91] hover:bg-[#183DB8] text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Enquiry</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
