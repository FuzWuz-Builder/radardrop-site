import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, ArrowRight } from "lucide-react";
import { money } from "@/lib/products";
export default function ProductCard({product}) {
 const down=product.change<0;
 return <Link href={`/product/${product.id}`} className="product-card">
  <div className="product-icon">{product.category==="Graphics cards"?"GPU":product.category==="Phones"?"PH":product.category==="Gaming"?"GM":product.category==="Laptops"?"PC":product.category==="Audio"?"AU":"TV"}</div>
  <div className="product-main"><div className="product-name">{product.name}</div><div className="product-meta">{product.brand} <span>·</span> {product.category}</div></div>
  <div className="product-price"><strong>{money(product.price)}</strong><span className={down?"change down":"change up"}>{down?<ArrowDownRight size={14}/>:<ArrowUpRight size={14}/>} {Math.abs(product.change).toFixed(1)}%</span></div>
  <ArrowRight className="card-arrow" size={17}/>
 </Link>;
}
