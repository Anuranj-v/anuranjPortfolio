import { useState, useEffect, useRef } from 'react';
import { Download } from 'lucide-react';
import { ResumeCvModal } from './Resume';
import './Navbar.css';

const navLinks = [
  { label: 'Home',         href: '#home' },
  { label: 'Skills',       href: '#skills' },
  { label: 'Projects',     href: '#projects' },
  { label: 'Resume',       href: '#resume' },
  { label: 'About',        href: '#about' },
  { label: 'Experience',   href: '#experience' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact',      href: '#contact' },
];

export default function Navbar() {
  const [scrolled,    setScrolled]    = useState(false);
  const [activeLink,  setActiveLink]  = useState('#home');
  const [cvModalOpen, setCvModalOpen] = useState(false);

  const pillListRef = useRef(null);
  const pillRefs = useRef({});

  /* Scroll handler */
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      // Active section detection independent of navLinks display order
      const scrollPos = window.scrollY + 120;
      let currentActive = navLinks[0].href;
      let maxTop = -Infinity;

      for (const link of navLinks) {
        const el = document.getElementById(link.href.slice(1));
        if (el && el.offsetTop <= scrollPos && el.offsetTop >= maxTop) {
          maxTop = el.offsetTop;
          currentActive = link.href;
        }
      }
      setActiveLink(currentActive);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Smoothly keep active mobile pill centered horizontally without affecting page scroll */
  useEffect(() => {
    const container = pillListRef.current;
    const activeEl = pillRefs.current[activeLink];
    if (!container || !activeEl) return;

    const targetLeft =
      activeEl.offsetLeft - container.clientWidth / 2 + activeEl.clientWidth / 2;
    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: 'smooth',
    });
  }, [activeLink]);

  const handleNavClick = (href) => {
    setActiveLink(href);
    const el = document.getElementById(href.slice(1));
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCvClick = (e) => {
    e.preventDefault();
    setCvModalOpen(true);
  };

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} role="navigation" aria-label="Main navigation">
      {/* Desktop Navbar (unchanged) */}
      <div className="container navbar__inner">
        {/* Logo */}
        <a className="navbar__logo" href="#home" onClick={(e) => { e.preventDefault(); handleNavClick('#home'); }} aria-label="Anuranj V – Home">
          <span className="navbar__logo-icon">
            <img src="/images/av-logo.png" alt="Av Logo" className="navbar__logo-img" />
          </span>
          <span className="navbar__logo-text">
            Anuranj <span className="text-gradient">V</span>
          </span>
        </a>

        {/* Desktop nav links */}
        <ul className="navbar__links" role="list">
          {navLinks.map(link => (
            <li key={link.href}>
              <a
                className={`navbar__link ${activeLink === link.href ? 'navbar__link--active' : ''}`}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                aria-current={activeLink === link.href ? 'page' : undefined}
              >
                {link.label}
                {activeLink === link.href && <span className="navbar__link-dot" />}
              </a>
            </li>
          ))}
        </ul>

        {/* Download CV */}
        <a
          href="/resume.pdf"
          className="btn btn-outline navbar__cv-btn"
          aria-label="View & Download CV"
          title="View & Download CV"
          onClick={handleCvClick}
        >
          <Download size={16} />
          <span>Download CV</span>
        </a>
      </div>

      {/* Mobile Floating Monochrome Pill Navbar */}
      <div className="navbar__mobile-pill-wrap">
        <div className="navbar__mobile-pill" ref={pillListRef}>
          {navLinks.map(link => {
            const isActive = activeLink === link.href;
            return (
              <a
                key={link.href}
                ref={(el) => {
                  pillRefs.current[link.href] = el;
                }}
                href={link.href}
                className={`navbar__pill-item ${isActive ? 'navbar__pill-item--active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                aria-current={isActive ? 'page' : undefined}
              >
                {link.label}
              </a>
            );
          })}

          <a
            href="/resume.pdf"
            className="navbar__pill-item navbar__pill-item--cv"
            onClick={handleCvClick}
            aria-label="View & Download CV"
          >
            <Download size={13} />
            <span>CV</span>
          </a>
        </div>
      </div>

      <ResumeCvModal isOpen={cvModalOpen} onClose={() => setCvModalOpen(false)} />
    </nav>
  );
}
