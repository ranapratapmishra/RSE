import { Book } from '../types';

/**
 * Books Showcase Configuration — Version 1.0
 *
 * IMPORTANT: Never use fabricated Amazon links.
 * Replace `amazonUrl: "ADD_AMAZON_PRODUCT_URL_HERE"` with the verified
 * Amazon product URL when ready. Missing or placeholder URLs automatically
 * display a safe disabled "Coming Soon" button.
 */
export const booksData: Book[] = [
  {
    id: 'book-spoken-blueprint',
    title: 'Everyday Spoken English Practice Guide',
    author: 'Kanhaiya Sir (Editable Placeholder)',
    category: 'Spoken English',
    description:
      'Structured daily speaking patterns, practical sentence drills, and conversation builders for confident everyday English.',
    price: null,
    coverKey: 'bookCoverDefault',
    amazonUrl: 'ADD_AMAZON_PRODUCT_URL_HERE',
    editionNote: 'Configurable Book Slot 01',
  },
  {
    id: 'book-vocabulary-fluency',
    title: 'Active Vocabulary & Expression Handbook',
    author: 'REBEL Spoken English (Editable Placeholder)',
    category: 'Vocabulary',
    description:
      'High-utility phrases, idiomatic expressions, and context-based exercises designed for natural speaking recall.',
    price: null,
    coverKey: 'bookCoverDefault',
    amazonUrl: 'ADD_AMAZON_PRODUCT_URL_HERE',
    editionNote: 'Configurable Book Slot 02',
  },
  {
    id: 'book-grammar-speakers',
    title: 'Functional Grammar for Confident Speakers',
    author: 'REBEL Spoken English (Editable Placeholder)',
    category: 'Grammar',
    description:
      'Clear, practical grammar essentials focused on spoken accuracy rather than rote textbook rules.',
    price: null,
    coverKey: 'bookCoverDefault',
    amazonUrl: 'ADD_AMAZON_PRODUCT_URL_HERE',
    editionNote: 'Configurable Book Slot 03',
  },
  {
    id: 'book-interview-readiness',
    title: 'Interview & Workplace Communication Companion',
    author: 'REBEL Spoken English (Editable Placeholder)',
    category: 'Career & Interviews',
    description:
      'Frameworks for clear self-introductions, structured interview answers, and professional communication habits.',
    price: null,
    coverKey: 'bookCoverDefault',
    amazonUrl: 'ADD_AMAZON_PRODUCT_URL_HERE',
    editionNote: 'Configurable Book Slot 04',
  },
];
