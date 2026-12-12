import { Instagram, Facebook, Twitter, UtensilsCrossed } from 'lucide-react';
import { BRAND_INFO, NAV_LINKS } from '../data/restaurantData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <div className="footer__brand-title">{BRAND_INFO.name}</div>
            <p className="footer__brand-desc">
              A warm cream-and-espresso culinary sanctuary dedicated to slow-braised
              heritage plates, hand-rolled pasta, and refined hospitality.
            </p>
            <div className="footer__socials" aria-label="Social Media">
              <a
                href="#hero"
                className="footer__social-link"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#hero"
                className="footer__social-link"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="#hero"
                className="footer__social-link"
                aria-label="Twitter"
              >
                <Twitter size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="footer__col-title">Explore</h4>
            <ul className="footer__nav">
              {NAV_LINKS.slice(0, 4).map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="footer__nav-link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="footer__col-title">Experience</h4>
            <ul className="footer__nav">
              {NAV_LINKS.slice(4).map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="footer__nav-link">
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#offers" className="footer__nav-link">
                  Chef’s Tasting Table
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer__col-title">Dining Hours</h4>
            <ul className="footer__nav">
              {BRAND_INFO.hours.slice(0, 3).map((item) => (
                <li key={item.days} style={{ fontSize: '0.88rem', color: 'rgba(245, 235, 221, 0.78)' }}>
                  <strong style={{ display: 'block', color: '#E8D8C3', fontWeight: 500 }}>
                    {item.days}
                  </strong>
                  <span>{item.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            © {currentYear} {BRAND_INFO.name}. All rights reserved.
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
            <UtensilsCrossed size={14} />
            <span>Crafted with Seasonal Passion in San Francisco</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
