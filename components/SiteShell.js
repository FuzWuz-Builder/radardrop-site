 "use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Radar, LayoutDashboard, Tag, Activity, Bookmark, Search } from "lucide-react";
const links = [
  ["/","Overview",LayoutDashboard],
  ["/deals","Deals",Tag],
  ["/market","Market",Activity],
  ["/watchlist","Watchlist",Bookmark]
];
export function SiteShell({children}) {
  const path = usePathname();
  return <div className="app-frame">
    <aside className="sidebar">
      <Link href="/" className="brand"><span className="brand-mark"><Radar size={23}/></span><span>Radar<span className="brand-accent">Drop</span><small>PRICE INTELLIGENCE</small></span></Link>
      <div className="nav-label">WORKSPACE</div>
      <nav>{links.map(([href,label,Icon])=><Link key={href} href={href} className={`nav-link ${path===href ? "active":""}`}><Icon size={18}/>{label}{label==="Watchlist"&&<span className="nav-dot"/>}</Link>)}</nav>
      <div className="sidebar-bottom"><div className="signal-card"><span className="signal-dot"/> SYSTEM STATUS</div><p>Price signals, made clearer.</p><small>RADARDROP · SAMPLE BUILD</small></div>
    </aside>
    <main className="main-area">
      <header className="topbar"><div className="breadcrumb">RADARDROP <span>/</span> {path==="/"?"OVERVIEW":path.replace("/","").toUpperCase()}</div><Link className="top-search" href="/search"><Search size={16}/> Search products <kbd>/</kbd></Link><div className="avatar">RD</div></header>
      {children}
      <footer className="footer">RadarDrop <span>·</span> Sample data for demonstration. Not live retailer pricing or financial advice.</footer>
    </main>
  </div>;
}
