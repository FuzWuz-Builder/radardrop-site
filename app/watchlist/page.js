
import WatchlistManager from "@/components/WatchlistManager";

export default function WatchlistPage() {
  return (
    <div className="page-content">
      <div className="page-intro">
        <div className="eyebrow">PERSONAL TRACKING</div>
        <h1>Your <span>watchlist.</span></h1>
        <p>Keep your favourite products together and follow their sample price movements.</p>
      </div>
      <WatchlistManager/>
    </div>
  );
}
