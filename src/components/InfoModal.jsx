import { useEffect, useRef } from "react";
import { INFO_CONTENT } from "../data/fragrances.js";

export default function InfoModal({ infoKey, onClose }) {
  const closeBtnRef = useRef(null);
  const entry = infoKey ? INFO_CONTENT[infoKey] : null;
  const isOpen = Boolean(entry);

  useEffect(() => {
    if (entry) {
      closeBtnRef.current?.focus();
    }
  }, [entry]);

  function handleBackdropClick(e) {
    if (e.target === e.currentTarget) {
      onClose();
    }
  }

  return (
    <div
      className={`modal${isOpen ? " is-open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="infoModalTitle"
      aria-hidden={!isOpen}
      onClick={handleBackdropClick}
    >
      <div className="modal-card modal-info-card">
        <button
          ref={closeBtnRef}
          type="button"
          className="icon-close modal-close"
          aria-label="Close dialog"
          onClick={onClose}
        >
          ×
        </button>

        {entry && (
          <>
            <p className="eyebrow">{entry.eyebrow}</p>
            <h2 id="infoModalTitle" className="section-title">
              {entry.titleBefore}
              <em>{entry.titleEm}</em>
            </h2>
            <div className="info-modal-content">
              {entry.paragraphs.map((p, idx) => (
                <p key={idx}>
                  {p.lead && <strong>{p.lead}</strong>}
                  {p.text}
                  {p.secondLead && (
                    <>
                      <br />
                      <strong>{p.secondLead}</strong>
                      {p.secondText}
                    </>
                  )}
                </p>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
