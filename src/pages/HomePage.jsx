import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import {
  ArrowDown,
  Flame,
  Heart,
  Minus,
  Plus,
  Star,
} from 'lucide-react';
import {
  CATEGORY_CENTER_IMAGE,
  CUISINE_CATEGORIES,
  FLASH_DEALS,
  HERO_CONTENT,
  PROMO_BANNERS,
  TOP_PICKS,
} from '../data/delishDropData';
import { useCart } from '../context/CartContext';
import { attachHoverLift, createSmoothReveal } from '../utils/smoothAnimations';

function formatCountdown(totalSeconds) {
  const safe = Math.max(0, totalSeconds);
  const hrs = String(Math.floor(safe / 3600)).padStart(2, '0');
  const mins = String(Math.floor((safe % 3600) / 60)).padStart(2, '0');
  const secs = String(safe % 60).padStart(2, '0');
  return [hrs, mins, secs];
}

export default function HomePage() {
  const pageRef = useRef(null);
  const navigate = useNavigate();
  const { addToCart, wishlist, toggleWishlist } = useCart();

  // Live countdown timer state for Flash Deals
  const [elapsed, setElapsed] = useState(0);
  const [dealQuantities, setDealQuantities] = useState({
    [FLASH_DEALS.featured.id]: 1,
    ...Object.fromEntries(FLASH_DEALS.sideDeals.map((d) => [d.id, 1])),
  });

  useEffect(() => {
    const interval = window.setInterval(() => {
      setElapsed((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const changeDealQty = (id, delta) => {
    setDealQuantities((prev) => ({
      ...prev,
      [id]: Math.max(1, (prev[id] || 1) + delta),
    }));
  };

  useEffect(() => {
    let cleanupHover = () => {};

    const ctx = gsap.context(() => {
      // Hero entrance timeline
      const tl = gsap.timeline({ defaults: { ease: 'power3.out', force3D: true } });
      tl.from('.dd-hero__title-word', {
        y: 34,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
      })
        .from(
          '.dd-hero__desc, .dd-hero__cta-wrap',
          { y: 22, opacity: 0, duration: 0.75, stagger: 0.1 },
          '-=0.5'
        )
        .from(
          '.dd-hero__burger-wrap',
          { scale: 0.9, opacity: 0, duration: 0.95 },
          '-=0.65'
        )
        .from(
          '.dd-hero__quote-box, .dd-hero__portrait-card, .dd-hero__rating-box',
          { y: 20, opacity: 0, duration: 0.75, stagger: 0.1 },
          '-=0.65'
        );

      // Gentle float on hero burger
      gsap.to('.dd-hero__burger-img', {
        y: -8,
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Replayable smooth reveals on all lower sections
      gsap.utils.toArray('.dd-reveal').forEach((el, idx) => {
        createSmoothReveal(el, {
          distance: 26,
          scale: 0.985,
          duration: 0.9,
          delay: (idx % 3) * 0.06,
          start: 'top 92%',
          end: 'bottom 6%',
        });
      });

      const hoverCards = gsap.utils.toArray('.dd-pick-card, .dd-deal-card');
      cleanupHover = attachHoverLift(hoverCards, -6);
    }, pageRef);

    return () => {
      cleanupHover();
      ctx.revert();
    };
  }, []);

  const [fH, fM, fS] = formatCountdown(FLASH_DEALS.featured.secondsLeft - elapsed);

  return (
    <div ref={pageRef} id="top">
      {/* 1. HERO SECTION */}
      <section className="dd-hero">
        <div className="dd-hero__pattern" aria-hidden="true" />

        <div className="container dd-hero__grid">
          <div className="dd-hero__left">
            <h1 className="dd-hero__title">
              <span className="dd-hero__title-word dd-hero__title-highlight">
                {HERO_CONTENT.headlineHighlight}
              </span>
              <span className="dd-hero__title-word">{HERO_CONTENT.headlineLine2}</span>
              <span className="dd-hero__title-word">{HERO_CONTENT.headlineLine3}</span>
            </h1>

            <p className="dd-hero__desc">{HERO_CONTENT.description}</p>

            <div className="dd-hero__cta-wrap">
              <Link to="/menu" className="dd-btn dd-btn--yellow dd-hero__cta">
                {HERO_CONTENT.ctaLabel}
              </Link>
            </div>
          </div>

          <div className="dd-hero__center">
            <div className="dd-hero__quote-box">
              <div className="dd-stars" aria-label="5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} fill="#F6CF46" color="#F6CF46" />
                ))}
              </div>
              <p className="dd-hero__quote">“{HERO_CONTENT.quote}”</p>
            </div>

            <div className="dd-hero__burger-wrap">
              <img
                src={HERO_CONTENT.heroImage}
                alt="Gourmet loaded cheeseburger"
                className="dd-hero__burger-img"
              />
            </div>
          </div>

          <div className="dd-hero__right">
            <div className="dd-hero__portrait-card">
              <img
                src={HERO_CONTENT.portraitImage}
                alt="Happy DelishDrop customer enjoying fresh food"
                className="dd-hero__portrait-img"
              />
            </div>

            <div className="dd-hero__rating-box">
              <div className="dd-hero__avatars" aria-hidden="true">
                <span className="dd-avatar dd-avatar--1">M</span>
                <span className="dd-avatar dd-avatar--2">L</span>
                <span className="dd-avatar dd-avatar--3">A</span>
                <span className="dd-avatar dd-avatar--4">N</span>
              </div>
              <div className="dd-hero__customers">{HERO_CONTENT.customerCount}</div>
              <div className="dd-hero__score">
                <div className="dd-stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={13} fill="#F6CF46" color="#F6CF46" />
                  ))}
                </div>
                <span>{HERO_CONTENT.rating}</span>
              </div>
            </div>

            <a
              href="#promo-grid"
              className="dd-hero__scroll-btn"
              aria-label="Scroll to offers"
            >
              <ArrowDown size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* 2. PROMO BENTO GRID */}
      <section id="promo-grid" className="dd-section">
        <div className="container">
          <div className="dd-promo-bento">
            <div className="dd-promo-left">
              {/* Top Yellow Card */}
              <article className="dd-promo-card dd-promo-card--yellow dd-reveal">
                <div className="dd-promo-card__content">
                  <span className="dd-promo-card__eyebrow">
                    {PROMO_BANNERS.topLeft.eyebrow}
                  </span>
                  <h2 className="dd-promo-card__headline">
                    {PROMO_BANNERS.topLeft.headline}
                  </h2>

                  <div className="dd-promo-card__bottom">
                    <button
                      type="button"
                      className="dd-btn dd-btn--white dd-promo-card__btn"
                      onClick={() =>
                        navigate(`/menu?category=${encodeURIComponent(PROMO_BANNERS.topLeft.filter)}`)
                      }
                    >
                      <span>{PROMO_BANNERS.topLeft.ctaLabel}</span>
                      <Flame size={15} fill="#EA542E" color="#EA542E" />
                    </button>

                    <div className="dd-promo-card__discount">
                      <span>{PROMO_BANNERS.topLeft.discountLabel}</span>
                      <strong>{PROMO_BANNERS.topLeft.discountValue}</strong>
                    </div>
                  </div>
                </div>

                <div className="dd-promo-card__thumb">
                  <img
                    src={PROMO_BANNERS.topLeft.image}
                    alt="Irresistibly tasty glazed meal"
                  />
                </div>
              </article>

              {/* Bottom Green Card */}
              <article className="dd-promo-card dd-promo-card--green dd-reveal">
                <div className="dd-promo-card__content">
                  <span className="dd-promo-card__eyebrow dd-promo-card__eyebrow--light">
                    {PROMO_BANNERS.bottomLeft.eyebrow}
                  </span>
                  <h2 className="dd-promo-card__headline dd-promo-card__headline--light">
                    {PROMO_BANNERS.bottomLeft.headline}
                  </h2>

                  <div className="dd-promo-card__bottom">
                    <button
                      type="button"
                      className="dd-btn dd-btn--white dd-promo-card__btn"
                      onClick={() =>
                        navigate(`/menu?category=${encodeURIComponent(PROMO_BANNERS.bottomLeft.filter)}`)
                      }
                    >
                      <span>{PROMO_BANNERS.bottomLeft.ctaLabel}</span>
                      <Flame size={15} fill="#EA542E" color="#EA542E" />
                    </button>

                    <div className="dd-promo-card__discount dd-promo-card__discount--light">
                      <span>{PROMO_BANNERS.bottomLeft.discountLabel}</span>
                      <strong>{PROMO_BANNERS.bottomLeft.discountValue}</strong>
                    </div>
                  </div>
                </div>

                <div className="dd-promo-card__thumb">
                  <img
                    src={PROMO_BANNERS.bottomLeft.image}
                    alt="Super delicious wood-fired pizza"
                  />
                </div>
              </article>
            </div>

            {/* Right Tall Orange Card */}
            <article className="dd-promo-tall dd-reveal">
              <div className="dd-promo-tall__head">
                <h2>{PROMO_BANNERS.tallRight.headline}</h2>
              </div>

              <div className="dd-promo-tall__media">
                <img
                  src={PROMO_BANNERS.tallRight.image}
                  alt="Loaded exploded beef burger"
                  className="dd-promo-tall__img"
                />

                <div className="dd-promo-tall__circle">
                  <span>{PROMO_BANNERS.tallRight.discountLabel}</span>
                  <strong>{PROMO_BANNERS.tallRight.discountValue}</strong>
                </div>

                <div className="dd-promo-tall__ribbons">
                  <span className="dd-ribbon dd-ribbon--white">
                    {PROMO_BANNERS.tallRight.badge1}
                  </span>
                  <span className="dd-ribbon dd-ribbon--yellow">
                    {PROMO_BANNERS.tallRight.badge2}
                  </span>
                </div>
              </div>

              <div className="dd-promo-tall__footer">
                <button
                  type="button"
                  className="dd-btn dd-btn--white dd-promo-card__btn"
                  onClick={() =>
                    navigate(`/menu?category=${encodeURIComponent(PROMO_BANNERS.tallRight.filter)}`)
                  }
                >
                  <span>{PROMO_BANNERS.tallRight.ctaLabel}</span>
                  <Flame size={15} fill="#EA542E" color="#EA542E" />
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 3. OUR TOP PICKS */}
      <section className="dd-section dd-section--surface">
        <div className="container">
          <h2 className="dd-section-heading dd-section-heading--center dd-reveal">
            Our Top Picks
          </h2>

          <div className="dd-picks-grid">
            {TOP_PICKS.slice(0, 3).map((item) => (
              <article key={item.id} className="dd-pick-card dd-reveal">
                <div className="dd-pick-card__rating">
                  <Star size={14} fill="#F6CF46" color="#F6CF46" />
                  <span>{item.rating}</span>
                </div>

                <div className="dd-pick-card__media">
                  <img src={item.image} alt={item.name} loading="lazy" />
                </div>

                <div className="dd-pick-card__body">
                  <h3 className="dd-pick-card__title">{item.name}</h3>
                  <p className="dd-pick-card__sub">{item.subtitle}</p>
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
        </div>
      </section>

      {/* 4. EXPLORE DELICIOUS CUISINE BY CATEGORY */}
      <section className="dd-section dd-section--mint">
        <div className="container">
          <div className="dd-cat-header dd-reveal">
            <h2 className="dd-section-heading">
              Explore Delicious Cuisine
              <br />
              by Category
            </h2>
            <p className="dd-cat-header__sub">
              Our mission is to connect food lovers with their favorite cuisines.
              Whether you’re craving a quick bite or culinary adventures.
            </p>
          </div>

          <div className="dd-cat-stage dd-reveal">
            <div className="dd-cat-center-img">
              <img
                src={CATEGORY_CENTER_IMAGE}
                alt="Artisan pizza on wooden board"
              />
            </div>

            {CUISINE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`dd-cat-node ${cat.positionClass}`}
                onClick={() =>
                  navigate(`/menu?category=${encodeURIComponent(cat.name)}`)
                }
              >
                <span className="dd-cat-node__thumb">
                  <img src={cat.image} alt={cat.name} />
                </span>
                <strong className="dd-cat-node__title">{cat.name}</strong>
                <span className="dd-cat-node__count">{cat.count}</span>
              </button>
            ))}
          </div>

          <div className="dd-cat-footer dd-reveal">
            <Link to="/menu" className="dd-btn dd-btn--green">
              View All Categories
            </Link>
          </div>
        </div>
      </section>

      {/* 5. FLASH DEALS: ENDING SOON! */}
      <section className="dd-section">
        <div className="container">
          <h2 className="dd-section-heading dd-section-heading--center dd-reveal">
            Flash Deals: Ending Soon!
          </h2>

          <div className="dd-deals-grid">
            {/* Left 2 side deals */}
            <div className="dd-deals-col">
              {FLASH_DEALS.sideDeals.slice(0, 2).map((deal) => {
                const [h, m, s] = formatCountdown(deal.secondsLeft - elapsed);
                const qty = dealQuantities[deal.id] || 1;
                return (
                  <article key={deal.id} className="dd-deal-card dd-reveal">
                    <span className="dd-deal-badge">{deal.discount}</span>

                    <div className="dd-deal-card__row">
                      <div className="dd-deal-card__thumb">
                        <img src={deal.image} alt={deal.name} loading="lazy" />
                      </div>

                      <div className="dd-deal-card__info">
                        <div className="dd-deal-card__top">
                          <span className="dd-deal-card__heart">♡</span>
                          <span className="dd-deal-card__rating">
                            <Star size={12} fill="#F6CF46" color="#F6CF46" />
                            {deal.rating}
                          </span>
                        </div>

                        <h3 className="dd-deal-card__name">{deal.name}</h3>
                        <div className="dd-deal-card__prices">
                          <strong>${deal.price.toFixed(2)}</strong>
                          <span>${deal.oldPrice.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>

                    <div className="dd-deal-card__bottom">
                      <div className="dd-timer" aria-label="Time remaining">
                        <span>{h}</span>:<span>{m}</span>:<span>{s}</span>
                      </div>

                      <div className="dd-stepper">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() => changeDealQty(deal.id, -1)}
                        >
                          <Minus size={13} />
                        </button>
                        <span>{qty}</span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() => changeDealQty(deal.id, 1)}
                        >
                          <Plus size={13} />
                        </button>
                      </div>

                      <button
                        type="button"
                        className="dd-btn dd-btn--green dd-deal-card__add"
                        onClick={() => addToCart(deal, qty)}
                      >
                        Add to cart
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Center Featured Deal */}
            <article className="dd-deal-card dd-deal-featured dd-reveal">
              <span className="dd-deal-badge">{FLASH_DEALS.featured.discount}</span>
              <button
                type="button"
                className={`dd-wish-btn ${
                  wishlist.includes(FLASH_DEALS.featured.id) ? 'dd-wish-btn--active' : ''
                }`}
                aria-label="Toggle wishlist"
                onClick={() => toggleWishlist(FLASH_DEALS.featured.id)}
              >
                <Heart
                  size={17}
                  fill={
                    wishlist.includes(FLASH_DEALS.featured.id) ? '#EA542E' : 'none'
                  }
                />
              </button>

              <div className="dd-deal-featured__media">
                <img
                  src={FLASH_DEALS.featured.image}
                  alt={FLASH_DEALS.featured.name}
                />
              </div>

              <div className="dd-deal-featured__meta">
                <div className="dd-timer dd-timer--lg">
                  <span>{fH}</span>:<span>{fM}</span>:<span>{fS}</span>
                </div>
                <div className="dd-deal-card__rating">
                  <Star size={14} fill="#F6CF46" color="#F6CF46" />
                  <span>{FLASH_DEALS.featured.rating}</span>
                </div>
              </div>

              <h3 className="dd-deal-featured__title">
                {FLASH_DEALS.featured.name}
              </h3>

              <div className="dd-deal-card__prices dd-deal-card__prices--lg">
                <strong>${FLASH_DEALS.featured.price.toFixed(2)}</strong>
                <span>${FLASH_DEALS.featured.oldPrice.toFixed(2)}</span>
              </div>

              <p className="dd-deal-featured__desc">
                {FLASH_DEALS.featured.description}
              </p>

              <div className="dd-deal-featured__actions">
                <div className="dd-stepper">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => changeDealQty(FLASH_DEALS.featured.id, -1)}
                  >
                    <Minus size={14} />
                  </button>
                  <span>{dealQuantities[FLASH_DEALS.featured.id] || 1}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => changeDealQty(FLASH_DEALS.featured.id, 1)}
                  >
                    <Plus size={14} />
                  </button>
                </div>

                <button
                  type="button"
                  className="dd-btn dd-btn--green dd-deal-featured__add"
                  onClick={() =>
                    addToCart(
                      FLASH_DEALS.featured,
                      dealQuantities[FLASH_DEALS.featured.id] || 1
                    )
                  }
                >
                  Add to cart
                </button>
              </div>
            </article>

            {/* Right 2 side deals */}
            <div className="dd-deals-col">
              {FLASH_DEALS.sideDeals.slice(2, 4).map((deal) => {
                const [h, m, s] = formatCountdown(deal.secondsLeft - elapsed);
                const qty = dealQuantities[deal.id] || 1;
                return (
                  <article key={deal.id} className="dd-deal-card dd-reveal">
                    <span className="dd-deal-badge">{deal.discount}</span>

                    <div className="dd-deal-card__row">
                      <div className="dd-deal-card__thumb">
                        <img src={deal.image} alt={deal.name} loading="lazy" />
                      </div>

                      <div className="dd-deal-card__info">
                        <div className="dd-deal-card__top">
                          <span className="dd-deal-card__heart">♡</span>
                          <span className="dd-deal-card__rating">
                            <Star size={12} fill="#F6CF46" color="#F6CF46" />
                            {deal.rating}
                          </span>
                        </div>

                        <h3 className="dd-deal-card__name">{deal.name}</h3>
                        <div className="dd-deal-card__prices">
                          <strong>${deal.price.toFixed(2)}</strong>
                          <span>${deal.oldPrice.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>

                    <div className="dd-deal-card__bottom">
                      <div className="dd-timer" aria-label="Time remaining">
                        <span>{h}</span>:<span>{m}</span>:<span>{s}</span>
                      </div>

                      <div className="dd-stepper">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() => changeDealQty(deal.id, -1)}
                        >
                          <Minus size={13} />
                        </button>
                        <span>{qty}</span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() => changeDealQty(deal.id, 1)}
                        >
                          <Plus size={13} />
                        </button>
                      </div>

                      <button
                        type="button"
                        className="dd-btn dd-btn--green dd-deal-card__add"
                        onClick={() => addToCart(deal, qty)}
                      >
                        Add to cart
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
