import Link from "next/link";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

export default function ProductNotFound() {
  return (
    <div className="page-shell">
      <SiteHeader />
      <main className="order-main">
        <section className="order-empty-state">
          <h1>Product unavailable</h1>
          <p>This product could not be found or is no longer listed by the farmer.</p>
          <Link href="/#market">Browse market</Link>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
