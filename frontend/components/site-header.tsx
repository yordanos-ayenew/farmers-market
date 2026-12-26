import Navbar from "@/components/navbar";
import { LeafMark } from "@/components/icons/market-icons";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Farmers Market home">
        <span className="brand-mark"><LeafMark /></span>
        <span>Farmers Market</span>
      </a>
      <Navbar />
    </header>
  );
}
