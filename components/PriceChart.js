 "use client";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { money } from "@/lib/products";
export default function PriceChart({data}) {
  return <div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={data} margin={{top:12,right:8,left:0,bottom:0}}>
    <defs><linearGradient id="priceFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#4f8cff" stopOpacity={0.28}/><stop offset="100%" stopColor="#4f8cff" stopOpacity={0.01}/></linearGradient></defs>
    <CartesianGrid stroke="#202b3e" strokeDasharray="3 3" vertical={false}/>
    <XAxis dataKey="date" tick={{fill:"#78869b",fontSize:11}} axisLine={false} tickLine={false}/>
    <YAxis tickFormatter={v=>`$${v}`} tick={{fill:"#78869b",fontSize:11}} axisLine={false} tickLine={false} width={55}/>
    <Tooltip formatter={v=>[money(v),"Price"]} contentStyle={{background:"#111b2b",border:"1px solid #29384e",borderRadius:12,color:"#fff"}}/>
    <Area type="monotone" dataKey="price" stroke="#5b96ff" strokeWidth={2.5} fill="url(#priceFill)" />
  </AreaChart></ResponsiveContainer></div>;
}
