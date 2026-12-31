
"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

export default function MarketChartInner({ data }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data}>
        <CartesianGrid stroke="#26374d" strokeDasharray="3 3" />
        <XAxis
          dataKey="date"
          stroke="#8292a9"
          tick={{ fontSize: 10 }}
          interval={19}
        />
        <YAxis
          stroke="#8292a9"
          tick={{ fontSize: 10 }}
          domain={["auto", "auto"]}
        />
        <Tooltip
          contentStyle={{
            background: "#101a29",
            border: "1px solid #344b68",
            borderRadius: 9
          }}
        />
        <Line
          type="monotone"
          dataKey="index"
          stroke="#65adff"
          strokeWidth={2.5}
          dot={false}
          name="Market index"
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
