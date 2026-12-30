export default function Philosophy({ onOpenStory }) {
  return (
    <section className="philosophy" id="philosophy" aria-labelledby="philosophy-heading">
      <div className="philosophy-media reveal">
        <img
          src="/assets/philosophy-rose.jpg"
          alt="A blooming dusty pink damask rose with fallen petals and glowing amber resin crystals on dark silk satin"
          loading="lazy"
        />
      </div>
      <div className="philosophy-panel reveal">
        <div className="philosophy-copy">
          <p className="eyebrow">THE NIDHA PHILOSOPHY</p>
          <h2 id="philosophy-heading" className="philosophy-title">
            Made to be worn.
            <br />
            <em>Meant to be remembered.</em>
          </h2>
          <p className="philosophy-text">
            We love the way a fragrance changes on skin: the brightness of the first spray, the
            quieter notes that emerge, and what’s still there at the end of the day.
          </p>
          <button type="button" className="text-link-cta" onClick={onOpenStory}>
            <span>MORE ABOUT NIDHA</span>
            <span className="arrow" aria-hidden="true">
              ↗
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
