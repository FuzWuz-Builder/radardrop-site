import "./globals.css";
import { SiteShell } from "@/components/SiteShell";

export const metadata = {
  title: "RadarDrop — Know when the price is right",
  description: "Track product prices, understand market movement and make more informed buying decisions."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body><SiteShell>{children}</SiteShell></body>
    </html>
  );
}
