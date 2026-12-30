import { useRef, useState } from "react";

export default function Newsletter({ onSubscribe }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // "idle" | "success" | "error"
  const [message, setMessage] = useState("You can unsubscribe at any time.");
  const inputRef = useRef(null);

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = email.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);

    if (!isValid) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      inputRef.current?.focus();
      return;
    }

    setStatus("success");
    setMessage("Thank you — you’re on the scent trail.");
    setEmail("");
    onSubscribe?.();
  }

  return (
    <section className="newsletter" id="newsletter" aria-labelledby="newsletter-heading">
      <div className="container newsletter-inner reveal">
        <div className="newsletter-copy">
          <p className="eyebrow">LETTERS FROM NIDHA</p>
          <h2 id="newsletter-heading" className="section-title">
            On the <em>scent trail.</em>
          </h2>
          <p className="section-subtitle">
            Be first to hear about new fragrances and seasonal releases.
          </p>
        </div>

        <div className="newsletter-form-wrap">
          <form className="newsletter-form" onSubmit={handleSubmit} noValidate>
            <label htmlFor="newsletterEmail" className="sr-only">
              Email address
            </label>
            <input
              ref={inputRef}
              type="email"
              id="newsletterEmail"
              name="email"
              placeholder="Email address"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="btn-solid-plum">
              <span>SUBSCRIBE</span>
              <span className="arrow" aria-hidden="true">
                ↗
              </span>
            </button>
          </form>
          <p
            className={`newsletter-note${status === "success" ? " is-success" : ""}${
              status === "error" ? " is-error" : ""
            }`}
            aria-live="polite"
          >
            {message}
          </p>
        </div>
      </div>
    </section>
  );
}
