import { useEffect, useState } from 'react';
import { Menu, X, CalendarDays } from 'lucide-react';
import { BRAND_INFO, NAV_LINKS } from '../data/restaurantData';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="container navbar__inner">
          <a href="#hero" className="navbar__brand" aria-label={`${BRAND_INFO.name} Home`}>
            <span className="navbar__brand-title">{BRAND_INFO.name}</span>
            <span className="navbar__brand-sub">{BRAND_INFO.established} • Atelier</span>
          </a>

          <nav className="navbar__links" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="navbar__link">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="navbar__actions">
            <a
              href="#contact"
              className={`btn navbar__cta ${scrolled ? 'btn--primary' : 'btn--cream'}`}
            >
              <CalendarDays size={16} />
              <span>Reserve Table</span>
            </a>

            <button
              type="button"
              className="navbar__toggle"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`mobile-menu ${mobileOpen ? 'mobile-menu--open' : ''}`}
        aria-hidden={!mobileOpen}
      >
        <div className="mobile-menu__header">
          <a
            href="#hero"
            className="navbar__brand"
            aria-label={`${BRAND_INFO.name} Home`}
            onClick={handleLinkClick}
          >
            <span className="navbar__brand-title">{BRAND_INFO.name}</span>
            <span className="navbar__brand-sub">{BRAND_INFO.established} • Atelier</span>
          </a>

          <button
            type="button"
            className="mobile-menu__close"
            aria-label="Close navigation menu"
            onClick={() => setMobileOpen(false)}
          >
            <X size={22} />
          </button>
        </div>

        <nav className="mobile-menu__list" aria-label="Mobile Navigation">
          <a
            href="#hero"
            className="mobile-menu__link"
            onClick={handleLinkClick}
          >
            Home
          </a>

          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="mobile-menu__link"
              onClick={handleLinkClick}
            >
              {link.label}
            </a>
          ))}

          <a
            href="#contact"
            className="btn btn--cream mobile-menu__cta"
            onClick={handleLinkClick}
          >
            <CalendarDays size={18} />
            <span>Book a Table</span>
          </a>
        </nav>
      </div>
    </>
  );
}
