
"use client";

import { useEffect, useMemo, useState } from "react";
import { money } from "@/lib/products";

const WATCH_KEY = "radardrop-watchlist";
const HISTORY_KEY = "radardrop-price-history";

function readStorage(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
}

function PriceChart({ history }) {
  if (!history || history.length < 2) {
    return (
      <div className="rd-empty-chart">
        <span>Not enough recorded data yet</span>
        <small>Price history will appear as new observations are collected.</small>
      </div>
    );
  }

  const values = history.map(item => item.price);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;

  const points = values.map((value, index) => {
    const x = 20 + index * (360 / (values.length - 1));
    const y = 165 - ((value - min) / range) * 130;
    return `${x},${y}`;
  }).join(" ");

  return (
    <div className="rd-chart">
      <div className="rd-chart-labels">
        <span>{money(max)}</span>
        <span>{money(min)}</span>
      </div>
      <svg viewBox="0 0 400 190" role="img"
        aria-label="Recorded product price history">
        <defs>
          <linearGradient id="rd-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4388ff" stopOpacity=".3"/>
            <stop offset="100%" stopColor="#4388ff" stopOpacity="0"/>
          </linearGradient>
        </defs>
        {[35, 75, 115, 155].map(y => (
          <line key={y} x1="20" y1={y} x2="380" y2={y}
            stroke="currentColor" opacity=".1" strokeDasharray="4 5"/>
        ))}
        <polygon
          points={`20,175 ${points} 380,175`}
          fill="url(#rd-area)"
        />
        <polyline points={points} fill="none"
          stroke="#4388ff" strokeWidth="3"
          strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
      <div className="rd-chart-labels">
        <span>{history[0].date}</span>
        <span>{history[history.length - 1].date}</span>
      </div>
    </div>
  );
}

