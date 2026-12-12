import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/restaurantData';
import { attachHoverLift, createSmoothReveal } from '../utils/smoothAnimations';

gsap.registerPlugin(ScrollTrigger);

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const sectionRef = useRef(null);
  const gridRef = useRef(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return MENU_ITEMS;
    return MENU_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  // Replayable scroll reveal for header & filter tabs
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.menu__header-anim').forEach((el, index) => {
        createSmoothReveal(el, {
          trigger: sectionRef.current,
          distance: 22,
          scale: 1,
          duration: 0.9,
          delay: index * 0.06,
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Silky per-card ScrollTrigger + smooth category switch + hover lift
  useEffect(() => {
    if (!gridRef.current) return undefined;
    let cleanupHover = () => {};

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.menu-item', gridRef.current);

      cards.forEach((card, index) => {
        createSmoothReveal(card, {
          distance: 24,
          scale: 0.985,
          duration: 0.85,
          delay: (index % 2) * 0.065,
          start: 'top 92%',
          end: 'bottom 5%',
        });
      });

      cleanupHover = attachHoverLift(cards, -5);
    }, gridRef);

    const refreshId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(refreshId);
      cleanupHover();
      ctx.revert();
    };
  }, [activeCategory]);

  return (
    <section id="menu" ref={sectionRef} className="section">
      <div className="container">
        <div className="section-header section-header--center">
          <div className="eyebrow menu__header-anim">Seasonal Selection</div>
          <h2 className="section-title menu__header-anim">Our Curated Menu</h2>
          <p className="section-subtitle menu__header-anim">
            Explore dishes prepared fresh each service using peak-season harvest
            ingredients, cultured butter, and artisanal techniques.
          </p>
        </div>

        <div className="menu__filters menu__header-anim" role="tablist" aria-label="Menu Categories">
          {MENU_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`menu__filter-btn ${isActive ? 'menu__filter-btn--active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div ref={gridRef} className="menu__grid">
          {filteredItems.map((item) => (
            <article key={item.id} className="menu-item">
              <div className="menu-item__thumb">
                <img src={item.image} alt={item.name} loading="lazy" />
              </div>

              <div>
                <div className="menu-item__top">
                  <h3 className="menu-item__name">{item.name}</h3>
                  <span className="menu-item__price">{item.price}</span>
                </div>
                <p className="menu-item__desc">{item.description}</p>
                <div className="menu-item__tags">
                  <span>{item.category}</span>
                  <span className="menu-item__dot" />
                  <span>{item.dietary}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
