import { useRef } from "react";

export default function Hero({ onInspectFeatured }) {
  const mediaRef = useRef(null);

  function handleKeyDown(e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onInspectFeatured();
    }
  }

  function handleMouseMove(e) {
    if (!mediaRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = mediaRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mediaRef.current.style.setProperty("--mx", x.toFixed(3));
    mediaRef.current.style.setProperty("--my", y.toFixed(3));
  }

  function handleMouseLeave() {
    if (!mediaRef.current) return;
    mediaRef.current.style.setProperty("--mx", "0");
    mediaRef.current.style.setProperty("--my", "0");
  }

  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero-ambient" aria-hidden="true" />
      <div className="hero-grain" aria-hidden="true" />

      <div className="hero-inner container">
        <div className="hero-copy">
          <div className="eyebrow eyebrow-light eyebrow-ruled hero-anim hero-anim-1">
            <span className="eyebrow-rule" aria-hidden="true" />
            <span>
              01 <span className="sep">/</span> THE SIGNATURE COLLECTION
            </span>
          </div>

          <h1 id="hero-heading" className="hero-title hero-anim hero-anim-2">
            Let your scent
            <br />
            <em>linger.</em>
          </h1>

          <p className="hero-subtitle hero-anim hero-anim-3">
            From bright bergamot to soft amber, find an eau de parfum you’ll want to wear on repeat.
          </p>

          <div className="hero-cta-row hero-anim hero-anim-4">
            <a href="#collection" className="btn-champagne">
              <span>SHOP THE COLLECTION</span>
              <span className="arrow" aria-hidden="true">
                ↗
              </span>
            </a>

            <button
              type="button"
              className="hero-secondary-link"
              onClick={onInspectFeatured}
            >
              <span className="hero-dot" aria-hidden="true" />
              <span>DISCOVER NO. 01</span>
            </button>
          </div>

          <dl className="hero-metrics hero-anim hero-anim-5" aria-label="Fragrance highlights">
            <div>
              <dt>20%</dt>
              <dd>Concentration</dd>
            </div>
            <div>
              <dt>8–10h</dt>
              <dd>Skin wear</dd>
            </div>
            <div>
              <dt>50 ml</dt>
              <dd>Small-batch glass</dd>
            </div>
          </dl>
        </div>

        <figure
          className="hero-media hero-anim hero-anim-media"
          ref={mediaRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <div className="hero-frame-stage">
            <div className="hero-frame-offset" aria-hidden="true" />
            <div
              className="hero-image-frame"
              role="button"
              tabIndex={0}
              aria-label="Inspect Amber Nocturne Eau de Parfum"
              onClick={onInspectFeatured}
              onKeyDown={handleKeyDown}
            >
              <img
                src="/assets/hero-amber.jpg"
                alt="Amber Nocturne 50 ml eau de parfum bottle on dark volcanic stone with glowing amber resin and deep crimson silk"
                fetchPriority="high"
              />
              <span className="hero-badge" aria-hidden="true">
                NO. 01 <span className="badge-sep">·</span> AMBER WOODY
              </span>
              <span className="hero-inspect-hint" aria-hidden="true">
                Inspect notes ↗
              </span>
            </div>
          </div>

          <figcaption className="hero-caption">
            <div className="hero-caption-left">
              <span className="hero-caption-name">Amber Nocturne</span>
              <span className="hero-caption-notes">Amber resin · Vanilla · Sandalwood</span>
            </div>
            <span className="hero-caption-meta">
              EAU DE PARFUM <span className="sep">/</span> 50 ML
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
