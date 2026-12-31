
import Link from "next/link";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from "recharts";
import { Activity, TrendingDown, TrendingUp, Package } from "lucide-react";
import { products, money } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

const start = new Date("2026-09-23T00:00:00Z");

const marketHistory = Array.from({ length: 101 }, (_, i) => {
  const date = new Date(start);
  date.setUTCDate(date.getUTCDate() + i);

  return {
    date: date.toLocaleDateString("en-AU", {
      day: "numeric",
      month: "short",
      timeZone: "UTC"
    }),
    index: Number((1000 + Math.sin(i / 8) * 13 + Math.cos(i / 17) * 9 + i * 0.12).toFixed(1))
  };
});

const categories = [...new Set(products.map(p => p.category))];

export default function MarketPage() {
  const movers = [...products].sort((a, b) => a.change - b.change);
  const average = Math.abs(
    products.reduce((sum, p) => sum + p.change, 0) / products.length
  ).toFixed(1);

  return (
    <div className="page-content">
      <div className="page-intro">
        <div className="eyebrow">MARKET INTELLIGENCE / 50 PRODUCTS</div>
        <h1>Market <span>overview.</span></h1>
        <p>Explore price movements, product categories and market trends across the RadarDrop catalogue.</p>
      </div>

      <div className="notice">
        <Activity size={18}/>
        Illustrative market data. 100-day reporting window: 23 September 2026 – 1 January 2027.
        Figures are not verified historical prices.
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-top">TRACKED PRODUCTS <Package size={17}/></div>
          <strong>{products.length}</strong>
          <small>Across {categories.length} categories</small>
        </div>
        <div className="stat-card">
          <div className="stat-top">AVERAGE MOVEMENT <Activity size={17}/></div>
          <strong>{average}%</strong>
          <small>Average sample price movement</small>
        </div>
        <div className="stat-card">
          <div className="stat-top">PRICE DROPS <TrendingDown size={17}/></div>
          <strong>{products.filter(p => p.change < 0).length}</strong>
          <small>Products below their previous sample price</small>
        </div>
        <div className="stat-card">
          <div className="stat-top">PRICE RISES <TrendingUp size={17}/></div>
          <strong>{products.filter(p => p.change > 0).length}</strong>
          <small>Products above their previous sample price</small>
        </div>
      </div>

      <div className="panel market-chart-panel">
        <div className="panel-heading">
          <div>
            <div className="eyebrow">100-DAY OVERVIEW</div>
            <h2>Technology market index</h2>
          </div>
          <span className="sample-pill">SAMPLE INDEX</span>
        </div>
        <p className="section-sub">Illustrative index movement, not a record of actual product prices.</p>
        <div className="chart-wrap market-chart">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={marketHistory}>
              <CartesianGrid stroke="#26374d" strokeDasharray="3 3"/>
              <XAxis dataKey="date" stroke="#8292a9" tick={{fontSize:10}} interval={19}/>
              <YAxis stroke="#8292a9" tick={{fontSize:10}} domain={["auto","auto"]}/>
              <Tooltip contentStyle={{background:"#101a29",border:"1px solid #344b68",borderRadius:9}}/>
              <Line type="monotone" dataKey="index" stroke="#65adff" strokeWidth={2.5} dot={false} name="Market index"/>
            </LineChart>
          </ResponsiveContainer>
        </div>
        <p className="chart-caption">Reporting period: 23 September 2026 – 1 January 2027 · Base index: 1,000</p>
      </div>

      <div className="content-section">
        <div className="section-heading">
          <div>
            <div className="eyebrow">CATEGORY BREAKDOWN</div>
            <h2>Explore the market</h2>
            <p className="section-sub">All {products.length} products grouped by category.</p>
          </div>
        </div>
        <div className="market-cards">
          {categories.map(category => {
            const items = products.filter(p => p.category === category);
            return (
              <div className="market-card" key={category}>
                <span>{category.toUpperCase()}</span>
                <strong>{items.length}</strong>
                <small>Products tracked</small>
                <div className="category-track">
                  <div style={{width:`${items.length / products.length * 100}%`}}/>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="content-section">
        <div className="section-heading">
          <div>
            <div className="eyebrow">BIGGEST MOVEMENTS</div>
            <h2>Largest sample price drops</h2>
            <p className="section-sub">Ranked by percentage change in the demo catalogue.</p>
          </div>
          <Link href="/deals" className="text-link">View deals →</Link>
        </div>
        <div className="product-list">
          {movers.slice(0, 5).map(p => <ProductCard key={p.id} product={p}/>)}
        </div>
      </div>
    </div>
  );
}
