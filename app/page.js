
import Link from "next/link";
import { ArrowRight, Activity, Tag, Bookmark, Package, TrendingDown } from "lucide-react";
import { products, money } from "@/lib/products";

export default function HomePage() {
  const deals = [...products]
    .sort((a, b) => a.change - b.change)
    .slice(0, 4);

  const categories = [...new Set(products.map(p => p.category))];

  return (
    <div className="page-content">
      <section className="page-intro">
        <div className="eyebrow">YOUR TECHNOLOGY PRICE INTELLIGENCE HUB</div>
        <h1>Know when the <span>price is right.</span></h1>
        <p>
          Track technology prices, discover potential deals and understand
          market movements — all in one place.
        </p>
        <div className="home-actions">
          <Link href="/deals" className="primary-button">
            Explore deals <ArrowRight size={17} />
          </Link>
          <Link href="/market" className="secondary-button">
            View market
          </Link>
        </div>
      </section>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-top">TRACKED PRODUCTS <Package size={17}/></div>
          <strong>{products.length}</strong>
          <small>Across {categories.length} categories</small>
        </div>
        <div className="stat-card">
          <div className="stat-top">POTENTIAL PRICE DROPS <TrendingDown size={17}/></div>
          <strong>{products.filter(p => p.change < 0).length}</strong>
          <small>Based on sample prices</small>
        </div>
        <div className="stat-card">
          <div className="stat-top">CATEGORIES <Activity size={17}/></div>
          <strong>{categories.length}</strong>
          <small>Technology categories</small>
        </div>
        <div className="stat-card">
          <div className="stat-top">PRICE WATCH <Bookmark size={17}/></div>
          <strong>Ready</strong>
          <small>Build your personal watchlist</small>
        </div>
      </div>

      <section className="content-section">
        <div className="section-heading">
          <div>
            <div className="eyebrow">DISCOVER</div>
            <h2>Explore RadarDrop</h2>
            <p className="section-sub">
              Everything you need to keep an eye on technology prices.
            </p>
          </div>
        </div>

        <div className="market-cards">
          <Link href="/deals" className="market-card">
            <Tag size={22}/>
            <h3>Deals</h3>
            <small>Explore products with potential price drops.</small>
            <span className="text-link">Explore deals →</span>
          </Link>

          <Link href="/market" className="market-card">
            <Activity size={22}/>
            <h3>Market</h3>
            <small>See category breakdowns and price movements.</small>
            <span className="text-link">View market →</span>
          </Link>

          <Link href="/watchlist" className="market-card">
            <Bookmark size={22}/>
            <h3>Watchlist</h3>
            <small>Keep your favourite products together.</small>
            <span className="text-link">Open watchlist →</span>
          </Link>
        </div>
      </section>

      <section className="content-section">
        <div className="section-heading">
          <div>
            <div className="eyebrow">CATALOGUE HIGHLIGHTS</div>
            <h2>Products to explore</h2>
            <p className="section-sub">
              A selection of products from the RadarDrop catalogue.
            </p>
          </div>
          <Link href="/deals" className="text-link">View all deals →</Link>
        </div>

        <div className="home-product-grid">
          {deals.map(product => (
            <Link
              href={`/product/${product.id}`}
              className="market-card"
              key={product.id}
            >
              <span>{product.brand} · {product.category}</span>
              <h3>{product.name}</h3>
              <strong>{money(product.price)}</strong>
              <small>{product.change}% sample price movement</small>
            </Link>
          ))}
        </div>
      </section>

      <div className="notice">
        Sample catalogue and illustrative prices only. Not verified live retailer pricing.
      </div>
    </div>
  );
}
