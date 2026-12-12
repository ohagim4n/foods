import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, Flame } from 'lucide-react';
import { POPULAR_DISHES } from '../data/restaurantData';
import { attachHoverLift, createSmoothReveal } from '../utils/smoothAnimations';

export default function PopularDishes() {
  const sectionRef = useRef(null);

  useEffect(() => {
    let cleanupHover = () => {};

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.popular__header-anim').forEach((el, index) => {
        createSmoothReveal(el, {
          trigger: '.popular__header-row',
          distance: 22,
          scale: 1,
          duration: 0.9,
          delay: index * 0.06,
        });
      });

      const cards = gsap.utils.toArray('.popular__card-anim');
      cards.forEach((card, index) => {
        createSmoothReveal(card, {
          distance: 28,
          scale: 0.98,
          duration: 0.95,
          delay: (index % 4) * 0.08,
        });
      });

      cleanupHover = attachHoverLift(cards, -8);
    }, sectionRef);

    return () => {
      cleanupHover();
      ctx.revert();
    };
  }, []);

  return (
    <section id="popular" ref={sectionRef} className="section section--secondary">
      <div className="container">
        <div className="popular__header-row">
          <div className="section-header">
            <div className="eyebrow popular__header-anim">Guest Favorites</div>
            <h2 className="section-title popular__header-anim">
              Most Beloved Creations
            </h2>
            <p className="section-subtitle popular__header-anim">
              Slow-crafted plates that define our kitchen—from espresso-braised short ribs
              to hand-folded truffle risotto.
            </p>
          </div>

          <a href="#menu" className="btn btn--outline popular__header-anim">
            <span>View Full Menu</span>
            <ArrowRight size={16} />
          </a>
        </div>

        <div className="popular__grid">
          {POPULAR_DISHES.map((dish) => (
            <article key={dish.id} className="dish-card popular__card-anim">
              <div className="dish-card__media">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="dish-card__image"
                  loading="lazy"
                />
                <span className="dish-card__tag">{dish.category}</span>
              </div>

              <div className="dish-card__body">
                <div className="dish-card__meta">
                  <span>
                    <Flame size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '4px' }} />
                    {dish.prepNote}
                  </span>
                </div>
                <h3 className="dish-card__title">{dish.name}</h3>
                <p className="dish-card__desc">{dish.description}</p>

                <div className="dish-card__footer">
                  <span className="dish-card__price">{dish.price}</span>
                  <a href="#contact" className="dish-card__action">
                    <span>Reserve</span>
                    <ArrowRight size={15} />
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
