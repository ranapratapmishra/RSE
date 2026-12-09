/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { WhatsAppProvider } from './context/WhatsAppContext';
import { MainLayout } from './components/layout/MainLayout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { CoursesPage } from './pages/CoursesPage';
import { CourseDetailsPage } from './pages/CourseDetailsPage';
import { LiveClassesPage } from './pages/LiveClassesPage';
import { CourseGrowthPage } from './pages/CourseGrowthPage';
import { BooksPage } from './pages/BooksPage';
import { StudyMaterialsPage } from './pages/StudyMaterialsPage';
import { ContactPage } from './pages/ContactPage';
import { FAQPage } from './pages/FAQPage';

export default function App() {
  return (
    <BrowserRouter>
      <WhatsAppProvider>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/courses" element={<CoursesPage />} />
            <Route path="/courses/:slug" element={<CourseDetailsPage />} />
            <Route path="/live-classes" element={<LiveClassesPage />} />
            <Route path="/course-growth" element={<CourseGrowthPage />} />
            <Route path="/books" element={<BooksPage />} />
            <Route path="/study-materials" element={<StudyMaterialsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </WhatsAppProvider>
    </BrowserRouter>
  );
}
