import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useWhatsApp } from '../../context/WhatsAppContext';
import { siteConfig } from '../../config/siteConfig';

const primaryNavLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/courses', label: 'Courses' },
  { to: '/live-classes', label: 'Live Classes' },
  { to: '/course-growth', label: 'Growth' },
  { to: '/books', label: 'Books' },
  { to: '/contact', label: 'Contact' },
];

const mobileNavLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/courses', label: 'Courses' },
  { to: '/live-classes', label: 'Live Classes' },
  { to: '/course-growth', label: 'Course Growth' },
  { to: '/books', label: 'Books' },
  { to: '/study-materials', label: 'Study Materials' },
  { to: '/faq', label: 'Help & FAQ' },
  { to: '/contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { openCourseEnquiry } = useWhatsApp();
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#101014]/92 backdrop-blur-xl border-b border-white/10'
          : 'bg-[#101014]/80 backdrop-blur-md border-b border-white/6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-6">
        {/* Zone 1: Clean single-line brand wordmark */}
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 group"
          aria-label={siteConfig.brandName}
        >
          <span
            className="w-9 h-9 rounded-xl flex items-center justify-center font-display font-extrabold text-white text-lg shadow-sm shrink-0"
            style={{ background: 'var(--hero-gradient)' }}
            aria-hidden="true"
          >
            R
          </span>
          <span className="font-display font-extrabold text-base sm:text-lg tracking-tight text-white">
            REBEL <span className="font-semibold text-white/85">Spoken English</span>
          </span>
        </Link>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-7"
        >
          {primaryNavLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-white'
                    : 'text-[#A6ACBC] hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full"
                      style={{ background: 'var(--hero-gradient)' }}
                      aria-hidden="true"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Single primary action + mobile menu button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => openCourseEnquiry()}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#102D91] hover:bg-[#183DB8] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Join Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white/6 hover:bg-white/12 text-white transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            aria-label="Mobile navigation"
            className="lg:hidden bg-[#14141B] border-b border-white/10 px-4 pt-3 pb-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {mobileNavLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#102D91] text-white'
                        : 'text-[#A6ACBC] hover:text-white hover:bg-white/6'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-white/8">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openCourseEnquiry();
                }}
                className="w-full py-3 rounded-xl bg-[#102D91] hover:bg-[#183DB8] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Join Now on WhatsApp
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
