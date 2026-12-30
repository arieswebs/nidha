import { useEffect, useRef, useState } from "react";
import { formatPrice, FREE_SHIPPING_THRESHOLD, parseBagKey } from "../data/fragrances.js";

export default function BagDrawer({
  isOpen,
  bag,
  subtotal,
  itemCount,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onExplore
}) {
  const closeBtnRef = useRef(null);
  const [checkoutMessage, setCheckoutMessage] = useState("");

  useEffect(() => {
    if (isOpen) {
      setCheckoutMessage("");
      closeBtnRef.current?.focus();
    }
  }, [isOpen]);

  const entries = Object.entries(bag)
    .map(([key, qty]) => {
      const parsed = parseBagKey(key);
      return parsed && qty > 0 ? { key, qty, ...parsed } : null;
    })
    .filter(Boolean);

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  let meterText = `Complimentary shipping on orders over ${formatPrice(FREE_SHIPPING_THRESHOLD)}.`;
  if (subtotal >= FREE_SHIPPING_THRESHOLD) {
    meterText = "You’ve unlocked complimentary standard shipping.";
  } else if (subtotal > 0) {
    meterText = `Add ${formatPrice(remaining)} more for complimentary shipping.`;
  }

  function handleCheckout() {
    if (itemCount === 0) return;
    setCheckoutMessage(
      `Demo checkout ready — ${itemCount} item${itemCount > 1 ? "s" : ""} totaling ${formatPrice(subtotal)}.`
    );
  }

  return (
    <aside
      className={`bag-drawer${isOpen ? " is-open" : ""}`}
      id="bagDrawer"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bagDrawerTitle"
      aria-hidden={!isOpen}
    >
      <div className="drawer-header">
        <div>
          <p className="eyebrow">YOUR SELECTION</p>
          <h2 id="bagDrawerTitle" className="drawer-title">
            Shopping <em>bag.</em>
          </h2>
        </div>
        <button
          ref={closeBtnRef}
          type="button"
          className="icon-close"
          aria-label="Close shopping bag"
          onClick={onClose}
        >
          ×
        </button>
      </div>

      <div className="shipping-meter">
        <p>{meterText}</p>
        <div className="meter-track" aria-hidden="true">
          <div className="meter-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="drawer-body">
        {entries.length === 0 ? (
          <div className="bag-empty">
            <p className="bag-empty-title">Your bag is empty.</p>
            <p className="bag-empty-sub">
              Explore the three eau de parfums in the Signature Collection.
            </p>
            <button type="button" className="text-link-cta" onClick={onExplore}>
              <span>EXPLORE FRAGRANCES</span>
              <span className="arrow" aria-hidden="true">
                ↗
              </span>
            </button>
          </div>
        ) : (
          entries.map(({ key, qty, product, size }) => (
            <div className="bag-item" key={key}>
              <img src={product.image} alt={product.alt} />
              <div>
                <div className="bag-item-top">
                  <h3 className="bag-item-name">{product.name}</h3>
                  <span className="bag-item-price">{formatPrice(size.price * qty)}</span>
                </div>
                <p className="bag-item-meta">Eau de Parfum · {size.label}</p>
                <div className="bag-item-controls">
                  <div className="qty-control qty-control-sm">
                    <button
                      type="button"
                      aria-label={`Decrease quantity of ${product.name} ${size.label}`}
                      onClick={() => onUpdateQty(key, -1)}
                    >
                      −
                    </button>
                    <span>{qty}</span>
                    <button
                      type="button"
                      aria-label={`Increase quantity of ${product.name} ${size.label}`}
                      onClick={() => onUpdateQty(key, 1)}
                    >
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    className="remove-btn"
                    onClick={() => onRemoveItem(key)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="drawer-footer">
        <div className="subtotal-row">
          <span>Subtotal</span>
          <span id="bagSubtotal">{formatPrice(subtotal)}</span>
        </div>
        <p className="drawer-note">Inclusive of all taxes. Shipping calculated at checkout.</p>
        <button
          type="button"
          className="btn-solid-plum btn-full"
          disabled={entries.length === 0}
          style={{ opacity: entries.length === 0 ? 0.5 : 1 }}
          onClick={handleCheckout}
        >
          <span>PROCEED TO CHECKOUT</span>
          <span className="arrow" aria-hidden="true">
            ↗
          </span>
        </button>
        <p className="checkout-message" aria-live="polite">
          {checkoutMessage}
        </p>
      </div>
    </aside>
  );
}
