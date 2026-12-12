import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react';
import { BRAND_INFO } from '../data/restaurantData';
import { createSmoothReveal } from '../utils/smoothAnimations';

const INITIAL_FORM = {
  name: '',
  email: '',
  guests: '2 Guests',
  date: '',
  message: '',
};

export default function ContactSection() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.contact__header-anim').forEach((el, index) => {
        createSmoothReveal(el, {
          trigger: sectionRef.current,
          distance: 22,
          scale: 1,
          duration: 0.9,
          delay: index * 0.06,
        });
      });

      gsap.utils.toArray('.contact__card-anim').forEach((card, index) => {
        createSmoothReveal(card, {
          distance: 28,
          scale: 0.985,
          duration: 0.95,
          delay: index * 0.1,
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData(INITIAL_FORM);
  };

  return (
    <section id="contact" ref={sectionRef} className="section">
      <div className="container">
        <div className="section-header section-header--center">
          <div className="eyebrow contact__header-anim">Visit & Reserve</div>
          <h2 className="section-title contact__header-anim">
            Reserve Your Table With Us
          </h2>
          <p className="section-subtitle contact__header-anim">
            Join us for candlelit dinner, private chef’s tastings, or sunlit weekend brunch
            in the Heritage Quarter.
          </p>
        </div>

        <div className="contact__grid">
          <aside className="contact__info-card contact__card-anim">
            <h3 className="contact__info-title">Culinary Atelier Details</h3>
            <p className="contact__info-sub">
              Our dining room welcomes walk-ins at the oak bar alongside reserved tables.
            </p>

            <div className="contact__detail-list">
              <div className="contact__detail-item">
                <div className="contact__detail-icon">
                  <MapPin size={18} />
                </div>
                <div>
                  <div className="contact__detail-label">Location</div>
                  <div className="contact__detail-value">{BRAND_INFO.address}</div>
                </div>
              </div>

              <div className="contact__detail-item">
                <div className="contact__detail-icon">
                  <Phone size={18} />
                </div>
                <div>
                  <div className="contact__detail-label">Concierge Desk</div>
                  <div className="contact__detail-value">{BRAND_INFO.phone}</div>
                </div>
              </div>

              <div className="contact__detail-item">
                <div className="contact__detail-icon">
                  <Mail size={18} />
                </div>
                <div>
                  <div className="contact__detail-label">Email</div>
                  <div className="contact__detail-value">{BRAND_INFO.email}</div>
                </div>
              </div>
            </div>

            <div className="contact__hours">
              <h4 className="contact__hours-title">
                <Clock size={18} />
                <span>Opening Hours</span>
              </h4>

              <div className="contact__hours-list">
                {BRAND_INFO.hours.map((row) => (
                  <div key={row.days} className="contact__hours-row">
                    <span>{row.days}</span>
                    <span>{row.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          <div className="contact__form-card contact__card-anim">
            <h3 className="contact__form-title">Send a Table Request</h3>
            <p className="contact__form-sub">
              Static reservation inquiry form—share your preferred evening and dietary notes.
            </p>

            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor="contact-name" className="form-label">
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Clara Bennett"
                    className="form-input"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email" className="form-label">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="clara@example.com"
                    className="form-input"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-guests" className="form-label">
                    Party Size
                  </label>
                  <select
                    id="contact-guests"
                    name="guests"
                    className="form-input"
                    value={formData.guests}
                    onChange={handleChange}
                  >
                    <option value="2 Guests">2 Guests</option>
                    <option value="4 Guests">4 Guests</option>
                    <option value="6 Guests">6 Guests</option>
                    <option value="Private Tasting (8+)">Private Tasting (8+)</option>
                  </select>
                </div>

                <div className="form-field">
                  <label htmlFor="contact-date" className="form-label">
                    Preferred Date
                  </label>
                  <input
                    id="contact-date"
                    name="date"
                    type="date"
                    required
                    className="form-input"
                    value={formData.date}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-field form-field--full">
                  <label htmlFor="contact-message" className="form-label">
                    Special Notes or Occasion
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    placeholder="Corner table preference, tasting menu interest, or dietary requests..."
                    className="form-input form-textarea"
                    value={formData.message}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-field form-field--full">
                  <button type="submit" className="btn btn--primary">
                    <Send size={16} />
                    <span>Request Reservation</span>
                  </button>
                </div>
              </div>

              {submitted && (
                <div className="form-status" role="status">
                  <CheckCircle2 size={20} />
                  <span>
                    Thank you! Your inquiry preview has been recorded locally—our host team
                    looks forward to welcoming you at Maison Sienne.
                  </span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
