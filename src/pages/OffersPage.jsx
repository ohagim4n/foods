import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { Check, Copy, Flame, Plus, Star } from 'lucide-react';
import { COUPON_CODES, EXTRA_OFFERS_DEAL, FLASH_DEALS } from '../data/delishDropData';
import { useCart } from '../context/CartContext';
import { attachHoverLift, createSmoothReveal } from '../utils/smoothAnimations';

export default function OffersPage() {
  const [copiedCode, setCopiedCode] = useState(null);
  const pageRef = useRef(null);
  const { addToCart } = useCart();

  const allDeals = [
    FLASH_DEALS.featured,
    ...FLASH_DEALS.sideDeals,
    EXTRA_OFFERS_DEAL,
  ];

  const handleCopy = (code) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    setCopiedCode(code);
    window.setTimeout(() => setCopiedCode(null), 2000);
  };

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
      const cards = gsap.utils.toArray('.dd-coupon-card, .dd-pick-card');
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
          <span className="dd-pill-badge">Hot Offers & Flash Deals</span>
          <h1 className="dd-page-banner__title">Save Up to 80% Today</h1>
          <p className="dd-page-banner__sub">
            Grab our limited-time kitchen flash drops or apply a DelishDrop coupon
            code inside your cart for instant savings.
          </p>
        </div>
      </section>

      <section className="dd-section">
        <div className="container">
          <h2 className="dd-section-heading dd-section-heading--center dd-reveal">
            Promo Coupon Codes
          </h2>

          <div className="dd-coupons-grid">
            {COUPON_CODES.map((coupon) => (
              <article
                key={coupon.code}
                className={`dd-coupon-card dd-coupon-card--${coupon.tone} dd-reveal`}
              >
                <span className="dd-coupon-card__expiry">{coupon.expiry}</span>
                <h3>{coupon.title}</h3>
                <p>{coupon.desc}</p>

                <div className="dd-coupon-card__row">
                  <code className="dd-coupon-code">{coupon.code}</code>
                  <button
                    type="button"
                    className="dd-btn dd-btn--white"
                    onClick={() => handleCopy(coupon.code)}
                  >
                    {copiedCode === coupon.code ? (
                      <>
                        <Check size={15} />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={15} />
                        <span>Copy Code</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="dd-section dd-section--surface">
        <div className="container">
          <div className="dd-offers-head dd-reveal">
            <h2 className="dd-section-heading">
              <Flame size={28} color="#EA542E" style={{ display: 'inline', verticalAlign: '-4px', marginRight: '8px' }} />
              Live Flash Deals
            </h2>
            <Link to="/cart" className="dd-btn dd-btn--green">
              Go to Cart
            </Link>
          </div>

          <div className="dd-picks-grid">
            {allDeals.map((deal) => (
              <article key={deal.id} className="dd-pick-card dd-reveal">
                <span className="dd-deal-badge" style={{ left: '1rem', top: '1rem' }}>
                  {deal.discount}
                </span>

                <div className="dd-pick-card__rating">
                  <Star size={14} fill="#F6CF46" color="#F6CF46" />
                  <span>{deal.rating}</span>
                </div>

                <div className="dd-pick-card__media">
                  <img src={deal.image} alt={deal.name} loading="lazy" />
                </div>

                <div className="dd-pick-card__body">
                  <h3 className="dd-pick-card__title">{deal.name}</h3>
                  <p className="dd-pick-card__sub">{deal.category}</p>

                  <div className="dd-pick-card__footer" style={{ marginTop: '1rem' }}>
                    <div className="dd-deal-card__prices">
                      <strong>${deal.price.toFixed(2)}</strong>
                      <span>${deal.oldPrice.toFixed(2)}</span>
                    </div>
                    <button
                      type="button"
                      className="dd-plus-btn"
                      aria-label={`Add ${deal.name} to cart`}
                      onClick={() => addToCart(deal, 1)}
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
    </div>
  );
}
