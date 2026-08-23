import { useState, useEffect } from 'react';
import { FiGithub, FiLinkedin, FiArrowUp } from 'react-icons/fi';
import { Link } from 'react-scroll';

/*
  TODO: Replace these social URLs before publishing
*/
const SOCIAL = {
  github: 'https://github.com/navatej',    // TODO: Replace with your GitHub URL
  linkedin: 'https://linkedin.com/in/navatej', // TODO: Replace with your LinkedIn URL
};

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <footer
      className="relative border-t border-white/5"
      style={{ background: 'var(--bg-section)' }}
    >
      <div className="container-max py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Left: copyright */}
          <p className="text-text-muted text-sm">
            © 2026 <span className="text-text-secondary">Navatej Kunchakuri.</span>{' '}
            Crafted with creativity.
          </p>

          {/* Center: social icons */}
          <div className="flex items-center gap-5">
            {/* TODO: Replace href with actual GitHub URL */}
            <a
              href={SOCIAL.github}
              target="_blank"
              rel="noopener noreferrer"
              id="footer-github"
              className="text-text-muted hover:text-accent-purple transition-colors"
              aria-label="GitHub"
            >
              <FiGithub size={18} />
            </a>
            {/* TODO: Replace href with actual LinkedIn URL */}
            <a
              href={SOCIAL.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              id="footer-linkedin"
              className="text-text-muted hover:text-accent-blue transition-colors"
              aria-label="LinkedIn"
            >
              <FiLinkedin size={18} />
            </a>
          </div>

          {/* Right: back-to-top */}
          <div className="h-8">
            {showTop && (
              <Link
                to="home"
                smooth
                duration={700}
                id="back-to-top"
                className="flex items-center gap-1.5 text-xs text-text-muted hover:text-white transition-colors cursor-pointer"
                aria-label="Back to top"
              >
                <FiArrowUp size={14} />
                Back to top
              </Link>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
