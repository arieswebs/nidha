import { SCENT_FAMILIES } from "../data/fragrances.js";

export default function FamilyStrip({ activeFilter, onSelectFamily }) {
  return (
    <section className="family-strip" aria-label="Fragrance families">
      <div className="container family-strip-inner">
        {SCENT_FAMILIES.map((family) => (
          <button
            key={family.num}
            type="button"
            className={`family-item${activeFilter === family.filterId ? " is-active" : ""}`}
            onClick={() => onSelectFamily(family.filterId)}
          >
            <span className="family-num">{family.num}</span>
            <span className="family-label">{family.label}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
