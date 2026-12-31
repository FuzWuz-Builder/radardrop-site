
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Bookmark, BookmarkCheck, Search, Trash2 } from "lucide-react";
import { products, money } from "@/lib/products";

export default function WatchlistManager() {
  const [saved, setSaved] = useState([]);
  const [ready, setReady] = useState(false);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("radardrop-watchlist") || "[]");
      setSaved(Array.isArray(stored) ? stored : []);
    } catch {
      setSaved([]);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) {
      localStorage.setItem("radardrop-watchlist", JSON.stringify(saved));
    }
  }, [saved, ready]);

  const categories = ["All", ...new Set(products.map(p => p.category))];

  const filtered = useMemo(() => products.filter(p => {
    const matchesText = `${p.name} ${p.brand} ${p.category}`
      .toLowerCase().includes(query.toLowerCase());
    const matchesCategory = category === "All" || p.category === category;
    return matchesText && matchesCategory;
  }), [query, category]);

  const watchedProducts = products.filter(p => saved.includes(p.id));

  function toggle(id) {
    setSaved(current =>
      current.includes(id)
        ? current.filter(item => item !== id)
        : [...current, id]
    );
  }

  if (!ready) return <div className="empty-state">Loading your watchlist...</div>;

  return (
    <>
      <div className="watch-summary">
        <div>
          <div className="eyebrow">YOUR COLLECTION</div>
          <strong>{saved.length}</strong>
          <span>Saved products</span>
        </div>
        <Bookmark size={28}/>
      </div>

      <div className="section-heading">
        <div>
          <div className="eyebrow">SAVED PRODUCTS</div>
          <h2>Your watchlist</h2>
          <p className="section-sub">Your saved products stay in this browser.</p>
        </div>
      </div>

      {watchedProducts.length === 0 ? (
        <div className="empty-state">
          <Bookmark size={28}/>
          <h3>Your watchlist is empty</h3>
          <p>Search below and save products to keep track of them here.</p>
        </div>
      ) : (
        <div className="product-list">
          {watchedProducts.map(p => (
            <div className="watch-row" key={p.id}>
              <Link href={`/product/${p.id}`} className="watch-product">
                <div className="product-icon">{p.category.slice(0, 2).toUpperCase()}</div>
                <div className="product-main">
                  <div className="product-name">{p.name}</div>
                  <div className="product-meta">{p.brand} · {p.category}</div>
                </div>
                <div className="product-price">
                  <strong>{money(p.price)}</strong>
                  <span className={p.change < 0 ? "change down" : "change up"}>
                    {p.change}%
                  </span>
                </div>
              </Link>
              <button className="remove-watch" onClick={() => toggle(p.id)} aria-label={`Remove ${p.name}`}>
                <Trash2 size={17}/>
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="section-heading watch-add-heading">
        <div>
          <div className="eyebrow">PRODUCT CATALOGUE</div>
          <h2>Add products</h2>
          <p className="section-sub">Choose from all {products.length} RadarDrop products.</p>
        </div>
      </div>

      <div className="watch-search">
        <Search size={18}/>
        <input
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search products, brands or categories..."
        />
      </div>

      <div className="category-filters">
        {categories.map(c => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`category-filter ${category === c ? "selected" : ""}`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="product-list">
        {filtered.map(p => {
          const isSaved = saved.includes(p.id);
          return (
            <div className="watch-row" key={p.id}>
              <Link href={`/product/${p.id}`} className="watch-product">
                <div className="product-icon">{p.category.slice(0, 2).toUpperCase()}</div>
                <div className="product-main">
                  <div className="product-name">{p.name}</div>
                  <div className="product-meta">{p.brand} · {p.category}</div>
                </div>
                <div className="product-price">
                  <strong>{money(p.price)}</strong>
                </div>
              </Link>
              <button
                className={`save-watch ${isSaved ? "saved" : ""}`}
                onClick={() => toggle(p.id)}
              >
                {isSaved ? <BookmarkCheck size={17}/> : <Bookmark size={17}/>}
                {isSaved ? "Saved" : "Save"}
              </button>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div className="empty-state">No products match that search.</div>
        )}
      </div>
    </>
  );
}
