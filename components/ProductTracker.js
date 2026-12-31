
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from "recharts";

const formatMoney = value =>
  new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD",
    maximumFractionDigits: 2
  }).format(value);

export default function ProductTracker({ product }) {
  const [offers, setOffers] = useState(product.retailers || []);
  const [history, setHistory] = useState([]);
  const [ready, setReady] = useState(false);

  const [retailer, setRetailer] = useState("");
  const [price, setPrice] = useState("");
  const [source, setSource] = useState("");

  const storageKey = `radardrop-${product.id}`;

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);

      if (saved) {
        const data = JSON.parse(saved);
        setOffers(data.offers || product.retailers || []);
        setHistory(data.history || []);
      } else {
        const startingOffers = product.retailers || [];
        setOffers(startingOffers);

        if (startingOffers.length > 0) {
          const average = startingOffers.reduce(
            (sum, offer) => sum + offer.price, 0
          ) / startingOffers.length;

          setHistory([{
            date: new Date().toISOString(),
            price: Number(average.toFixed(2))
          }]);
        }
      }
    } catch {
      setOffers(product.retailers || []);
    }

    setReady(true);
  }, [storageKey, product]);

  useEffect(() => {
    if (!ready) return;

    localStorage.setItem(storageKey, JSON.stringify({
      offers,
      history
    }));
  }, [offers, history, ready, storageKey]);

  const average = offers.length
    ? offers.reduce((sum, offer) => sum + Number(offer.price), 0) / offers.length
    : null;

  const lowest = offers.length
    ? Math.min(...offers.map(offer => Number(offer.price)))
    : null;

  const highest = offers.length
    ? Math.max(...offers.map(offer => Number(offer.price)))
    : null;

  function addOffer(event) {
    event.preventDefault();

    const amount = Number(price);

    if (!retailer.trim() || !Number.isFinite(amount) || amount <= 0) {
      return;
    }

    const updatedOffers = [
      ...offers,
      {
        retailer: retailer.trim(),
        price: amount,
        url: source.trim()
      }
    ];

    const newAverage = updatedOffers.reduce(
      (sum, offer) => sum + Number(offer.price), 0
    ) / updatedOffers.length;

    const updatedHistory = [
      ...history,
      {
        date: new Date().toISOString(),
        price: Number(newAverage.toFixed(2))
      }
    ];

    setOffers(updatedOffers);
    setHistory(updatedHistory);
    setRetailer("");
    setPrice("");
    setSource("");
  }

  return (
    <div className="page-content product-detail">
      <div className="eyebrow">
        RADARDROP / {product.category.toUpperCase()}
      </div>

      <div className="product-detail-heading">
        <div>
          <div className="product-brand">{product.brand}</div>
          <h1>{product.name}</h1>
          <p>Australian price intelligence and retailer comparison.</p>
        </div>
        <Link href="/deals" className="secondary-button">
          Back to deals
        </Link>
      </div>

      <div className="product-price-overview">
        <div className="product-price-main">
          <span className="eyebrow">AVERAGE RETAILER PRICE</span>
          <strong>{average !== null ? formatMoney(average) : "Not researched"}</strong>
          <small>
            {offers.length} retailer {offers.length === 1 ? "listing" : "listings"} recorded
          </small>
        </div>

        <div className="product-price-stat">
          <span>LOWEST PRICE</span>
          <strong>{lowest !== null ? formatMoney(lowest) : "—"}</strong>
        </div>

        <div className="product-price-stat">
          <span>HIGHEST PRICE</span>
          <strong>{highest !== null ? formatMoney(highest) : "—"}</strong>
        </div>

        <div className="product-price-stat">
          <span>HISTORY RECORDS</span>
          <strong>{history.length}</strong>
        </div>
      </div>

      <section className="panel product-history-panel">
        <div className="panel-heading">
          <div>
            <div className="eyebrow">PRICE HISTORY</div>
            <h2>Track this product</h2>
          </div>
          <span className="sample-pill">RECORDED DATA</span>
        </div>

        <p className="section-sub">
          Each point represents an average calculated from the retailer
          listings recorded on that date.
        </p>

        {history.length >= 2 ? (
          <div className="chart-wrap product-history-chart">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={history}>
                <CartesianGrid stroke="#26374d" strokeDasharray="3 3"/>
                <XAxis
                  dataKey="date"
                  stroke="#8292a9"
                  tick={{fontSize: 10}}
                  tickFormatter={value =>
                    new Date(value).toLocaleDateString("en-AU", {
                      day: "numeric",
                      month: "short"
                    })
                  }
                />
                <YAxis
                  stroke="#8292a9"
                  tick={{fontSize: 10}}
                  domain={["auto", "auto"]}
                />
                <Tooltip
                  labelFormatter={value =>
                    new Date(value).toLocaleDateString("en-AU")
                  }
                  formatter={value => [formatMoney(value), "Average price"]}
                  contentStyle={{
                    background: "#101a29",
                    border: "1px solid #344b68",
                    borderRadius: 9
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="price"
                  stroke="#65adff"
                  strokeWidth={2.5}
                  dot={{r: 4, fill: "#65adff"}}
                  name="Average price"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="history-empty">
            <div className="history-empty-icon">↗</div>
            <h3>Building your price history</h3>
            <p>
              {history.length === 1
                ? "Your first price observation is recorded. Add another dated observation to create a graph."
                : "No verified price observations have been recorded yet."}
            </p>
          </div>
        )}
      </section>

      <section className="content-section">
        <div className="section-heading">
          <div>
            <div className="eyebrow">RETAILER COMPARISON</div>
            <h2>Where to find it</h2>
            <p className="section-sub">
              Prices currently recorded for this product.
            </p>
          </div>
        </div>

        <div className="panel retailer-table">
          {offers.length === 0 ? (
            <p className="section-sub">
              No retailer listings have been recorded yet.
            </p>
          ) : offers.map((offer, index) => (
            <div className="retailer-row" key={`${offer.retailer}-${index}`}>
              <div>
                <strong>{offer.retailer}</strong>
                {offer.url && (
                  <a href={offer.url} target="_blank" rel="noreferrer">
                    View listing ↗
                  </a>
                )}
              </div>
              <strong>{formatMoney(Number(offer.price))}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="content-section">
        <div className="section-heading">
          <div>
            <div className="eyebrow">UPDATE TRACKING</div>
            <h2>Record a researched price</h2>
            <p className="section-sub">
             Enter a retailer listing you&apos;ve checked. Adding it updates
              the average and records a new history point.
            </p>
          </div>
        </div>

        <form className="panel tracking-form" onSubmit={addOffer}>
          <label>
            Retailer name
            <input
              value={retailer}
              onChange={e => setRetailer(e.target.value)}
              placeholder="e.g. Scorptec"
              required
            />
          </label>

          <label>
            Listed price (AUD)
            <input
              type="number"
              min="0.01"
              step="0.01"
              value={price}
              onChange={e => setPrice(e.target.value)}
              placeholder="e.g. 649.00"
              required
            />
          </label>

          <label>
            Product listing URL
            <input
              type="url"
              value={source}
              onChange={e => setSource(e.target.value)}
              placeholder="https://..."
            />
          </label>

          <button className="primary-button" type="submit">
            Record price observation
          </button>
        </form>
      </section>

      <div className="notice">
       Prices are observations entered into this browser&apos;s RadarDrop
        tracking data. Check the retailer listing for current availability
        and pricing. History begins when observations are recorded.
      </div>
    </div>
  );
}
