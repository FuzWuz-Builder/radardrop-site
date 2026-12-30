import Link from "next/link";
export default function NotFound(){return <div className="page-content"><div className="empty-state"><h1>Product not found</h1><p>This product is not in the current demo catalogue.</p><Link href="/" className="text-link">Return to RadarDrop</Link></div></div>}
