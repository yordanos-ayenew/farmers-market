import { LeafMark, PinIcon } from "@/components/icons/market-icons";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-about">
          <a className="footer-brand" href="/" aria-label="Farmers Market home">
            <span className="brand-mark"><LeafMark /></span>
            <span>Farmers Market</span>
          </a>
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
          <a href="/#market">Browse products</a>
          <a href="/#top">Back to top</a>
          <a href="/#pickup">Pickup ordering</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Farmers Market</span>
        <span>Fresh from local farms · Pickup only</span>
      </div>
    </footer>
  );
}
