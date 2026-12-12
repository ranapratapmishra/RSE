import React, { useEffect, useState } from 'react';
import { BookOpen, Info } from 'lucide-react';
import { usePageTitle } from '../hooks/usePageTitle';
import { bookService } from '../services/bookService';
import { Book } from '../types';
import { BookCard } from '../components/books/BookCard';

export const BooksPage: React.FC = () => {
  usePageTitle('Books');
  const [books, setBooks] = useState<Book[]>([]);
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = bookService.getCategories();

  useEffect(() => {
    bookService.getAllBooks().then(setBooks);
  }, []);

  const filteredBooks =
    activeCategory === 'All'
      ? books
      : books.filter((book) => book.category === activeCategory);

  return (
    <div>
      {/* Header Banner */}
      <section className="py-14 sm:py-20 border-b border-white/8 relative overflow-hidden">
        <div
          className="pointer-events-none absolute -top-24 right-0 w-[460px] h-[280px] rounded-full blur-[120px] opacity-25"
          style={{ background: 'var(--hero-gradient)' }}
          aria-hidden="true"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#FFD900] mb-2.5">
            <BookOpen className="w-4 h-4" />
            <span>REBEL Publications</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight max-w-2xl">
            Spoken English Books &amp; Practice Guides
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#A6ACBC] max-w-2xl leading-relaxed">
            Explore structured books designed to reinforce daily speaking, vocabulary
            recall, and confident communication.
          </p>

          {/* Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter books by category"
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
 
      {/* * Books Showcase Grid */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/*<div 
            role="note"
            className="rounded-2xl bg-[#17171E] border border-white/10 px-5 py-3.5 flex items-start sm:items-center gap-3 text-xs sm:text-sm text-[#A6ACBC]"
          >
            <Info className="w-4 h-4 text-[#FFD900] shrink-0 mt-0.5 sm:mt-0" />
            <span>
              Official Amazon purchase links open in a new tab once added. Titles awaiting
              verified Amazon URLs display 
             <a href="https://amzn.in/d/05F8Exon">Buy Now</a>

              {' '}
              and can be enquired directly via WhatsApp.
            </span>
          </div> */}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredBooks.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
