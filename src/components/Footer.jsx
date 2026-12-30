import { Link } from "react-router-dom";

export default function Footer({ onOpenInfo }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Link to="/" className="brand-logo brand-logo-light" aria-label="nidha Perfumes">
              <span className="brand-wordmark">nidha</span>
              <span className="brand-sub">PERFUMES</span>
            </Link>
            <p className="footer-tagline">Eau de parfum, worn your way.</p>
          </div>

          <div className="footer-columns">
            <div className="footer-col">
              <h3 className="footer-heading">EXPLORE</h3>
              <ul>
                <li>
                  <Link to="/#collection">Shop fragrances</Link>
                </li>
                <li>
                  <Link to="/#philosophy">Our story</Link>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h3 className="footer-heading">CUSTOMER CARE</h3>
              <ul>
                <li>
                  <button
                    type="button"
                    className="footer-link-btn"
                    onClick={() => onOpenInfo("contact")}
                  >
                    Contact
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className="footer-link-btn"
                    onClick={() => onOpenInfo("shipping")}
                  >
                    Shipping &amp; returns
                  </button>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h3 className="footer-heading">FOLLOW</h3>
              <ul>
                <li>
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                    Instagram{" "}
                    <span className="arrow-inline" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                </li>
                <li>
                  <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer">
                    Pinterest{" "}
                    <span className="arrow-inline" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© Nidha Perfumes</p>
          <div className="footer-legal">
            <button
              type="button"
              className="footer-link-btn"
              onClick={() => onOpenInfo("privacy")}
            >
              Privacy
            </button>
            <button
              type="button"
              className="footer-link-btn"
              onClick={() => onOpenInfo("terms")}
            >
              Terms
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
