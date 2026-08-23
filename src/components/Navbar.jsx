import { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenu, HiX } from 'react-icons/hi';

const navLinks = [
  { label: 'Home', to: 'home' },
  { label: 'About', to: 'about' },
  { label: 'Skills', to: 'skills' },
  { label: 'Work', to: 'work' },
  { label: 'Experience', to: 'experience' },
  { label: 'Education', to: 'education' },
  { label: 'Contact', to: 'contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'glass border-b border-white/5 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container-max flex items-center justify-between">
        {/* Logo */}
        <Link
          to="home"
          smooth
          duration={600}
          className="cursor-pointer select-none flex items-center gap-1.5 group"
          onClick={() => setMenuOpen(false)}
        >
          <span className="font-display text-2xl font-bold text-text-primary tracking-tight group-hover:text-white transition-colors">
            Navatej
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-accent-purple animate-pulse-glow" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              smooth
              duration={600}
              offset={-80}
              spy
              onSetActive={() => setActiveSection(link.to)}
              className={`relative text-sm font-medium cursor-pointer transition-colors duration-200 py-1 ${
                activeSection === link.to
                  ? 'text-white'
                  : 'text-text-secondary hover:text-white'
              }`}
            >
              {link.label}
              {activeSection === link.to && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute bottom-0 left-0 right-0 h-px bg-accent-purple"
                />
              )}
            </Link>
          ))}
        </nav>

        {/* CTA + Hamburger */}
        <div className="flex items-center gap-4">
          <Link
            to="contact"
            smooth
            duration={600}
            offset={-80}
            className="hidden lg:inline-flex btn-primary text-sm px-5 py-2.5 cursor-pointer"
            id="navbar-cta"
          >
            Let's Work Together
          </Link>

          {/* Hamburger */}
          <button
            id="hamburger-btn"
            className="lg:hidden p-2 rounded-lg text-text-secondary hover:text-white hover:bg-white/5 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <HiX size={22} /> : <HiMenu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="lg:hidden glass border-t border-white/5 overflow-hidden"
          >
            <nav
              className="container-max py-4 flex flex-col gap-1"
              aria-label="Mobile navigation"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  smooth
                  duration={600}
                  offset={-80}
                  onClick={() => setMenuOpen(false)}
                  className="px-4 py-3 text-sm font-medium text-text-secondary hover:text-white hover:bg-white/5 rounded-lg cursor-pointer transition-all"
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-2 px-4">
                <Link
                  to="contact"
                  smooth
                  duration={600}
                  offset={-80}
                  onClick={() => setMenuOpen(false)}
                  className="btn-primary w-full justify-center cursor-pointer"
                  id="mobile-cta"
                >
                  Let's Work Together
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
