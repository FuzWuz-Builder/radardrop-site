
"use client";

import dynamic from "next/dynamic";

const MarketChartInner = dynamic(
  () => import("./MarketChartInner"),
  { ssr: false }
);

export default function MarketChart({ data }) {
  return <MarketChartInner data={data} />;
}
