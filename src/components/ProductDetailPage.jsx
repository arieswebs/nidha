import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { formatPrice, FREE_SHIPPING_THRESHOLD, FRAGRANCE_MAP, FRAGRANCES } from "../data/fragrances.js";

export default function ProductDetailPage({ onAddToBag }) {
  const { productId } = useParams();
  const product = FRAGRANCE_MAP[productId];

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedSizeId, setSelectedSizeId] = useState("50ml");
  const [qty, setQty] = useState(1);
  const [openAccordion, setOpenAccordion] = useState("story");

  useEffect(() => {
    setActiveImageIdx(0);
    setSelectedSizeId("50ml");
    setQty(1);
    setOpenAccordion("story");
    window.scrollTo({ top: 0, behavior: "instant" });
    if (product) {
      document.title = `${product.name} — nidha Perfumes`;
    }
    return () => {
      document.title = "nidha — Eau de Parfum | The Signature Collection";
    };
  }, [productId, product]);

  if (!product) {
    return <Navigate to="/" replace />;
  }

  const gallery = product.gallery?.length
    ? product.gallery
    : [{ src: product.image, alt: product.alt, label: "Studio view" }];
  const currentImage = gallery[activeImageIdx] || gallery[0];
  const selectedSize = product.sizes.find((s) => s.id === selectedSizeId) || product.sizes[0];
  const related = FRAGRANCES.filter((item) => item.id !== product.id);

  const accordions = [
    {
      id: "story",
      title: "The olfactory story",
      content: product.story.map((paragraph, i) => <p key={i}>{paragraph}</p>)
    },
    {
      id: "ritual",
      title: "How to wear",
      content: <p>{product.ritual}</p>
    },
    {
      id: "ingredients",
      title: "Ingredients & craft",
      content: <p>{product.ingredients}</p>
    },
    {
      id: "shipping",
      title: "Shipping & returns",
      content: (
        <p>
          Orders ship within 1–2 business days across India with complimentary standard shipping over{" "}
          {formatPrice(FREE_SHIPPING_THRESHOLD)}. Every bottle arrives with a matching sample vial so
          you can try the scent on skin before opening the seal. Unopened bottles may be returned
          within 30 days.
        </p>
      )
    }
  ];

  return (
    <div className="pdp">
      {/* Breadcrumb */}
      <nav className="pdp-breadcrumb" aria-label="Breadcrumb">
        <div className="container">
          <ol>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link to="/#collection">Fragrances</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">{product.name}</li>
          </ol>
        </div>
      </nav>

      {/* Main Product Hero */}
      <section className="pdp-hero container" aria-labelledby="pdp-title">
        <div className="pdp-gallery">
          <div className="pdp-main-frame">
            <img src={currentImage.src} alt={currentImage.alt} />
            <span className="pdp-edition-badge">
              {product.edition} <span className="badge-sep">·</span> {product.family}
            </span>
          </div>

          {gallery.length > 1 && (
            <div className="pdp-thumbs" role="tablist" aria-label="Product views">
              {gallery.map((media, idx) => (
                <button
                  key={media.src}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeImageIdx}
                  className={`pdp-thumb${idx === activeImageIdx ? " is-active" : ""}`}
                  onClick={() => setActiveImageIdx(idx)}
                >
                  <img src={media.src} alt={media.label} />
                  <span className="pdp-thumb-label">{media.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="pdp-info">
          <p className="eyebrow">
            {product.edition} <span className="sep">/</span> {product.family}
          </p>

          <div className="pdp-title-row">
            <h1 id="pdp-title" className="pdp-title">
              {product.name}
            </h1>
            <span className="pdp-price">{formatPrice(selectedSize.price)}</span>
          </div>

          <p className="pdp-tagline">{product.tagline}</p>
          <p className="pdp-description">{product.description}</p>

          {/* Size Selector */}
          <div className="pdp-size-group">
            <div className="pdp-label-row">
              <span className="pdp-field-label">Select size</span>
              <span className="pdp-field-meta">Eau de Parfum · 20%</span>
            </div>
            <div className="pdp-sizes" role="radiogroup" aria-label="Bottle size">
              {product.sizes.map((size) => {
                const isSelected = size.id === selectedSizeId;
                return (
                  <button
                    key={size.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    className={`pdp-size-card${isSelected ? " is-selected" : ""}`}
                    onClick={() => setSelectedSizeId(size.id)}
                  >
                    <span className="pdp-size-top">
                      <strong>{size.label}</strong>
                      <span>{formatPrice(size.price)}</span>
                    </span>
                    <span className="pdp-size-caption">{size.caption}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity + Add to Bag */}
          <div className="pdp-buy-row">
            <div className="qty-control pdp-qty" aria-label="Quantity">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQty((prev) => Math.max(1, prev - 1))}
              >
                −
              </button>
              <span>{qty}</span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQty((prev) => Math.min(10, prev + 1))}
              >
                +
              </button>
            </div>
            <button
              type="button"
              className="btn-solid-plum pdp-add-btn"
              onClick={() => onAddToBag(product.id, selectedSize.id, qty, true)}
            >
              <span>ADD TO BAG — {formatPrice(selectedSize.price * qty)}</span>
              <span className="arrow" aria-hidden="true">
                ↗
              </span>
            </button>
          </div>

          {/* Trust Row */}
          <ul className="pdp-trust-row">
            <li>Complimentary sample vial</li>
            <li>Free shipping over {formatPrice(FREE_SHIPPING_THRESHOLD)}</li>
            <li>30-day returns</li>
          </ul>

          {/* Accordions */}
          <div className="pdp-accordions">
            {accordions.map((item) => {
              const isOpen = openAccordion === item.id;
              return (
                <div className={`pdp-accordion${isOpen ? " is-open" : ""}`} key={item.id}>
                  <button
                    type="button"
                    className="pdp-accordion-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenAccordion(isOpen ? null : item.id)}
                  >
                    <span>{item.title}</span>
                    <span className="pdp-accordion-icon" aria-hidden="true">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && <div className="pdp-accordion-panel">{item.content}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Olfactory Pyramid & Character */}
      <section className="pdp-notes-band" aria-labelledby="pdp-notes-heading">
        <div className="container pdp-notes-grid">
          <div className="pdp-pyramid-col">
            <p className="eyebrow">OLFACTORY ARCHITECTURE</p>
            <h2 id="pdp-notes-heading" className="section-title">
              How it <em>unfolds.</em>
            </h2>

            <ol className="pdp-pyramid-list">
              {Object.entries(product.notes).map(([layer, notes]) => (
                <li className="pdp-pyramid-row" key={layer}>
                  <div className="pdp-pyramid-meta">
                    <span className="pdp-layer-name">{layer}</span>
                    <span className="pdp-layer-time">{product.noteTimings[layer]}</span>
                  </div>
                  <p className="pdp-layer-notes">{notes}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="pdp-profile-col">
            <p className="eyebrow">CHARACTER &amp; WEAR</p>
            <div className="pdp-meters">
              {product.intensity.map((meter) => (
                <div className="pdp-meter" key={meter.label}>
                  <div className="pdp-meter-head">
                    <span>{meter.label}</span>
                    <span>{meter.score.toFixed(1)} / 5</span>
                  </div>
                  <div className="pdp-meter-track" aria-hidden="true">
                    <div
                      className="pdp-meter-fill"
                      style={{ width: `${(meter.score / 5) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <dl className="pdp-specs-grid">
              <div>
                <dt>LONGEVITY</dt>
                <dd>{product.longevity}</dd>
              </div>
              <div>
                <dt>SILLAGE</dt>
                <dd>{product.sillage}</dd>
              </div>
              <div>
                <dt>SEASON</dt>
                <dd>{product.season}</dd>
              </div>
              <div>
                <dt>MOOD</dt>
                <dd>{product.mood}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Atmospheric Plum Quote Band */}
      <section className="pdp-quote-band">
        <div className="hero-ambient" aria-hidden="true" />
        <div className="container pdp-quote-inner">
          <p className="eyebrow eyebrow-light">
            {product.edition} <span className="sep">/</span> {product.name.toUpperCase()}
          </p>
          <blockquote className="pdp-quote">“{product.quote}”</blockquote>
          <span className="pdp-quote-meta">
            EAU DE PARFUM <span className="sep">/</span> 20% CONCENTRATION{" "}
            <span className="sep">/</span> SMALL BATCH
          </span>
        </div>
      </section>

      {/* Complete the Collection */}
      <section className="pdp-related" aria-labelledby="pdp-related-heading">
        <div className="container">
          <div className="collection-header">
            <div>
              <p className="eyebrow">COMPLETE THE COLLECTION</p>
              <h2 id="pdp-related-heading" className="section-title">
                Explore the <em>other two.</em>
              </h2>
            </div>
            <Link to="/#collection" className="text-link-cta">
              <span>ALL FRAGRANCES</span>
              <span className="arrow" aria-hidden="true">
                ↗
              </span>
            </Link>
          </div>

          <div className="pdp-related-grid">
            {related.map((item) => (
              <Link
                to={`/fragrances/${item.id}`}
                className="product-card pdp-related-card"
                key={item.id}
              >
                <div className="product-image-wrap">
                  <div className="product-image-btn">
                    <img src={item.image} alt={item.alt} loading="lazy" />
                  </div>
                </div>
                <div className="product-meta">
                  <p className="product-family">
                    {item.family} <span className="sep">/</span> {item.size}
                  </p>
                  <div className="product-title-row">
                    <h3 className="product-name">{item.name}</h3>
                    <span className="product-price">{formatPrice(item.price)}</span>
                  </div>
                  <p className="product-notes">{item.shortNotes}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
