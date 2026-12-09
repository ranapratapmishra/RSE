import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, MessageCircle } from 'lucide-react';
import { isValidExternalUrl, siteConfig } from '../../config/siteConfig';
import { useWhatsApp } from '../../context/WhatsAppContext';

export const Footer: React.FC = () => {
  const { openCourseEnquiry } = useWhatsApp();

  const socialItems = [
    { label: 'YouTube', url: siteConfig.socialLinks.youtube },
    { label: 'Instagram', url: siteConfig.socialLinks.instagram },
    { label: 'Facebook', url: siteConfig.socialLinks.facebook },
    { label: 'LinkedIn', url: siteConfig.socialLinks.linkedin },
  ];

  const activeSocials = socialItems.filter((item) => isValidExternalUrl(item.url));

  return (
    <footer className="border-t border-white/8 bg-[#0D0D11]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span
                className="w-9 h-9 rounded-xl flex items-center justify-center font-display font-extrabold text-white text-lg"
                style={{ background: 'var(--hero-gradient)' }}
                aria-hidden="true"
              >
                R
              </span>
              <span className="font-display font-extrabold text-lg text-white">
                {siteConfig.brandName}
              </span>
            </Link>
            <p className="text-sm text-[#A6ACBC] leading-relaxed max-w-sm">
              Directed by {siteConfig.directorName}. Practical spoken English,
              communication practice, and confidence building for students and professionals.
            </p>
            <button
              type="button"
              onClick={() => openCourseEnquiry()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#102D91] hover:bg-[#183DB8] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Enquire on WhatsApp</span>
            </button>
          </div>

          {/* Explore column */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-bold text-white">Institute</h3>
            <ul className="space-y-2.5 text-sm text-[#A6ACBC]">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About REBEL
                </Link>
              </li>
              <li>
                <Link to="/courses" className="hover:text-white transition-colors">
                  Courses
                </Link>
              </li>
              <li>
                <Link to="/live-classes" className="hover:text-white transition-colors">
                  Live Classes
                </Link>
              </li>
            </ul>
          </div>

          {/* Learning Resources column */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-bold text-white">Resources</h3>
            <ul className="space-y-2.5 text-sm text-[#A6ACBC]">
              <li>
                <Link to="/course-growth" className="hover:text-white transition-colors">
                  Course Progress & Growth
                </Link>
              </li>
              <li>
                <Link to="/books" className="hover:text-white transition-colors">
                  Books Showcase
                </Link>
              </li>
              <li>
                <Link to="/study-materials" className="hover:text-white transition-colors">
                  Study Materials
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-white transition-colors">
                  Help & FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact column */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-bold text-white">Connect</h3>
            <ul className="space-y-2.5 text-sm text-[#A6ACBC]">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#FFD900] mt-0.5 shrink-0" />
                <span>{siteConfig.contactEmail || 'Email configurable in siteConfig'}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FFD900] mt-0.5 shrink-0" />
                <span>{siteConfig.address || 'Institute address configurable'}</span>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1 text-white hover:text-[#FFD900] font-medium transition-colors"
                >
                  <span>Visit Contact Page</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>

            {activeSocials.length > 0 && (
              <div className="pt-2 flex flex-wrap gap-3">
                {activeSocials.map((item) => (
                  <a
                    key={item.label}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-[#A6ACBC] hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A6ACBC]">
          <p>
            © {new Date().getFullYear()} {siteConfig.brandName}. Directed by{' '}
            {siteConfig.directorName}.
          </p>
          <div className="flex items-center gap-5">
            <Link to="/faq" className="hover:text-white transition-colors">
              FAQ
            </Link>
            <Link to="/contact" className="hover:text-white transition-colors">
              Enquiry
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
