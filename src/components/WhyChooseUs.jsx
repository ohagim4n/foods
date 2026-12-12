import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Leaf, Award, ChefHat, Sparkles } from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/restaurantData';
import { attachHoverLift, createSmoothReveal } from '../utils/smoothAnimations';

const ICON_MAP = {
  Leaf,
  Award,
  ChefHat,
  Sparkles,
};

export default function WhyChooseUs() {
  const sectionRef = useRef(null);

  useEffect(() => {
    let cleanupHover = () => {};

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.why__header-anim').forEach((el, index) => {
        createSmoothReveal(el, {
          trigger: sectionRef.current,
          distance: 22,
          scale: 1,
          duration: 0.9,
          delay: index * 0.06,
        });
      });

      const cards = gsap.utils.toArray('.why-card');
      cards.forEach((card, index) => {
        createSmoothReveal(card, {
          distance: 26,
          scale: 0.98,
          duration: 0.9,
          delay: (index % 4) * 0.08,
        });
      });

      cleanupHover = attachHoverLift(cards, -7);
    }, sectionRef);

    return () => {
      cleanupHover();
      ctx.revert();
    };
  }, []);

  return (
    <section id="why-us" ref={sectionRef} className="section">
      <div className="container">
        <div className="section-header section-header--center">
          <div className="eyebrow why__header-anim">The Maison Standard</div>
          <h2 className="section-title why__header-anim">Why Dine With Us</h2>
          <p className="section-subtitle why__header-anim">
            Four quiet promises that guide every dish leaving our pass—honoring provenance,
            craftsmanship, and genuine hospitality.
          </p>
        </div>

        <div className="why__grid">
          {WHY_CHOOSE_US.map((pillar) => {
            const IconComponent = ICON_MAP[pillar.icon] || Sparkles;
            return (
              <article key={pillar.id} className="why-card">
                <div className="why-card__icon-wrap">
                  <IconComponent size={26} strokeWidth={1.75} />
                </div>
                <span className="why-card__stat">{pillar.stat}</span>
                <h3 className="why-card__title">{pillar.title}</h3>
                <p className="why-card__desc">{pillar.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
