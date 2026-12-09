import React, { useState } from 'react';
import { HelpCircle, MessageCircle, Search } from 'lucide-react';
import { usePageTitle } from '../hooks/usePageTitle';
import { faqsData } from '../data/faqs';
import { FAQAccordion } from '../components/common/FAQAccordion';
import { useWhatsApp } from '../context/WhatsAppContext';

const categories = [
  'All',
  'Courses',
  'Fees',
  'Live Classes',
  'Books',
  'Admission',
  'General Questions',
] as const;

export const FAQPage: React.FC = () => {
  usePageTitle('Help & FAQ');
  const { openCourseEnquiry } = useWhatsApp();
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [query, setQuery] = useState('');

  const filteredFaqs = faqsData.filter((item) => {
    const matchesCat = activeCategory === 'All' || item.category === activeCategory;
    const norm = query.trim().toLowerCase();
    const matchesQuery =
      !norm ||
      item.question.toLowerCase().includes(norm) ||
      item.answer.toLowerCase().includes(norm);
    return matchesCat && matchesQuery;
  });

  return (
    <div>
      {/* Header Banner */}
      <section className="py-14 sm:py-20 border-b border-white/8 relative overflow-hidden">
        <div
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[480px] h-[240px] rounded-full blur-[120px] opacity-25"
          style={{ background: 'var(--hero-gradient)' }}
          aria-hidden="true"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#FFD900] mb-2.5">
            <HelpCircle className="w-4 h-4" />
            <span>Help Centre</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight max-w-2xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#A6ACBC] max-w-2xl leading-relaxed">
            Clear answers about REBEL Spoken English courses, live classes, books, and
            admission.
          </p>

          <div className="mt-8 space-y-4">
            <div className="relative max-w-md">
              <Search
                className="w-4 h-4 text-[#A6ACBC] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search a question..."
                aria-label="Search frequently asked questions"
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-[#17171E] border border-white/12 text-sm text-white placeholder:text-[#A6ACBC] focus:border-[#FFD900] focus:outline-none"
              />
            </div>

            <div
              role="tablist"
              aria-label="Filter FAQs by category"
              className="flex flex-wrap gap-2"
            >
              {categories.map((category) => {
                const selected = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveCategory(category)}
                    className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      selected
                        ? 'bg-[#102D91] text-white'
                        : 'bg-[#17171E] border border-white/10 text-[#A6ACBC] hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Accordion Section */}
      <section className="py-14 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {filteredFaqs.length > 0 ? (
            <FAQAccordion items={filteredFaqs} />
          ) : (
            <div className="rounded-3xl surface-card p-10 text-center space-y-3">
              <h2 className="text-lg font-bold text-white">No matching questions</h2>
              <p className="text-sm text-[#A6ACBC]">
                Clear your search or ask our team directly via WhatsApp.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setActiveCategory('All');
                }}
                className="px-5 py-2.5 rounded-xl bg-[#102D91] text-white text-sm font-semibold cursor-pointer"
              >
                Show All FAQs
              </button>
            </div>
          )}

          {/* Still Have Questions CTA */}
          <div className="rounded-3xl surface-card p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h2 className="text-xl font-bold text-white">Still have a question?</h2>
              <p className="text-sm text-[#A6ACBC]">
                Message REBEL Spoken English directly on WhatsApp for quick personal help.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openCourseEnquiry()}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#102D91] hover:bg-[#183DB8] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Ask on WhatsApp</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
