import Link from "next/link";
import Navbar from "@/components/navbar";
import { LeafMark } from "@/components/icons/market-icons";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="Farmers Market home">
        <span className="brand-mark"><LeafMark /></span>
        <span>Farmers Market</span>
      </Link>
      <Navbar />
    </header>
  );
}