export default function ProductTracker({
  products = [],
  mode = "market",
  selectedProduct = null
}) {
  const [watchlist, setWatchlist] = useState([]);
  const [history, setHistory] = useState({});
  const [loaded, setLoaded] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [newPrice, setNewPrice] = useState("");
  const [newRetailer, setNewRetailer] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    setWatchlist(readStorage(WATCH_KEY, []));
    setHistory(readStorage(HISTORY_KEY, {}));
    setLoaded(true);
  }, []);

  function saveWatchlist(next) {
    setWatchlist(next);
    localStorage.setItem(WATCH_KEY, JSON.stringify(next));
  }

  function toggleWatch(id) {
    const next = watchlist.includes(id)
      ? watchlist.filter(item => item !== id)
      : [...watchlist, id];

    saveWatchlist(next);
  }

  function addObservation(product) {
    const value = Number(newPrice);

    if (!Number.isFinite(value) || value <= 0 || !newRetailer.trim()) {
      setMessage("Enter a valid price and retailer.");
      return;
    }

    const observation = {
      price: value,
      retailer: newRetailer.trim(),
      date: new Date().toLocaleDateString("en-AU")
    };

    const next = {
      ...history,
      [product.id]: [...(history[product.id] || []), observation]
    };

    setHistory(next);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
    setNewPrice("");
    setNewRetailer("");
    setMessage("Price observation saved.");
  }

  const categories = [
    "All",
    ...new Set(products.map(p => p.category))
  ];

  const filtered = useMemo(() => {
    let result = products;

    if (mode === "watchlist") {
      result = result.filter(p => watchlist.includes(p.id));
    }

    if (mode === "deals") {
      result = result.filter(p =>
        p.retailers?.length >= 2 &&
        p.price != null &&
        p.retailers.some(o => o.price < p.price)
      );
    }

    if (category !== "All") {
      result = result.filter(p => p.category === category);
    }

    if (search.trim()) {
      const term = search.toLowerCase();
      result = result.filter(p =>
        `${p.name} ${p.brand} ${p.category}`
          .toLowerCase().includes(term)
      );
    }

    return result;
  }, [products, mode, watchlist, category, search]);

  if (!loaded) {
    return <div className="rd-loading">Loading RadarDrop...</div>;
  }

  if (mode === "detail" && selectedProduct) {
    const product = selectedProduct;
    const observations = history[product.id] || [];
    const retailers = product.retailers || [];

    return (
      <div className="rd-tracker">
        <div className="rd-detail-top">
          <div>
            <span className="rd-eyebrow">{product.category}</span>
            <h1>{product.name}</h1>
            <p>{product.brand}</p>
          </div>
          <button className="rd-watch-button"
            onClick={() => toggleWatch(product.id)}>
            {watchlist.includes(product.id)
              ? "★ Saved"
              : "☆ Add to watchlist"}
          </button>
        </div>

        <div className="rd-stat-grid">
          <div className="rd-stat">
            <span>Recorded average</span>
            <strong>{money(product.price)}</strong>
          </div>
          <div className="rd-stat">
            <span>Lowest researched offer</span>
            <strong>{money(product.low)}</strong>
          </div>
          <div className="rd-stat">
            <span>Highest researched offer</span>
            <strong>{money(product.high)}</strong>
          </div>
          <div className="rd-stat">
            <span>Retailer sources</span>
            <strong>{product.sourceCount}</strong>
          </div>
        </div>

        <section className="rd-panel">
          <div className="rd-section-heading">
            <div>
              <span className="rd-eyebrow">PRICE MOVEMENT</span>
              <h2>Market history</h2>
            </div>
            <span className="rd-muted">
              {observations.length} observations
            </span>
          </div>
          <PriceChart history={observations}/>
          {observations.length > 0 && (
            <div className="rd-observations">
              {observations.map((item, index) => (
                <div key={index} className="rd-observation">
                  <span>{item.date} · {item.retailer}</span>
                  <strong>{money(item.price)}</strong>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="rd-panel">
          <span className="rd-eyebrow">RETAILER COMPARISON</span>
          <h2>Available offers</h2>
          {retailers.length ? retailers.map((offer, index) => (
            <div className="rd-observation" key={index}>
              <span>{offer.retailer}</span>
              <strong>{money(offer.price)}</strong>
              <a href={offer.url} target="_blank"
                rel="noopener noreferrer">Visit retailer ↗</a>
            </div>
          )) : <p className="rd-muted">No verified retailer offers yet.</p>}
        </section>

        <section className="rd-panel">
          <span className="rd-eyebrow">PRICE TRACKING</span>
          <h2>Record a new observation</h2>
          <p className="rd-muted">
            Enter a price you have checked at a retailer.
          </p>
          <div className="rd-input-grid">
            <input type="number" min="0.01" step="0.01"
              placeholder="Price in AUD" value={newPrice}
              onChange={e => setNewPrice(e.target.value)}/>
            <input placeholder="Retailer name"
              value={newRetailer}
              onChange={e => setNewRetailer(e.target.value)}/>
            <button className="rd-primary"
              onClick={() => addObservation(product)}>
              Save observation
            </button>
          </div>
          {message && <p className="rd-message">{message}</p>}
        </section>

        <p className="rd-disclaimer">
          Prices are Australian dollars. Recorded observations are not
          automatically verified or refreshed.
        </p>
      </div>
    );
  }

  return (
    <div className="rd-tracker">
      <div className="rd-toolbar">
        <input
          placeholder="Search products, brands or categories..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <select value={category} onChange={e => setCategory(e.target.value)}>
          {categories.map(item => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>

      <div className="rd-results-heading">
        <span>{filtered.length} products</span>
        <span>{mode === "watchlist" ? "Your saved products" :
          mode === "deals" ? "Verified price comparisons" :
          "Australian market overview"}</span>
      </div>

      {filtered.length ? (
        <div className="rd-product-grid">
          {filtered.map(product => (
            <article className="rd-product-card" key={product.id}>
              <div className="rd-product-card-top">
                <span className="rd-category">{product.category}</span>
                <button className="rd-star"
                  aria-label="Toggle watchlist"
                  onClick={() => toggleWatch(product.id)}>
                  {watchlist.includes(product.id) ? "★" : "☆"}
                </button>
              </div>
              <h3>{product.name}</h3>
              <p>{product.brand}</p>
              <div className="rd-product-price">
                {money(product.price)}
              </div>
              <span className="rd-status">
                {product.priceStatus === "researched-average"
                  ? "Multiple sources"
                  : product.priceStatus === "single-source"
                    ? "Single source"
                    : "Awaiting research"}
              </span>
              <div className="rd-card-bottom">
                <span>{product.sourceCount} sources</span>
                <a href={`/product/${product.id}`}>View details ↗</a>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rd-empty-chart">
          No matching products found.
        </div>
      )}
    </div>
  );
}
