import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Minus, Plus, ShoppingBag, Tag, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

const PROMO_RATES = {
  DELISH40: 0.4,
  PIZZA50: 0.5,
  BURGER30: 0.3,
};

export default function CartPage() {
  const { items, subtotal, updateQuantity, removeFromCart, clearCart } = useCart();
  const [promoInput, setPromoInput] = useState('');
  const [appliedCode, setAppliedCode] = useState(null);
  const [promoError, setPromoError] = useState('');
  const [orderPlaced, setOrderPlaced] = useState(false);

  const discountRate = appliedCode ? PROMO_RATES[appliedCode] || 0 : 0;
  const discountAmount = subtotal * discountRate;
  const deliveryFee = items.length > 0 ? 2.99 : 0;
  const grandTotal = Math.max(0, subtotal - discountAmount + deliveryFee);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (PROMO_RATES[code]) {
      setAppliedCode(code);
      setPromoError('');
    } else {
      setPromoError('Try DELISH40, PIZZA50, or BURGER30');
    }
  };

  const handleCheckout = () => {
    setOrderPlaced(true);
    clearCart();
    setAppliedCode(null);
  };

  return (
    <div>
      <section className="dd-page-banner">
        <div className="container">
          <span className="dd-pill-badge">Your Order Bag</span>
          <h1 className="dd-page-banner__title">DelishDrop Cart</h1>
          <p className="dd-page-banner__sub">
            Review your fresh picks, apply a flash promo code, and place your frontend
            order preview.
          </p>
        </div>
      </section>

      <section className="dd-section dd-section--surface">
        <div className="container">
          {orderPlaced ? (
            <div className="dd-empty-box">
              <CheckCircle2 size={46} color="#0E4D36" style={{ marginInline: 'auto' }} />
              <h2>Order Preview Confirmed!</h2>
              <p>
                Your delicious order has been confirmed locally (frontend demo). Kitchen
                prep time: ~18 minutes.
              </p>
              <Link to="/menu" className="dd-btn dd-btn--green">
                Order More Food
              </Link>
            </div>
          ) : items.length === 0 ? (
            <div className="dd-empty-box">
              <ShoppingBag size={44} color="#0E4D36" style={{ marginInline: 'auto' }} />
              <h2>Your Cart Is Empty</h2>
              <p>Explore our top picks, burgers, pizzas, and flash deals to get started.</p>
              <Link to="/menu" className="dd-btn dd-btn--green">
                Browse Menu
              </Link>
            </div>
          ) : (
            <div className="dd-cart-grid">
              <div className="dd-cart-list">
                {items.map((item) => (
                  <article key={item.id} className="dd-cart-item">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="dd-cart-item__img"
                    />

                    <div className="dd-cart-item__info">
                      <span className="dd-cart-item__cat">{item.category}</span>
                      <h3>{item.name}</h3>
                      <strong className="dd-cart-item__price">
                        ${(item.price * item.quantity).toFixed(2)}
                      </strong>
                    </div>

                    <div className="dd-cart-item__controls">
                      <div className="dd-stepper">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() => updateQuantity(item.id, -1)}
                        >
                          <Minus size={14} />
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() => updateQuantity(item.id, 1)}
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      <button
                        type="button"
                        className="dd-cart-remove"
                        aria-label={`Remove ${item.name}`}
                        onClick={() => removeFromCart(item.id)}
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </article>
                ))}
              </div>

              <aside className="dd-cart-summary">
                <h3>Order Summary</h3>

                <form onSubmit={handleApplyPromo} className="dd-promo-form">
                  <div className="dd-promo-input-wrap">
                    <Tag size={15} />
                    <input
                      type="text"
                      placeholder="Promo code (e.g. DELISH40)"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                    />
                  </div>
                  <button type="submit" className="dd-btn dd-btn--green">
                    Apply
                  </button>
                </form>

                {promoError && <p className="dd-promo-err">{promoError}</p>}
                {appliedCode && (
                  <p className="dd-promo-ok">
                    Code <strong>{appliedCode}</strong> applied!
                  </p>
                )}

                <div className="dd-summary-rows">
                  <div>
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="dd-summary-discount">
                      <span>Discount ({appliedCode})</span>
                      <span>-${discountAmount.toFixed(2)}</span>
                    </div>
                  )}
                  <div>
                    <span>Express Delivery</span>
                    <span>${deliveryFee.toFixed(2)}</span>
                  </div>
                  <div className="dd-summary-total">
                    <strong>Total</strong>
                    <strong>${grandTotal.toFixed(2)}</strong>
                  </div>
                </div>

                <button
                  type="button"
                  className="dd-btn dd-btn--yellow"
                  style={{ width: '100%' }}
                  onClick={handleCheckout}
                >
                  Place Order Preview
                </button>
              </aside>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
