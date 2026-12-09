import { booksData } from '../data/books';
import { Book } from '../types';

/**
 * Book Service — Version 1.0 (Local Data)
 * Future Version 2.0: Connect to `GET /api/books`.
 */
export const bookService = {
  async getAllBooks(): Promise<Book[]> {
    return Promise.resolve(booksData);
  },

  getCategories(): string[] {
    return ['All', ...Array.from(new Set(booksData.map((b) => b.category)))];
  },
};
