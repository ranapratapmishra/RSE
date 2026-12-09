import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Eye, HeartHandshake, MessageCircle, Target } from 'lucide-react';
import { usePageTitle } from '../hooks/usePageTitle';
import { siteConfig } from '../config/siteConfig';
import { useWhatsApp } from '../context/WhatsAppContext';
import { SmartImage } from '../components/common/SmartImage';
import { SectionHeader } from '../components/common/SectionHeader';

const philosophyPillars = [
  {
    step: '01',
    title: 'Speaking First',
    text: 'Fluency develops by speaking aloud daily, not by memorising isolated rules.',
  },
  {
    step: '02',
    title: 'Supportive Feedback',
    text: 'Constructive correction builds clarity without creating fear of mistakes.',
  },
  {
    step: '03',
    title: 'Real-World Context',
    text: 'Every lesson connects directly to interviews, discussions, and daily conversations.',
  },
];

export const AboutPage: React.FC = () => {
  usePageTitle('About');
  const { openCourseEnquiry } = useWhatsApp();

  return (
    <div>
      {/* About Hero */}
      <section className="py-16 sm:py-24 border-b border-white/8 relative overflow-hidden">
        <div
          className="pointer-events-none absolute -top-28 right-0 w-[420px] h-[420px] rounded-full blur-[130px] opacity-25"
          style={{ background: 'var(--hero-gradient)' }}
          aria-hidden="true"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-sm font-semibold text-[#FFD900]">
                About {siteConfig.brandName}
              </p>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.1]">
                Practical Spoken English Built Around Confidence
              </h1>
              <p className="text-base sm:text-lg text-[#A6ACBC] leading-relaxed max-w-2xl">
                {siteConfig.about.story}
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  to="/courses"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#102D91] hover:bg-[#183DB8] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <span>Explore Courses</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => openCourseEnquiry()}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/6 hover:bg-white/12 border border-white/10 text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Contact via WhatsApp</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden border border-white/12">
                <SmartImage
                  assetKey="groupDiscussion"
                  altOverride="REBEL Spoken English interactive classroom discussion"
                  aspectClass="aspect-[4/3]"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-3xl surface-card p-8 sm:p-10 space-y-4">
              <div className="w-11 h-11 rounded-2xl bg-[#102D91]/25 border border-[#102D91]/40 flex items-center justify-center">
                <Target className="w-5 h-5 text-[#FFD900]" aria-hidden="true" />
              </div>
              <h2 className="text-2xl font-bold text-white">Institute Mission</h2>
              <p className="text-base text-[#A6ACBC] leading-relaxed">
                {siteConfig.about.mission}
              </p>
            </div>

            <div className="rounded-3xl surface-card p-8 sm:p-10 space-y-4">
              <div className="w-11 h-11 rounded-2xl bg-[#650080]/30 border border-[#C00072]/40 flex items-center justify-center">
                <Eye className="w-5 h-5 text-[#FFD900]" aria-hidden="true" />
              </div>
              <h2 className="text-2xl font-bold text-white">Institute Vision</h2>
              <p className="text-base text-[#A6ACBC] leading-relaxed">
                {siteConfig.about.vision}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Teaching Philosophy */}
      <section className="py-16 sm:py-24 border-t border-white/8 bg-[#121218]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            kicker="How We Teach"
            title="Teaching Philosophy"
            subtitle={siteConfig.mentor.philosophy}
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {philosophyPillars.map((pillar) => (
              <div key={pillar.step} className="rounded-3xl surface-card p-7 space-y-3">
                <span className="font-mono-num text-sm font-bold text-[#FFD900]">
                  {pillar.step}.
                </span>
                <h3 className="text-xl font-bold text-white">{pillar.title}</h3>
                <p className="text-sm text-[#A6ACBC] leading-relaxed">{pillar.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Kanhaiya Sir Profile & Achievements */}
      <section className="py-16 sm:py-24 border-t border-white/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden border border-white/12 bg-[#17171E]">
                <SmartImage
                  assetKey="instructorProfile"
                  aspectClass="aspect-[3/4]"
                  className="object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-sm font-semibold text-[#FFD900] mb-2">
                  Director Profile
                </p>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                  {siteConfig.mentor.name}
                </h2>
                <p className="text-sm text-[#A6ACBC] mt-1">
                  {siteConfig.mentor.designation} · {siteConfig.brandName}
                </p>
              </div>

              <p className="text-base text-white/90 leading-relaxed">
                {siteConfig.mentor.intro}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {siteConfig.mentor.highlights.map((hl) => (
                  <div
                    key={hl.label}
                    className="rounded-2xl bg-[#17171E] border border-white/8 p-4"
                  >
                    <p className="text-xs font-medium text-[#FFD900] mb-1">{hl.label}</p>
                    <p className="text-sm font-semibold text-white">{hl.value}</p>
                  </div>
                ))}
              </div>

              <div className="pt-4 space-y-4">
                <div className="flex items-center gap-2 text-white font-bold text-lg">
                  <Compass className="w-5 h-5 text-[#FFD900]" />
                  <h3>Milestones &amp; Achievements (Editable)</h3>
                </div>
                <div className="space-y-3">
                  {siteConfig.mentor.achievements.map((item, idx) => (
                    <div
                      key={item.title}
                      className="rounded-2xl bg-[#17171E] border border-white/8 p-5 flex items-start gap-4"
                    >
                      <span className="font-mono-num text-sm font-bold text-[#FFD900] pt-0.5">
                        0{idx + 1}
                      </span>
                      <div>
                        <h4 className="text-base font-bold text-white">{item.title}</h4>
                        <p className="text-sm text-[#A6ACBC] mt-1">{item.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 border-t border-white/8 bg-[#121218]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl p-8 sm:p-12 border border-white/12 flex flex-col lg:flex-row lg:items-center justify-between gap-6" style={{ background: 'var(--hero-gradient)' }}>
            <div className="space-y-2 max-w-xl">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#FFD900]">
                <HeartHandshake className="w-4 h-4" />
                <span>Ready to Begin?</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Explore Programmes or Message Us Directly
              </h2>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/courses"
                className="px-6 py-3.5 rounded-xl bg-white text-[#101014] hover:bg-white/90 text-sm font-bold transition-colors whitespace-nowrap"
              >
                Browse Courses
              </Link>
              <button
                type="button"
                onClick={() => openCourseEnquiry()}
                className="px-6 py-3.5 rounded-xl bg-[#101014] hover:bg-[#191922] text-white text-sm font-bold transition-colors whitespace-nowrap cursor-pointer"
              >
                WhatsApp Enquiry
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
