import React from 'react';
import { CheckCircle2, ExternalLink, MessageCircle, Play, Radio, Users } from 'lucide-react';
import { usePageTitle } from '../hooks/usePageTitle';
import { demoVideosData, liveClassFormats } from '../data/liveClasses';
import { isValidExternalUrl } from '../config/siteConfig';
import { useWhatsApp } from '../context/WhatsAppContext';
import { SmartImage } from '../components/common/SmartImage';
import { SectionHeader } from '../components/common/SectionHeader';

export const LiveClassesPage: React.FC = () => {
  usePageTitle('Live Classes');
  const { openLiveClassEnquiry } = useWhatsApp();

  return (
    <div>
      {/* Header Banner */}
      <section className="py-14 sm:py-20 border-b border-white/8 relative overflow-hidden">
        <div
          className="pointer-events-none absolute -top-24 right-0 w-[480px] h-[300px] rounded-full blur-[120px] opacity-25"
          style={{ background: 'var(--hero-gradient)' }}
          aria-hidden="true"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <p className="text-sm font-semibold text-[#FFD900] mb-2.5">
            Interactive Learning Formats
          </p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight max-w-2xl">
            Online &amp; Offline Live Classes
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#A6ACBC] max-w-2xl leading-relaxed">
            Practise speaking directly with mentor feedback — join interactive online live
            cohorts or immerse yourself in classroom speaking sessions.
          </p>
          <div className="mt-8">
            <button
              type="button"
              onClick={() => openLiveClassEnquiry()}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#102D91] hover:bg-[#183DB8] text-white text-sm sm:text-base font-semibold transition-colors whitespace-nowrap cursor-pointer"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Join Live Classes</span>
            </button>
          </div>
        </div>
      </section>

      {/* Online Classes Section */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden border border-white/12">
                <SmartImage
                  assetKey={liveClassFormats.online.imageKey}
                  altOverride={liveClassFormats.online.title}
                  aspectClass="aspect-[16/10]"
                  priority
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#FFD900]">
                <Radio className="w-4 h-4" />
                <span>Online Format</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                {liveClassFormats.online.title}
              </h2>
              <p className="text-base text-[#A6ACBC] leading-relaxed">
                {liveClassFormats.online.subtitle}
              </p>

              <ul className="space-y-3 pt-2">
                {liveClassFormats.online.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-white/90">
                    <CheckCircle2 className="w-4 h-4 text-[#FFD900] mt-0.5 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => openLiveClassEnquiry('Online')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#102D91] hover:bg-[#183DB8] text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Online Class Enquiry</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Offline Classroom Section */}
      <section className="py-16 sm:py-24 border-t border-white/8 bg-[#121218]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5 order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#FFD900]">
                <Users className="w-4 h-4" />
                <span>Classroom Format</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                {liveClassFormats.offline.title}
              </h2>
              <p className="text-base text-[#A6ACBC] leading-relaxed">
                {liveClassFormats.offline.subtitle}
              </p>

              <ul className="space-y-3 pt-2">
                {liveClassFormats.offline.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-white/90">
                    <CheckCircle2 className="w-4 h-4 text-[#FFD900] mt-0.5 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => openLiveClassEnquiry('Offline')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#102D91] hover:bg-[#183DB8] text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Offline Class Enquiry</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2">
              <div className="rounded-3xl overflow-hidden border border-white/12">
                <SmartImage
                  assetKey={liveClassFormats.offline.imageKey}
                  altOverride={liveClassFormats.offline.title}
                  aspectClass="aspect-[16/10]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Demo Classes Section */}
      <section className="py-16 sm:py-24 border-t border-white/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            kicker="Demo Previews"
            title="Demo Class Videos"
            subtitle="Preview REBEL teaching style. Video links activate automatically once official recordings are published."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {demoVideosData.map((video) => {
              const hasVideo = isValidExternalUrl(video.videoUrl);
              return (
                <article
                  key={video.id}
                  className="rounded-3xl surface-card overflow-hidden flex flex-col"
                >
                  <div className="relative">
                    <SmartImage
                      assetKey={video.thumbnailKey}
                      altOverride={video.title}
                      aspectClass="aspect-[16/10]"
                    />
                    <div className="absolute inset-0 bg-[#101014]/50 flex items-center justify-center">
                      {hasVideo && video.videoUrl ? (
                        <a
                          href={video.videoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Watch ${video.title}`}
                          className="w-14 h-14 rounded-full bg-[#102D91] hover:bg-[#183DB8] text-white flex items-center justify-center shadow-xl transition-transform hover:scale-105"
                        >
                          <Play className="w-6 h-6 ml-0.5" />
                        </a>
                      ) : (
                        <div className="w-14 h-14 rounded-full bg-[#101014]/80 border border-white/20 text-white/75 flex items-center justify-center">
                          <Play className="w-5 h-5 ml-0.5" />
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-2 text-xs text-[#A6ACBC] mb-2">
                      <span className="text-[#FFD900] font-medium">{video.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{video.duration ?? 'Duration TBA'}</span>
                    </div>
                    <h3 className="text-lg font-bold text-white leading-snug mb-5 flex-1">
                      {video.title}
                    </h3>

                    {hasVideo && video.videoUrl ? (
                      <a
                        href={video.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#102D91] hover:bg-[#183DB8] text-white text-sm font-semibold transition-colors"
                      >
                        <span>Watch Demo</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled
                        aria-disabled="true"
                        className="w-full px-4 py-2.5 rounded-xl bg-white/6 text-[#A6ACBC] text-sm font-semibold cursor-not-allowed"
                      >
                        Coming Soon
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Prominent Join Live Classes CTA */}
      <section className="py-16 border-t border-white/8 bg-[#121218]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="rounded-3xl p-8 sm:p-12 border border-white/15 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
            style={{ background: 'var(--hero-gradient)' }}
          >
            <div className="space-y-2 max-w-xl">
              <p className="text-sm font-semibold text-[#FFD900]">Live Guided Practice</p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Reserve Your Live Class Slot on WhatsApp
              </h2>
              <p className="text-sm sm:text-base text-white/90">
                Get current online and offline timings plus demo class availability.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openLiveClassEnquiry()}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#101014] hover:bg-[#191922] text-white text-sm sm:text-base font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <MessageCircle className="w-5 h-5 text-[#FFD900]" />
              <span>Join Live Classes</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
