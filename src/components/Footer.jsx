import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, MapPin, Phone, Mail } from 'lucide-react';
import { BRAND, NAV_ITEMS } from '../data/delishDropData';

export default function Footer() {
  return (
    <footer className="dd-footer">
      <div className="container">
        <div className="dd-footer__grid">
          <div>
            <Link to="/" className="dd-footer__brand">
              <span className="dd-footer__dot" />
              <span>{BRAND.name}</span>
            </Link>
            <p className="dd-footer__desc">{BRAND.tagline}</p>

            <div className="dd-footer__socials">
              <a href="#top" aria-label="Instagram" className="dd-footer__social">
                <Instagram size={17} />
              </a>
              <a href="#top" aria-label="Facebook" className="dd-footer__social">
                <Facebook size={17} />
              </a>
              <a href="#top" aria-label="Twitter" className="dd-footer__social">
                <Twitter size={17} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="dd-footer__title">Explore Pages</h4>
            <ul className="dd-footer__list">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="dd-footer__link">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/cart" className="dd-footer__link">
                  My Cart
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="dd-footer__title">Opening Hours</h4>
            <ul className="dd-footer__list">
              {BRAND.hours.map((row) => (
                <li key={row.label} className="dd-footer__hours-item">
                  <strong>{row.label}</strong>
                  <span>{row.time}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="dd-footer__title">Contact Kitchen</h4>
            <ul className="dd-footer__list">
              <li className="dd-footer__contact-item">
                <MapPin size={15} />
                <span>{BRAND.address}</span>
              </li>
              <li className="dd-footer__contact-item">
                <Phone size={15} />
                <span>{BRAND.phone}</span>
              </li>
              <li className="dd-footer__contact-item">
                <Mail size={15} />
                <span>{BRAND.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="dd-footer__bottom">
          <span>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</span>
          <span>Fresh Fast Food & Artisanal Delivery</span>
        </div>
      </div>
    </footer>
  );
}
