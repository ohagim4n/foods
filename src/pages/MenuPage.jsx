import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import gsap from 'gsap';
import { Plus, Search, Star } from 'lucide-react';
import { FULL_MENU_ITEMS, MENU_FILTER_CATEGORIES } from '../data/delishDropData';
import { useCart } from '../context/CartContext';
import { attachHoverLift } from '../utils/smoothAnimations';

export default function MenuPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'All';
  const [activeCategory, setActiveCategory] = useState(
    MENU_FILTER_CATEGORIES.includes(initialCat) ? initialCat : 'All'
  );
  const [query, setQuery] = useState('');
  const gridRef = useRef(null);
  const { addToCart } = useCart();

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat && MENU_FILTER_CATEGORIES.includes(paramCat)) {
      setActiveCategory(paramCat);
    }
  }, [searchParams]);

  const filteredItems = useMemo(() => {
    return FULL_MENU_ITEMS.filter((item) => {
      const matchesCat =
        activeCategory === 'All' || item.category === activeCategory;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [activeCategory, query]);

  useEffect(() => {
    if (!gridRef.current) return undefined;
    let cleanupHover = () => {};

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.dd-pick-card', gridRef.current);
      gsap.fromTo(
        cards,
        { y: 18, opacity: 0, scale: 0.985 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.45,
          stagger: 0.045,
          ease: 'power3.out',
          force3D: true,
        }
      );
      cleanupHover = attachHoverLift(cards, -6);
    }, gridRef);

    return () => {
      cleanupHover();
      ctx.revert();
    };
  }, [activeCategory, query]);

  const handleSelectCategory = (cat) => {
    setActiveCategory(cat);
    if (cat === 'All') {
      setSearchParams({}, { replace: true });
    } else {
      setSearchParams({ category: cat }, { replace: true });
    }
  };

  return (
    <div>
      <section className="dd-page-banner">
        <div className="container">
          <span className="dd-pill-badge">Menu & Flavors</span>
          <h1 className="dd-page-banner__title">Explore Every Fresh Dish</h1>
          <p className="dd-page-banner__sub">
            From double-seared loaded burgers to crisp garden salads and wood-fired
            pizzas—tap any item to add it straight to your bag.
          </p>
        </div>
      </section>

      <section className="dd-section dd-section--surface">
        <div className="container">
          <div className="dd-menu-toolbar">
            <div className="dd-search-box">
              <Search size={18} />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search burgers, pizza, salads, pasta..."
                aria-label="Search menu items"
              />
            </div>

            <div className="dd-filter-pills" role="tablist" aria-label="Menu Categories">
              {MENU_FILTER_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat}
                  className={`dd-filter-pill ${
                    activeCategory === cat ? 'dd-filter-pill--active' : ''
                  }`}
                  onClick={() => handleSelectCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {filteredItems.length === 0 ? (
            <div className="dd-empty-box">
              <h3>No dishes matched “{query}”</h3>
              <p>Try clearing your search or choosing another flavor category.</p>
              <button
                type="button"
                className="dd-btn dd-btn--green"
                onClick={() => {
                  setQuery('');
                  handleSelectCategory('All');
                }}
              >
                Show All Dishes
              </button>
            </div>
          ) : (
            <div ref={gridRef} className="dd-picks-grid">
              {filteredItems.map((item) => (
                <article key={item.id} className="dd-pick-card">
                  <div className="dd-pick-card__rating">
                    <Star size={14} fill="#F6CF46" color="#F6CF46" />
                    <span>{item.rating}</span>
                  </div>

                  <div className="dd-pick-card__media">
                    <img src={item.image} alt={item.name} loading="lazy" />
                  </div>

                  <div className="dd-pick-card__body">
                    <h2 className="dd-pick-card__title">{item.name}</h2>
                    <p className="dd-pick-card__sub">{item.subtitle}</p>
                    <p className="dd-pick-card__desc">{item.description}</p>
                    <p className="dd-pick-card__meta">{item.meta}</p>

                    <div className="dd-pick-card__footer">
                      <span className="dd-pick-card__price">
                        ${item.price.toFixed(2)}
                      </span>
                      <button
                        type="button"
                        className="dd-plus-btn"
                        aria-label={`Add ${item.name} to cart`}
                        onClick={() => addToCart(item, 1)}
                      >
                        <Plus size={18} />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
