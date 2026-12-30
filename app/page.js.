import Link from "next/link";
import { Search, ArrowRight } from "lucide-react";
import { products } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
export default async function SearchPage({searchParams}) {
 const params=await searchParams; const q=(params?.q||"").toLowerCase();
 const results=products.filter(p=>`${p.name} ${p.brand} ${p.category}`.toLowerCase().includes(q));
 return <div className="page-content"><div className="page-intro"><div className="eyebrow">PRODUCT DISCOVERY</div><h1>Search <span>RadarDrop.</span></h1><p>Find a product to explore its sample price history and market signals.</p></div>
 <form action="/search" className="search-box search-large"><Search size={20}/><input name="q" defaultValue={params?.q||""} placeholder="Try RTX 5090 or iPhone..." /><button>Search <ArrowRight size={16}/></button></form>
 <div className="section-heading results-heading"><div><h2>{q?`Results for “${params.q}”`:"Explore products"}</h2><p className="section-sub">{results.length} matching products in the demo catalogue.</p></div></div>
 <div className="product-list">{results.map(p=><ProductCard key={p.id} product={p}/>)}</div>
 {results.length===0&&<div className="empty-state"><Search size={26}/><h3>No matching demo products</h3><p>Try a broader search such as Apple, Sony, gaming or laptop.</p><Link href="/" className="text-link">Back to overview <ArrowRight size={15}/></Link></div>}
 </div>;
}
