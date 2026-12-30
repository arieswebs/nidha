import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { formatPrice, FRAGRANCES } from "../data/fragrances.js";

export default function Header({ bagCount, isBagOpen, onOpenBag, onOpenInfo }) {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const dropdownTimerRef = useRef(null);

  useEffect(() => {
    function onScroll() {
      setIsScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setIsDropdownOpen(false);
    setIsMobileMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    return () => clearTimeout(dropdownTimerRef.current);
  }, []);

  function openDropdown() {
    clearTimeout(dropdownTimerRef.current);
    setIsDropdownOpen(true);
  }

  function closeDropdownDelayed() {
    dropdownTimerRef.current = setTimeout(() => {
      setIsDropdownOpen(false);
    }, 140);
  }

  const isFragranceActive = location.pathname.startsWith("/fragrances/");

  return (
    <header
      className={`site-header${isScrolled ? " is-scrolled" : ""}${
        isMobileMenuOpen ? " menu-open" : ""
      }`}
      id="top"
    >
      <div className="header-inner container">
        {/* Left Navigation */}
        <div className="header-left">
          <button
            type="button"
            className={`menu-toggle${isMobileMenuOpen ? " is-open" : ""}`}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobileNav"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
          </button>

          <nav className="header-nav" aria-label="Primary navigation">
            <div
              className="nav-dropdown-wrap"
              onMouseEnter={openDropdown}
              onMouseLeave={closeDropdownDelayed}
            >
              <Link
                to="/#collection"
                className={`nav-link nav-dropdown-trigger${
                  isFragranceActive ? " is-active" : ""
                }`}
                aria-expanded={isDropdownOpen}
                aria-haspopup="true"
                onFocus={openDropdown}
              >
                <span>Fragrances</span>
                <svg
                  className={`nav-chevron${isDropdownOpen ? " is-open" : ""}`}
                  width="9"
                  height="9"
                  viewBox="0 0 12 12"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2.5 4.5L6 8L9.5 4.5"
                    stroke="currentColor"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>

              <div
                className={`nav-dropdown${isDropdownOpen ? " is-open" : ""}`}
                onMouseEnter={openDropdown}
                onMouseLeave={closeDropdownDelayed}
              >
                <div className="nav-dropdown-inner container">
                  <div className="nav-dropdown-intro">
                    <p className="eyebrow">THE SIGNATURE COLLECTION</p>
                    <p className="nav-dropdown-lead">
                      Three small-batch eau de parfums, compounded at 20% concentration.
                    </p>
                    <Link
                      to="/#collection"
                      className="text-link-cta"
                      onClick={() => setIsDropdownOpen(false)}
                    >
                      <span>VIEW ALL</span>
                      <span className="arrow" aria-hidden="true">
                        ↗
                      </span>
                    </Link>
                  </div>

                  <div className="nav-dropdown-products">
                    {FRAGRANCES.map((item) => (
                      <Link
                        key={item.id}
                        to={`/fragrances/${item.id}`}
                        className={`nav-product-card${
                          location.pathname === `/fragrances/${item.id}` ? " is-current" : ""
                        }`}
                        onClick={() => setIsDropdownOpen(false)}
                      >
                        <div className="nav-product-thumb">
                          <img src={item.image} alt={item.alt} />
                        </div>
                        <div className="nav-product-info">
                          <span className="nav-product-edition">{item.edition}</span>
                          <span className="nav-product-name">{item.name}</span>
                          <span className="nav-product-notes">{item.shortNotes}</span>
                        </div>
                        <span className="nav-product-price">{formatPrice(item.price)}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <Link to="/#philosophy" className="nav-link">
              Our story
            </Link>
          </nav>
        </div>

        {/* Center Brand Wordmark */}
        <Link to="/" className="brand-logo" aria-label="nidha Perfumes Home">
          <span className="brand-wordmark">nidha</span>
          <span className="brand-sub">PERFUMES</span>
        </Link>

        {/* Right Actions */}
        <div className="header-actions">
          <button
            type="button"
            className="nav-link header-care-link"
            onClick={() => onOpenInfo("contact")}
          >
            Contact
          </button>

          <button
            type="button"
            className={`bag-pill${bagCount > 0 ? " has-items" : ""}`}
            id="bagTrigger"
            aria-label={`Open shopping bag, ${bagCount} items`}
            aria-haspopup="dialog"
            aria-controls="bagDrawer"
            aria-expanded={isBagOpen}
            onClick={onOpenBag}
          >
            <svg
              className="bag-icon"
              width="14"
              height="14"
              viewBox="0 0 18 18"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3.5 6.25H14.5L13.75 15.25H4.25L3.5 6.25Z"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinejoin="round"
              />
              <path
                d="M6.5 6.25V4.75C6.5 3.36929 7.61929 2.25 9 2.25C10.3807 2.25 11.5 3.36929 11.5 4.75V6.25"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
              />
            </svg>
            <span className="bag-label">Bag</span>
            <span className="bag-count-badge">{bagCount}</span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobileNav"
        className={`mobile-nav${isMobileMenuOpen ? " is-open" : ""}`}
        aria-hidden={!isMobileMenuOpen}
      >
        <div className="mobile-nav-inner container">
          <p className="eyebrow">FRAGRANCES</p>
          <div className="mobile-product-list">
            {FRAGRANCES.map((item) => (
              <Link
                key={item.id}
                to={`/fragrances/${item.id}`}
                className="mobile-product-item"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <img src={item.image} alt={item.alt} />
                <div>
                  <span className="mobile-product-name">{item.name}</span>
                  <span className="mobile-product-meta">
                    {item.family} · {formatPrice(item.price)}
                  </span>
                </div>
                <span className="arrow" aria-hidden="true">
                  ↗
                </span>
              </Link>
            ))}
          </div>

          <div className="mobile-nav-links">
            <Link to="/#collection" onClick={() => setIsMobileMenuOpen(false)}>
              Shop all fragrances
            </Link>
            <Link to="/#philosophy" onClick={() => setIsMobileMenuOpen(false)}>
              Our story
            </Link>
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenInfo("contact");
              }}
            >
              Contact &amp; care
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
