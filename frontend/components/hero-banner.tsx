import { PinIcon } from "@/components/icons/market-icons";

export default function HeroBanner() {
  return (
    <section id="pickup" className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow"><PinIcon /> The Ethiopian local market</p>
        <h1 id="hero-title">From local farms<br className="desktop-break" /> to your table.</h1>
        <p className="hero-description">Find seasonal food, meet the farmers who grow it, and pick up your order directly.</p>
        <span className="pickup-pill">Pickup only</span>
      </div>
      <div className="hero-image" role="img" aria-label="Fresh vegetables at a local market" />
    </section>
  );
}
