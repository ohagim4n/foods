import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, ShoppingBag, User, X } from 'lucide-react';
import { BRAND, NAV_ITEMS } from '../data/delishDropData';
import { useCart } from '../context/CartContext';

function DelishLogoIcon() {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M14 2C8.5 7.2 5 12.1 5 16.8C5 21.8 9 25.5 14 25.5C19 25.5 23 21.8 23 16.8C23 12.1 19.5 7.2 14 2Z"
        fill="#A3E635"
      />
      <path
        d="M14 8.5C11.4 11.4 9.8 14.1 9.8 16.8C9.8 19.2 11.7 21 14 21C16.3 21 18.2 19.2 18.2 16.8C18.2 14.1 16.6 11.4 14 8.5Z"
        fill="#0E4D36"
      />
    </svg>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalCount } = useCart();
  const { pathname } = useLocation();

  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKey);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`dd-nav ${!isHome || scrolled ? 'dd-nav--solid' : ''}`}
      >
        <div className="container dd-nav__inner">
          <Link to="/" className="dd-nav__brand" aria-label={`${BRAND.name} Home`}>
            <DelishLogoIcon />
            <span>{BRAND.name}</span>
          </Link>

          <nav className="dd-nav__links" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `dd-nav__link ${isActive ? 'dd-nav__link--active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="dd-nav__actions">
            <Link to="/cart" className="dd-nav__cart-link">
              <ShoppingBag size={16} />
              <span>Cart ({totalCount})</span>
            </Link>

            <Link to="/login" className="dd-nav__login-btn">
              <span>Login</span>
            </Link>

            <button
              type="button"
              className="dd-nav__toggle"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`dd-drawer ${mobileOpen ? 'dd-drawer--open' : ''}`}
        aria-hidden={!mobileOpen}
      >
        <div className="dd-drawer__header">
          <Link to="/" className="dd-nav__brand" onClick={() => setMobileOpen(false)}>
            <DelishLogoIcon />
            <span>{BRAND.name}</span>
          </Link>

          <button
            type="button"
            className="dd-drawer__close"
            aria-label="Close menu"
            onClick={() => setMobileOpen(false)}
          >
            <X size={22} />
          </button>
        </div>

        <nav className="dd-drawer__links" aria-label="Mobile Navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `dd-drawer__link ${isActive ? 'dd-drawer__link--active' : ''}`
              }
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}

          <div className="dd-drawer__footer-actions">
            <Link
              to="/cart"
              className="dd-btn dd-btn--yellow"
              onClick={() => setMobileOpen(false)}
            >
              <ShoppingBag size={17} />
              <span>Cart ({totalCount})</span>
            </Link>

            <Link
              to="/login"
              className="dd-btn dd-btn--outline-light"
              onClick={() => setMobileOpen(false)}
            >
              <User size={17} />
              <span>Login</span>
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
}
