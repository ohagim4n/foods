import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Check, Sparkles, ArrowRight } from 'lucide-react';
import { SPECIAL_OFFERS } from '../data/restaurantData';
import { createSmoothParallax, createSmoothReveal } from '../utils/smoothAnimations';

export default function SpecialOffers() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.offers__header-anim').forEach((el, index) => {
        createSmoothReveal(el, {
          trigger: sectionRef.current,
          distance: 22,
          scale: 1,
          duration: 0.9,
          delay: index * 0.06,
        });
      });

      gsap.utils.toArray('.offer-card').forEach((card) => {
        createSmoothReveal(card, {
          distance: 32,
          scale: 0.985,
          duration: 1.05,
          start: 'top 90%',
          end: 'bottom 6%',
        });

        const img = card.querySelector('.offer-card__image');
        createSmoothParallax(img, card, {
          yFrom: -6,
          yTo: 6,
          scaleFrom: 1.12,
          scaleTo: 1.03,
          scrub: 1.35,
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="offers" ref={sectionRef} className="section section--secondary">
      <div className="container">
        <div className="section-header section-header--center">
          <div className="eyebrow offers__header-anim">Seasonal Invitations</div>
          <h2 className="section-title offers__header-anim">
            Curated Tasting & Dining Offers
          </h2>
          <p className="section-subtitle offers__header-anim">
            Thoughtfully composed multi-course experiences designed for unhurried evenings
            and sunlit weekend gatherings.
          </p>
        </div>

        <div className="offers__stack">
          {SPECIAL_OFFERS.map((offer, index) => (
            <article
              key={offer.id}
              className={`offer-card ${index % 2 === 1 ? 'offer-card--reverse' : ''}`}
            >
              <div className="offer-card__media">
                <img
                  src={offer.image}
                  alt={offer.title}
                  className="offer-card__image"
                  loading="lazy"
                />
              </div>

              <div className="offer-card__body">
                <span className="offer-card__badge">
                  <Sparkles size={13} />
                  <span>{offer.badge}</span>
                </span>

                <h3 className="offer-card__title">{offer.title}</h3>
                <p className="offer-card__subtitle">{offer.subtitle}</p>
                <p className="offer-card__desc">{offer.description}</p>

                <ul className="offer-card__perks">
                  {offer.perks.map((perk) => (
                    <li key={perk} className="offer-card__perk">
                      <Check size={16} />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>

                <div className="offer-card__footer">
                  <div>
                    <div className="offer-card__pricing">
                      <span className="offer-card__price-now">{offer.priceNow}</span>
                      <span className="offer-card__price-was">{offer.priceWas}</span>
                    </div>
                    <div className="offer-card__unit">{offer.unit}</div>
                  </div>

                  <a href="#contact" className="btn btn--cream">
                    <span>Reserve Experience</span>
                    <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
