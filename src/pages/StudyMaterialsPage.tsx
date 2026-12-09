import React, { useEffect, useState } from 'react';
import {
  BookText,
  ExternalLink,
  FileCheck2,
  FileText,
  Headphones,
  Search,
} from 'lucide-react';
import { usePageTitle } from '../hooks/usePageTitle';
import { materialService } from '../services/materialService';
import { StudyMaterial } from '../types';
import { isValidExternalUrl } from '../config/siteConfig';

function getFormatIcon(format: StudyMaterial['format']) {
  switch (format) {
    case 'Audio Guide':
      return Headphones;
    case 'Checklist':
      return FileCheck2;
    case 'Workbook':
      return BookText;
    default:
      return FileText;
  }
}

export const StudyMaterialsPage: React.FC = () => {
  usePageTitle('Study Materials');
  const [materials, setMaterials] = useState<StudyMaterial[]>([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [query, setQuery] = useState('');

  const categories = materialService.getCategories();

  useEffect(() => {
    materialService.getAllMaterials().then(setMaterials);
  }, []);

  const filteredMaterials = materials.filter((item) => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const normalized = query.trim().toLowerCase();
    const matchesQuery =
      !normalized ||
      item.title.toLowerCase().includes(normalized) ||
      item.description.toLowerCase().includes(normalized) ||
      item.category.toLowerCase().includes(normalized);
    return matchesCategory && matchesQuery;
  });

  return (
    <div>
      {/* Header Banner */}
      <section className="py-14 sm:py-20 border-b border-white/8 relative overflow-hidden">
        <div
          className="pointer-events-none absolute -top-24 left-0 w-[440px] h-[260px] rounded-full blur-[120px] opacity-25"
          style={{ background: 'var(--hero-gradient)' }}
          aria-hidden="true"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <p className="text-sm font-semibold text-[#FFD900] mb-2.5">
            Learning Resource Library
          </p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight max-w-2xl">
            Study Materials &amp; Practice Sheets
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#A6ACBC] max-w-2xl leading-relaxed">
            Curated notes, speaking prompts, and reference sheets structured for
            self-practice alongside live classes.
          </p>

          {/* Search & Category Controls */}
          <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="relative w-full lg:max-w-md">
              <Search
                className="w-4 h-4 text-[#A6ACBC] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search notes, vocabulary, checklists..."
                aria-label="Search study materials"
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-[#17171E] border border-white/12 text-sm text-white placeholder:text-[#A6ACBC] focus:border-[#FFD900] focus:outline-none"
              />
            </div>

            <div
              role="tablist"
              aria-label="Filter materials by category"
              className="flex flex-wrap items-center gap-2"
            >
              {categories.map((cat) => {
                const selected = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      selected
                        ? 'bg-[#102D91] text-white'
                        : 'bg-[#17171E] border border-white/10 text-[#A6ACBC] hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Resources Grid */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredMaterials.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMaterials.map((item) => {
                const Icon = getFormatIcon(item.format);
                const available = isValidExternalUrl(item.fileUrl);

                return (
                  <article
                    key={item.id}
                    className="rounded-3xl surface-card p-6 sm:p-7 flex flex-col transition-colors duration-200 hover:border-white/20"
                  >
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="w-11 h-11 rounded-2xl bg-[#102D91]/25 border border-[#102D91]/40 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-[#FFD900]" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-medium text-[#A6ACBC]">
                        {item.category} · {item.format}
                      </span>
                    </div>

                    <h2 className="text-lg font-bold text-white leading-snug mb-2">
                      {item.title}
                    </h2>
                    <p className="text-sm text-[#A6ACBC] leading-relaxed mb-6 flex-1">
                      {item.description}
                    </p>

                    <div className="pt-4 border-t border-white/8">
                      {available && item.fileUrl ? (
                        <a
                          href={item.fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#102D91] hover:bg-[#183DB8] text-white text-sm font-semibold transition-colors"
                        >
                          <span>Access Resource</span>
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
          ) : (
            <div className="rounded-3xl surface-card p-12 text-center space-y-4">
              <h2 className="text-xl font-bold text-white">No matching resources found</h2>
              <p className="text-sm text-[#A6ACBC]">
                Try clearing your search query or selecting All categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setActiveCategory('All');
                }}
                className="px-5 py-2.5 rounded-xl bg-[#102D91] text-white text-sm font-semibold cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
