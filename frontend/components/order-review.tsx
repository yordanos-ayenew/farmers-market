"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { getCartLines, placeMockOrder, removeFromCart, type CartLine } from "@/lib/cart-storage";
import { BasketIcon, PinIcon } from "@/components/icons/market-icons";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

function PickupNote({ farmerName, location }: { farmerName: string; location: string }) {
  return (
    <aside className="pickup-card order-pickup-card">
      <p className="pickup-card-title"><PinIcon /> Pickup only</p>
      <p className="pickup-location">{farmerName} farm gate · {location}</p>
      <p className="pickup-description">Arrange a pickup time with the farmer after confirmation. Payment is handled outside Farmers Market.</p>
    </aside>
  );
}

function OrderItems({ lines, onRemove }: { lines: CartLine[]; onRemove: (productId: string) => void }) {
  const farmer = lines[0]?.product;
  return (
    <section className="order-items-card" aria-labelledby="order-items-title">
      <div className="order-group-heading">
        <h2 id="order-items-title">Items from {farmer?.farmerName}</h2>
        <p>{farmer?.location} · One farmer per order</p>
      </div>
      <div className="order-line-list">
        {lines.map((line) => (
          <article className="order-line" key={line.productId}>
            <div className="order-line-image">
              {line.product.imageUrl ? <Image src={line.product.imageUrl} alt="" fill sizes="64px" /> : <span aria-hidden="true">🌿</span>}
            </div>
            <div className="order-line-copy">
              <h3>{line.product.name}</h3>
              <p>{line.quantity} {line.product.unit} × {line.product.priceEtb} ETB</p>
            </div>
            <div className="order-line-end">
              <strong>{line.lineTotalEtb} ETB</strong>
              <button type="button" onClick={() => onRemove(line.productId)} aria-label={`Remove ${line.product.name}`}>Remove</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function OrderReview() {
  const router = useRouter();
  const [lines, setLines] = useState<CartLine[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function loadCart() {
    setLoading(true);
    setLoadError(null);
    try {
      setLines(getCartLines());
    } catch {
      setLoadError("We could not load your current order. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (active) loadCart();
    });
    return () => {
      active = false;
    };
  }, []);

  const total = useMemo(() => lines.reduce((sum, line) => sum + line.lineTotalEtb, 0), [lines]);

  function removeItem(productId: string) {
    removeFromCart(productId);
    setLines(getCartLines());
    setError(null);
  }

  function placeOrder() {
    setSubmitting(true);
    setError(null);
    const order = placeMockOrder(lines);
    if (!order) {
      setError("We could not place this order. Please check product availability and try again.");
      setLines(getCartLines());
      setSubmitting(false);
      return;
    }
    router.push("/order/confirmation");
  }

  return (
    <div className="page-shell">
      <SiteHeader />
      <main className="order-main">
        <Link className="continue-shopping" href="/#market">‹ Continue shopping</Link>
        <div className="order-page-heading">
          <h1>Review your order</h1>
          <p>Check your items and pickup details before placing your order.</p>
        </div>
        {loading ? (
          <div className="order-skeleton-layout" role="status" aria-label="Loading your order">
            <div className="skeleton-card skeleton-tall" />
            <div className="skeleton-card" />
          </div>
        ) : loadError ? (
          <section className="order-empty-state" role="alert">
            <h2>Could not load your order</h2>
            <p>{loadError}</p>
            <button type="button" className="retry-button" onClick={loadCart}>Try again</button>
          </section>
        ) : lines.length === 0 ? (
          <section className="order-empty-state">
            <span className="empty-icon"><BasketIcon /></span>
            <h2>Your order is empty</h2>
            <p>Browse the market and add products from one farmer to get started.</p>
            <Link href="/#market">Browse products</Link>
          </section>
        ) : (
          <div className="order-review-layout">
            <div className="order-review-primary">
              <OrderItems lines={lines} onRemove={removeItem} />
              <PickupNote farmerName={lines[0].product.farmerName} location={lines[0].product.location} />
            </div>
            <aside className="order-summary-card" aria-label="Order summary">
              <h2>Order summary</h2>
              <div className="order-total-row"><span>Total</span><strong>{total} ETB</strong></div>
              {error && <p className="order-error" role="alert">{error}</p>}
              <button className="place-order-button" type="button" disabled={submitting} onClick={placeOrder}>{submitting ? "Placing order…" : "Place pickup order"}</button>
              <p className="payment-note">No payment is collected in this app.</p>
            </aside>
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
