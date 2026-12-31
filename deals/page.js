
import Link from "next/link";
import { Tag, TrendingDown } from "lucide-react";
import { products, money } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

export default async function DealsPage({ searchParams }) {
  const params = await searchParams;
  const selected = params?.category || "All";

  const categories = ["All", ...new Set(products.map(p => p.category))];

  const filtered = products
    .filter(p => selected === "All" || p.category === selected)
    .sort((a, b) => a.change - b.change);

  const biggestDrop = [...products].sort((a, b) => a.change - b.change)[0];

  return (
    <div className="page-content">
      <div className="page-intro">
        <div className="eyebrow">PRICE OPPORTUNITIES / {products.length} PRODUCTS</div>
        <h1>Discover <span>deals.</span></h1>
        <p>Find the largest sample price reductions across the RadarDrop catalogue.</p>
      </div>

      <div className="notice">
        <Tag size={18}/>
        These are calculated from illustrative catalogue prices, not confirmed retailer deals.
      </div>

      <div className="deal-feature">
        <div>
          <div className="eyebrow">LARGEST SAMPLE PRICE DROP</div>
          <h2>{biggestDrop.name}</h2>
          <p>{biggestDrop.brand} · {biggestDrop.category}</p>
        </div>
        <div className="deal-feature-price">
          <strong>{money(biggestDrop.price)}</strong>
          <span>{biggestDrop.change}%</span>
          <small>Sample price movement</small>
        </div>
      </div>

      <div className="section-heading">
        <div>
          <div className="eyebrow">DEAL FINDER</div>
          <h2>Browse price drops</h2>
          <p className="section-sub">{filtered.length} products shown, ordered by largest sample drop.</p>
        </div>
      </div>

      <div className="category-filters">
        {categories.map(category => (
          <Link
            key={category}
            href={category === "All" ? "/deals" : `/deals?category=${encodeURIComponent(category)}`}
            className={`category-filter ${selected === category ? "selected" : ""}`}
          >
            {category}
          </Link>
        ))}
      </div>

      <div className="product-list">
        {filtered.map(p => (
          <ProductCard key={p.id} product={p}/>
        ))}
      </div>
    </div>
  );
}
