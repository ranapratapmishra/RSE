import { StudyMaterial } from '../types';

/**
 * Study Materials Library — Version 1.0
 * Prepared for future PDF/document URLs or backend storage integration.
 * Items with `fileUrl: null` safely display "Coming Soon".
 */
export const studyMaterialsData: StudyMaterial[] = [
  {
    id: 'mat-01',
    title: 'Daily Conversation Sentence Starters',
    category: 'Practice Sheets',
    format: 'PDF',
    description: 'Essential spoken structures for greetings, opinions, and everyday discussions.',
    fileUrl: null,
  },
  {
    id: 'mat-02',
    title: 'Spoken Tense Quick Reference Guide',
    category: 'Grammar Notes',
    format: 'PDF',
    description: 'Visual summary of high-frequency tenses used in natural spoken English.',
    fileUrl: null,
  },
  {
    id: 'mat-03',
    title: 'Active Vocabulary Builder — Set 1',
    category: 'Vocabulary',
    format: 'Workbook',
    description: 'Practical word clusters with spoken usage prompts and mini speaking tasks.',
    fileUrl: null,
  },
  {
    id: 'mat-04',
    title: 'Self-Introduction & HR Interview Checklist',
    category: 'Interview Guides',
    format: 'Checklist',
    description: 'Step-by-step speaking framework for confident interview openings.',
    fileUrl: null,
  },
  {
    id: 'mat-05',
    title: 'Pronunciation & Word Stress Practice Sheet',
    category: 'Pronunciation',
    format: 'Audio Guide',
    description: 'Commonly mispronounced everyday words and clear rhythm exercises.',
    fileUrl: null,
  },
  {
    id: 'mat-06',
    title: 'Group Discussion Topic Starters',
    category: 'Practice Sheets',
    format: 'Workbook',
    description: 'Structured opening, transition, and summary phrases for group debates.',
    fileUrl: null,
  },
];
