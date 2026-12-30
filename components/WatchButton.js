 "use client";
import { useEffect,useState } from "react";
import { Bookmark, Check } from "lucide-react";
export default function WatchButton({productId}) {
 const [saved,setSaved]=useState(false);
 useEffect(()=>{try{setSaved(JSON.parse(localStorage.getItem("radardrop-watchlist")||"[]").includes(productId))}catch{}},[productId]);
 function toggle(){let list=[];try{list=JSON.parse(localStorage.getItem("radardrop-watchlist")||"[]")}catch{};list=saved?list.filter(x=>x!==productId):[...new Set([...list,productId])];localStorage.setItem("radardrop-watchlist",JSON.stringify(list));setSaved(!saved)}
 return <button className={`watch-button ${saved?"saved":""}`} onClick={toggle}>{saved?<Check size={16}/>:<Bookmark size={16}/>} {saved?"Saved to watchlist":"Track product"}</button>;
}
