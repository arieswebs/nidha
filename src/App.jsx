import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import FamilyStrip from "./components/FamilyStrip.jsx";
import Collection from "./components/Collection.jsx";
import Philosophy from "./components/Philosophy.jsx";
import Newsletter from "./components/Newsletter.jsx";
import Footer from "./components/Footer.jsx";
import BagDrawer from "./components/BagDrawer.jsx";
import InfoModal from "./components/InfoModal.jsx";
import ProductDetailPage from "./components/ProductDetailPage.jsx";
import {
  FRAGRANCE_MAP,
  makeBagKey,
  parseBagKey,
  STORAGE_KEY
} from "./data/fragrances.js";

function loadInitialBag() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function HomePage({ activeFilter, onSelectFamily, onViewAll, onQuickAdd, onOpenStory, onSubscribe }) {
  const navigate = useNavigate();

  useEffect(() => {
    const revealEls = document.querySelectorAll(".reveal");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -30px 0px" }
    );

    revealEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Hero onInspectFeatured={() => navigate("/fragrances/amber-nocturne")} />
      <FamilyStrip activeFilter={activeFilter} onSelectFamily={onSelectFamily} />
      <Collection
        activeFilter={activeFilter}
        onViewAll={onViewAll}
        onQuickAdd={onQuickAdd}
      />
      <Philosophy onOpenStory={onOpenStory} />
      <Newsletter onSubscribe={onSubscribe} />
    </>
  );
}

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();

  const [bag, setBag] = useState(loadInitialBag);
  const [activeFilter, setActiveFilter] = useState(null);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [infoModalKey, setInfoModalKey] = useState(null);
  const [toastMessage, setToastMessage] = useState("");
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimerRef = useRef(null);

  const anyOverlayOpen = isBagOpen || Boolean(infoModalKey);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bag));
    } catch {
      // Ignore storage quota errors
    }
  }, [bag]);

  useEffect(() => {
    document.body.classList.toggle("no-scroll", anyOverlayOpen);
    return () => document.body.classList.remove("no-scroll");
  }, [anyOverlayOpen]);

  // Handle smooth hash scrolling across route transitions
  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.slice(1);
      const timer = setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
      }, 60);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [location.pathname, location.hash]);

  const closeAllOverlays = useCallback(() => {
    setIsBagOpen(false);
    setInfoModalKey(null);
  }, []);

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape") {
        closeAllOverlays();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [closeAllOverlays]);

  const showToast = useCallback((message) => {
    setToastMessage(message);
    setToastVisible(true);
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastVisible(false);
    }, 2600);
  }, []);

  useEffect(() => {
    return () => clearTimeout(toastTimerRef.current);
  }, []);

  const bagStats = useMemo(() => {
    let count = 0;
    let subtotal = 0;
    Object.entries(bag).forEach(([key, qty]) => {
      const parsed = parseBagKey(key);
      if (parsed && qty > 0) {
        count += qty;
        subtotal += parsed.size.price * qty;
      }
    });
    return { count, subtotal };
  }, [bag]);

  const handleAddToBag = useCallback(
    (productId, sizeId = "50ml", qty = 1, openDrawerAfter = true) => {
      const product = FRAGRANCE_MAP[productId];
      if (!product) return;
      const size = product.sizes.find((s) => s.id === sizeId) || product.sizes[0];
      const key = makeBagKey(productId, size.id);

      setBag((prev) => ({
        ...prev,
        [key]: (prev[key] || 0) + qty
      }));
      showToast(`Added ${product.name} (${size.label}) to bag`);
      if (openDrawerAfter) {
        setInfoModalKey(null);
        setIsBagOpen(true);
      }
    },
    [showToast]
  );

  const handleUpdateQty = useCallback((bagKey, delta) => {
    setBag((prev) => {
      const nextQty = (prev[bagKey] || 0) + delta;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[bagKey];
        return copy;
      }
      return { ...prev, [bagKey]: nextQty };
    });
  }, []);

  const handleRemoveItem = useCallback((bagKey) => {
    setBag((prev) => {
      const copy = { ...prev };
      delete copy[bagKey];
      return copy;
    });
  }, []);

  const handleOpenBag = useCallback(() => {
    closeAllOverlays();
    setIsBagOpen(true);
  }, [closeAllOverlays]);

  const handleOpenInfo = useCallback(
    (key) => {
      closeAllOverlays();
      setInfoModalKey(key);
    },
    [closeAllOverlays]
  );

  const handleSelectFamily = useCallback((filterId) => {
    setActiveFilter((prev) => (prev === filterId ? null : filterId));
    document.getElementById("collection")?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }, []);

  const handleViewAll = useCallback(() => {
    setActiveFilter(null);
    document.getElementById("productGrid")?.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }, []);

  const handleExploreFromBag = useCallback(() => {
    closeAllOverlays();
    if (location.pathname !== "/") {
      navigate("/#collection");
    } else {
      document.getElementById("collection")?.scrollIntoView({ behavior: "smooth" });
    }
  }, [closeAllOverlays, location.pathname, navigate]);

  return (
    <>
      <div className="announcement-bar" role="region" aria-label="Collection announcement">
        <p>
          EAU DE PARFUM <span className="sep">/</span> THE SIGNATURE COLLECTION
        </p>
      </div>

      <Header
        bagCount={bagStats.count}
        isBagOpen={isBagOpen}
        onOpenBag={handleOpenBag}
        onOpenInfo={handleOpenInfo}
      />

      <main>
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                activeFilter={activeFilter}
                onSelectFamily={handleSelectFamily}
                onViewAll={handleViewAll}
                onQuickAdd={(id) => handleAddToBag(id, "50ml", 1, true)}
                onOpenStory={() => handleOpenInfo("story")}
                onSubscribe={() => showToast("Subscribed to Letters from Nidha")}
              />
            }
          />
          <Route
            path="/fragrances/:productId"
            element={<ProductDetailPage onAddToBag={handleAddToBag} />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer onOpenInfo={handleOpenInfo} />

      <div
        className={`backdrop${anyOverlayOpen ? " is-open" : ""}`}
        aria-hidden={!anyOverlayOpen}
        onClick={closeAllOverlays}
      />

      <BagDrawer
        isOpen={isBagOpen}
        bag={bag}
        subtotal={bagStats.subtotal}
        itemCount={bagStats.count}
        onClose={closeAllOverlays}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onExplore={handleExploreFromBag}
      />

      <InfoModal infoKey={infoModalKey} onClose={closeAllOverlays} />

      <div
        className={`toast${toastVisible ? " is-visible" : ""}`}
        role="status"
        aria-live="polite"
        aria-hidden={!toastVisible}
      >
        {toastMessage}
      </div>
    </>
  );
}
