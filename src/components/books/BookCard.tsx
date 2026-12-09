import React from 'react';
import { ExternalLink, MessageCircle, ShoppingBag } from 'lucide-react';
import { Book } from '../../types';
import { SmartImage } from '../common/SmartImage';
import { isValidExternalUrl } from '../../config/siteConfig';
import { useWhatsApp } from '../../context/WhatsAppContext';

interface BookCardProps {
  book: Book;
}

export const BookCard: React.FC<BookCardProps> = ({ book }) => {
  const { openBookEnquiry } = useWhatsApp();
  const hasAmazonLink = isValidExternalUrl(book.amazonUrl);

  return (
    <article className="book-stage group rounded-3xl surface-card p-6 flex flex-col transition-colors duration-300 hover:border-white/20">
      {/* 3D Book Cover Showcase */}
      <div className="mb-6 flex justify-center">
        <div className="book-3d relative w-full max-w-[230px] aspect-[3/4] rounded-2xl overflow-hidden shadow-xl border border-white/12">
          <SmartImage
            assetKey={book.coverKey}
            altOverride={`${book.title} book cover`}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
          {/* Subtle scrim & clean cover title band so each placeholder cover is distinct */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#101014]/92 via-[#101014]/25 to-transparent flex flex-col justify-end p-4">
            <p className="text-[11px] font-semibold text-[#FFD900] mb-1">
              {book.category}
            </p>
            <p className="font-display font-bold text-sm text-white leading-snug">
              {book.title}
            </p>
          </div>
        </div>
      </div>

      {/* Book Metadata (clean unboxed text) */}
      <div className="flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 text-xs text-[#A6ACBC] mb-2">
          <span>{book.category}</span>
          {book.price && <span className="font-mono-num text-white font-semibold">{book.price}</span>}
        </div>

        <h3 className="text-lg font-bold text-white leading-snug mb-1.5">
          {book.title}
        </h3>

        {book.author && (
          <p className="text-xs text-[#A6ACBC] mb-3">By {book.author}</p>
        )}

        <p className="text-sm text-[#A6ACBC] leading-relaxed mb-6 flex-1">
          {book.description}
        </p>

        {/* Amazon Purchase CTA or Honest Coming Soon */}
        <div className="pt-4 border-t border-white/8 flex items-center gap-2.5">
          {hasAmazonLink && book.amazonUrl ? (
            <a
              href={book.amazonUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#102D91] hover:bg-[#183DB8] text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Buy on Amazon</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </a>
          ) : (
            <>
              <button
                type="button"
                disabled
                aria-disabled="true"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/6 text-[#A6ACBC] text-sm font-semibold cursor-not-allowed whitespace-nowrap"
                title="Amazon product URL will be linked once published"
              >
                <ShoppingBag className="w-4 h-4 opacity-60" />
                <span>Coming Soon</span>
              </button>
              <button
                type="button"
                onClick={() => openBookEnquiry(book.title)}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#102D91] hover:bg-[#183DB8] text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
                aria-label={`Enquire about ${book.title} on WhatsApp`}
              >
                <MessageCircle className="w-4 h-4" />
                <span>Enquire</span>
              </button>
            </>
          )}
        </div>
      </div>
    </article>
  );
};
