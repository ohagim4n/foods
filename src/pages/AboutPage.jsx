import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { Award, ChefHat, Clock, Leaf } from 'lucide-react';
import { ABOUT_STORY } from '../data/delishDropData';
import { attachHoverLift, createSmoothReveal } from '../utils/smoothAnimations';

const PILLAR_ICONS = [Leaf, ChefHat, Clock, Award];

export default function AboutPage() {
  const pageRef = useRef(null);

  useEffect(() => {
    let cleanupHover = () => {};
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.dd-reveal').forEach((el, idx) => {
        createSmoothReveal(el, {
          distance: 24,
          scale: 0.985,
          duration: 0.85,
          delay: (idx % 4) * 0.06,
          start: 'top 92%',
          end: 'bottom 6%',
        });
      });

      const cards = gsap.utils.toArray('.dd-pillar-card');
      cleanupHover = attachHoverLift(cards, -6);
    }, pageRef);

    return () => {
      cleanupHover();
      ctx.revert();
    };
  }, []);

  return (
    <div ref={pageRef}>
      <section className="dd-page-banner">
        <div className="container">
          <span className="dd-pill-badge">About DelishDrop</span>
          <h1 className="dd-page-banner__title">
            Fresh Cravings, Crafted Fast & Delivered Hot
          </h1>
          <p className="dd-page-banner__sub">
            We believe great fast food starts with real local produce, bold marinades,
            24-hour fermented pizza dough, and lightning-fast kitchen care.
          </p>
        </div>
      </section>

      <section className="dd-section">
        <div className="container dd-about-grid">
          <div className="dd-about-media dd-reveal">
            <img
              src={ABOUT_STORY.atelierImage}
              alt="Chef preparing fresh dishes in the DelishDrop kitchen"
            />
          </div>

          <div className="dd-about-copy dd-reveal">
            <span className="dd-kicker">Our Mission</span>
            <h2 className="dd-section-heading">
              Connecting Food Lovers With Everyday Flavor
            </h2>
            <p>
              Born in the heart of San Francisco, DelishDrop started with a simple idea:
              you shouldn’t have to choose between speed and chef-level ingredients.
            </p>
            <p>
              Every burger is seared to order on seasoned cast-iron griddles, every salad
              bowl is tossed minutes before dispatch, and our thermal eco-boxes lock in
              freshly baked crunch until it reaches your table.
            </p>

            <div className="dd-about-stats">
              {ABOUT_STORY.stats.map((stat) => (
                <div key={stat.label} className="dd-stat-tile">
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>

            <div style={{ marginTop: '1.75rem', display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
              <Link to="/menu" className="dd-btn dd-btn--green">
                Explore Menu & Flavors
              </Link>
              <Link to="/offers" className="dd-btn dd-btn--outline-green">
                View Active Offers
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="dd-section dd-section--mint">
        <div className="container">
          <h2 className="dd-section-heading dd-section-heading--center dd-reveal">
            Why Food Lovers Choose Us
          </h2>

          <div className="dd-pillars-grid">
            {ABOUT_STORY.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <article key={pillar.title} className="dd-pillar-card dd-reveal">
                  <div className="dd-pillar-card__icon">
                    <Icon size={24} />
                  </div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
