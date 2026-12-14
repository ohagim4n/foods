import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CheckCircle2, Send, Star } from 'lucide-react';
import { REVIEWS_DATA } from '../data/delishDropData';
import { attachHoverLift, createSmoothReveal } from '../utils/smoothAnimations';

export default function ReviewsPage() {
  const [reviews, setReviews] = useState(REVIEWS_DATA);
  const [form, setForm] = useState({ name: '', dish: '', quote: '' });
  const [submitted, setSubmitted] = useState(false);
  const pageRef = useRef(null);

  useEffect(() => {
    let cleanupHover = () => {};
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.dd-reveal').forEach((el, idx) => {
        createSmoothReveal(el, {
          distance: 24,
          scale: 0.985,
          duration: 0.85,
          delay: (idx % 3) * 0.06,
          start: 'top 92%',
          end: 'bottom 6%',
        });
      });

      const cards = gsap.utils.toArray('.dd-review-card');
      cleanupHover = attachHoverLift(cards, -5);
    }, pageRef);

    return () => {
      cleanupHover();
      ctx.revert();
    };
  }, [reviews.length]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.quote.trim()) return;

    const newReview = {
      id: `rev-${Date.now()}`,
      name: form.name.trim(),
      role: 'Verified Customer',
      rating: 5,
      dish: form.dish.trim() || 'Signature Loaded Burger',
      date: 'Just now',
      quote: form.quote.trim(),
    };

    setReviews((prev) => [newReview, ...prev]);
    setForm({ name: '', dish: '', quote: '' });
    setSubmitted(true);
  };

  return (
    <div ref={pageRef}>
      <section className="dd-page-banner">
        <div className="container">
          <span className="dd-pill-badge">Customer Stories</span>
          <h1 className="dd-page-banner__title">1,500+ Happy Customers</h1>
          <p className="dd-page-banner__sub">
            Rated 4.8 out of 5 stars for piping-hot delivery, crisp burgers, and
            fresh wood-fired pizzas.
          </p>
        </div>
      </section>

      <section className="dd-section dd-section--surface">
        <div className="container">
          <div className="dd-reviews-grid">
            {reviews.map((rev) => (
              <article key={rev.id} className="dd-review-card dd-reveal">
                <div className="dd-review-card__head">
                  <div className="dd-stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={15} fill="#F6CF46" color="#F6CF46" />
                    ))}
                  </div>
                  <span className="dd-review-card__date">{rev.date}</span>
                </div>

                <p className="dd-review-card__quote">“{rev.quote}”</p>

                <div className="dd-review-card__footer">
                  <div>
                    <strong>{rev.name}</strong>
                    <span>{rev.role}</span>
                  </div>
                  <span className="dd-review-card__dish">{rev.dish}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="dd-section">
        <div className="container">
          <div className="dd-review-form-card dd-reveal">
            <h2>Share Your Craving Story</h2>
            <p>Tried a DelishDrop burger or pizza? Leave a quick note below.</p>

            <form onSubmit={handleSubmit} className="dd-form-grid">
              <div className="dd-field">
                <label htmlFor="rev-name">Your Name</label>
                <input
                  id="rev-name"
                  type="text"
                  required
                  placeholder="Alex Morgan"
                  value={form.name}
                  onChange={(e) => {
                    setForm((p) => ({ ...p, name: e.target.value }));
                    setSubmitted(false);
                  }}
                />
              </div>

              <div className="dd-field">
                <label htmlFor="rev-dish">Favorite Dish</label>
                <input
                  id="rev-dish"
                  type="text"
                  placeholder="Spicy Chicken BBQ Pizza"
                  value={form.dish}
                  onChange={(e) => setForm((p) => ({ ...p, dish: e.target.value }))}
                />
              </div>

              <div className="dd-field dd-field--full">
                <label htmlFor="rev-quote">Your Review</label>
                <textarea
                  id="rev-quote"
                  required
                  rows={4}
                  placeholder="Tell us what you loved..."
                  value={form.quote}
                  onChange={(e) => {
                    setForm((p) => ({ ...p, quote: e.target.value }));
                    setSubmitted(false);
                  }}
                />
              </div>

              <div className="dd-field dd-field--full">
                <button type="submit" className="dd-btn dd-btn--green">
                  <Send size={16} />
                  <span>Post Review</span>
                </button>
              </div>
            </form>

            {submitted && (
              <div className="dd-alert-success" role="status">
                <CheckCircle2 size={18} />
                <span>Thank you! Your review has been added to the top of this page.</span>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
