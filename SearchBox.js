 "use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, ArrowRight } from "lucide-react";
export default function SearchBox({large=false}) {
 const [q,setQ]=useState(""); const router=useRouter();
 function submit(e){e.preventDefault();if(q.trim())router.push(`/search?q=${encodeURIComponent(q.trim())}`)}
 return <form onSubmit={submit} className={`search-box ${large?"search-large":""}`}><Search size={large?21:18}/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search a product, brand or model..." aria-label="Search products"/><button aria-label="Search"><span>{large?"Analyse product":"Search"}</span><ArrowRight size={16}/></button></form>;
}
