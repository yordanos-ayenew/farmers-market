import HeroBanner from "@/components/hero-banner";
import ProductCatalogue from "@/components/product-catalogue";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

export default function MarketLandingPage() {
  return (
    <div id="top" className="page-shell">
      <SiteHeader />
      <main>
        <HeroBanner />
        <ProductCatalogue />
      </main>
      <SiteFooter />
    </div>
  );
}
