
import Link from "next/link";
import {
  Activity,
  TrendingDown,
  TrendingUp,
  Package,
  Database
} from "lucide-react";

import { products } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import ProductTracker from "@/components/ProductTracker";

const categories = [...new Set(products.map(p => p.category))];

export default function MarketPage() {
  const researched = products.filter(p => p.price !== null);
  const unresearched = products.filter(p => p.price === null);

  const averagePrice = researched.length
    ? researched.reduce((sum, p) => sum + p.price, 0) / researched.length
    : null;

  const movers = [...researched].sort(
    (a, b) => (a.change ?? 0) - (b.change ?? 0)
  );

  const drops = researched.filter(
    p => p.change !== null && p.change < 0
  );

  const rises = researched.filter(
    p => p.change !== null && p.change > 0
  );

  const formatMoney = value =>
    value == null
      ? "Not researched"
      : new Intl.NumberFormat("en-AU", {
          style: "currency",
          currency: "AUD"
        }).format(value);

  return (
    <div className="page-content">

      <div className="page-intro">
        <div className="eyebrow">
          MARKET INTELLIGENCE / 50 PRODUCTS
        </div>
        <h1>Market <span>overview.</span></h1>
        <p>
          Explore researched Australian technology prices,
          retailer comparisons and market information.
        </p>
      </div>

      <div className="notice">
        <Database size={18} />
        Prices are based on available researched retailer
        observations. Unresearched products are not assigned
        invented prices.
      </div>

      <div className="stats-grid">

        <div className="stat-card">
          <div className="stat-top">
            TRACKED PRODUCTS <Package size={17}/>
          </div>
          <strong>{products.length}</strong>
          <small>Across {categories.length} categories</small>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            RESEARCHED PRODUCTS <Database size={17}/>
          </div>
          <strong>{researched.length}</strong>
          <small>Products with available prices</small>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            PRICE DROPS <TrendingDown size={17}/>
          </div>
          <strong>{drops.length}</strong>
          <small>Verified price movements not yet available</small>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            PRICE RISES <TrendingUp size={17}/>
          </div>
          <strong>{rises.length}</strong>
          <small>Verified price movements not yet available</small>
        </div>

      </div>

      <div className="panel market-chart-panel">

        <div className="panel-heading">
          <div>
            <div className="eyebrow">PRICE DATABASE</div>
            <h2>Current market overview</h2>
          </div>

          <span className="sample-pill">
            RESEARCHED DATA
          </span>
        </div>

        <p className="section-sub">
          Average of currently researched product prices:
          {" "}{formatMoney(averagePrice)}
        </p>

        <p className="chart-caption">
          {researched.length} of {products.length} products currently
          have researched prices. No artificial historical data is used.
        </p>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-top">RESEARCHED</div>
            <strong>{researched.length}</strong>
          </div>

          <div className="stat-card">
            <div className="stat-top">AWAITING RESEARCH</div>
            <strong>{unresearched.length}</strong>
          </div>
        </div>

      </div>

      <div className="content-section">

        <div className="section-heading">
          <div>
            <div className="eyebrow">CATEGORY BREAKDOWN</div>
            <h2>Explore the market</h2>
            <p className="section-sub">
              All {products.length} products grouped by category.
            </p>
          </div>
        </div>

        <div className="market-cards">

          {categories.map(category => {
            const items = products.filter(
              p => p.category === category
            );

            const researchedCount = items.filter(
              p => p.price !== null
            ).length;

            return (
              <div className="market-card" key={category}>
                <span>{category.toUpperCase()}</span>
                <strong>{items.length}</strong>
                <small>
                  {researchedCount} prices researched
                </small>

                <div className="category-track">
                  <div
                    style={{
                      width: `${researchedCount / items.length * 100}%`
                    }}
                  />
                </div>
              </div>
            );
          })}

        </div>
      </div>

      <div className="content-section">

        <div className="section-heading">
          <div>
            <div className="eyebrow">PRICE DATABASE</div>
            <h2>Explore all products</h2>
            <p className="section-sub">
              Search, filter and open individual product tracking pages.
            </p>
          </div>

          <Link href="/deals" className="text-link">
            View deals →
          </Link>
        </div>

        <ProductTracker
          products={products}
          mode="market"
        />

      </div>

    </div>
  );
}
