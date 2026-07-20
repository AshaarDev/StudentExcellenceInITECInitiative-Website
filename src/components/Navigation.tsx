import { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import logo from '../images/transparent-logo.png';

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#mission', label: 'Mission' },
  { href: '#activities', label: 'Activities' },
  { href: '#team', label: 'Team' },
  { href: '#contact', label: 'Contact' },
];

/**
 * Scroll-aware navbar: transparent over the dark hero,
 * frosted-glass panel once scrolled. Includes a touch-friendly
 * hamburger menu for mobile.
 */
export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Glass style is forced while the mobile menu is open so text stays legible
  const solid = scrolled || menuOpen;

  return (
    <nav className={`nav-bar ${solid ? 'nav-bar-scrolled' : ''}`}>
      <div className="nav-container">
        <a href="#top" className="nav-logo-section" aria-label="SEICI home">
          <img src={logo} alt="SEICI Logo" className="nav-logo-image" />
          <div className="min-w-0">
            <h1 className="nav-title">Student Excellence in ITEC</h1>
            <p className="nav-subtitle">York University</p>
          </div>
        </a>

        {/* Desktop links */}
        <div className="nav-links">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
              <span className="nav-link-underline"></span>
            </a>
          ))}
        </div>

        <a href="#contact" className="nav-cta">
          Join SEICI
          <ArrowRight className="w-4 h-4" />
        </a>

        {/* Mobile hamburger toggle */}
        <button
          className={`nav-menu-button ${menuOpen ? 'nav-menu-button-open' : ''}`}
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile slide-down menu */}
      <div className={`mobile-menu ${menuOpen ? 'mobile-menu-open' : ''}`}>
        <div className="mobile-menu-inner">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="mobile-link"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a href="#contact" className="mobile-cta" onClick={() => setMenuOpen(false)}>
            Join SEICI
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </nav>
  );
}
