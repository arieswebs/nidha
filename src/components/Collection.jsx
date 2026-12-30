import { Link } from "react-router-dom";
import { formatPrice, FRAGRANCES } from "../data/fragrances.js";

export default function Collection({ activeFilter, onViewAll, onQuickAdd }) {
  return (
    <section className="collection" id="collection" aria-labelledby="collection-heading">
      <div className="container">
        <div className="collection-header reveal">
          <div className="collection-heading-group">
            <p className="eyebrow">THE NIDHA COLLECTION</p>
            <h2 id="collection-heading" className="section-title">
              Find your <em>signature.</em>
            </h2>
            <p className="section-subtitle">
              Three eau de parfums, each with a different character.
            </p>
          </div>
          <button type="button" className="text-link-cta" onClick={onViewAll}>
            <span>VIEW ALL FRAGRANCES</span>
            <span className="arrow" aria-hidden="true">
              ↗
            </span>
          </button>
        </div>

        <div className="product-grid" id="productGrid">
          {FRAGRANCES.map((product) => {
            const isHighlighted = activeFilter && activeFilter === product.id;
            const isDimmed = activeFilter && activeFilter !== product.id;

            return (
              <article
                key={product.id}
                className={`product-card reveal${isHighlighted ? " is-highlighted" : ""}${
                  isDimmed ? " is-dimmed" : ""
                }`}
              >
                <div className="product-image-wrap">
                  <Link
                    to={`/fragrances/${product.id}`}
                    className="product-image-btn"
                    aria-label={`View ${product.name} product page`}
                  >
                    <img src={product.image} alt={product.alt} loading="lazy" />
                  </Link>
                  <button
                    type="button"
                    className="quick-add-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      onQuickAdd(product.id);
                    }}
                  >
                    Quick add &nbsp;+
                  </button>
                </div>

                <div className="product-meta">
                  <p className="product-family">
                    {product.family} <span className="sep">/</span> {product.size}
                  </p>
                  <div className="product-title-row">
                    <h3 className="product-name">
                      <Link
                        to={`/fragrances/${product.id}`}
                        className="product-name-btn"
                      >
                        {product.name}
                      </Link>
                    </h3>
                    <span className="product-price">{formatPrice(product.price)}</span>
                  </div>
                  <p className="product-notes">{product.shortNotes}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
