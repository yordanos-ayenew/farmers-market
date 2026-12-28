import Link from "next/link";
import { LeafMark, PinIcon } from "@/components/icons/market-icons";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-about">
          <Link className="footer-brand" href="/" aria-label="Farmers Market home">
            <span className="brand-mark"><LeafMark /></span>
            <span>Farmers Market</span>
          </Link>
          <p>Good food grows close to home. Browse local produce and order directly from the farmers who grow it.</p>
        </div>

        <div className="footer-column">
          <h2>Our market</h2>
          <p><PinIcon /> Local Ethiopian farms</p>
          <p>Pickup arranged with each farmer</p>
          <p>Prices shown in Ethiopian birr</p>
        </div>

        <div className="footer-column footer-links">
          <h2>Explore</h2>
          <Link href="/#market">Browse products</Link>
          <Link href="/#top">Back to top</Link>
          <Link href="/#pickup">Pickup ordering</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Farmers Market</span>
        <span>Fresh from local farms · Pickup only</span>
      </div>
    </footer>
  );
}
