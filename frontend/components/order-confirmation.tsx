"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { mockProducts, type MockOrder } from "@/lib/mock-data";
import { getLastMockOrder } from "@/lib/cart-storage";
import { PinIcon } from "@/components/icons/market-icons";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

export default function OrderConfirmation() {
  const [order, setOrder] = useState<MockOrder | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  function loadConfirmation() {
    setLoading(true);
    setError(null);
    try {
      setOrder(getLastMockOrder());
    } catch {
      setError("We could not load your order confirmation. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (active) loadConfirmation();
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="page-shell">
      <SiteHeader />
      <main className="order-main confirmation-main">
        <p className="confirmation-kicker">Pickup request</p>
        {loading ? (
          <div className="order-skeleton-layout" role="status" aria-label="Loading order confirmation">
            <div className="skeleton-card skeleton-tall" />
            <div className="skeleton-card skeleton-tall" />
          </div>
        ) : error ? (
          <section className="order-empty-state" role="alert">
            <h1>Could not load confirmation</h1>
            <p>{error}</p>
            <button type="button" className="retry-button" onClick={loadConfirmation}>Try again</button>
          </section>
        ) : !order ? (
          <section className="order-empty-state">
            <h1>No recent order found</h1>
            <p>Choose products from the market to place a pickup order.</p>
            <Link href="/#market">Browse products</Link>
          </section>
        ) : (
          <div className="confirmation-layout">
            <section className="confirmation-success-card">
              <span className="success-check" aria-hidden="true">✓</span>
              <h1>Order placed!</h1>
              <p>{order.farmerName} has received your request. Wait for confirmation before heading to the farm.</p>
              <div className="confirmation-id-row"><strong>#{order.id}</strong><span className="pending-badge">Pending</span></div>
              <div className="confirmation-actions">
                <Link className="primary-small-link" href="/orders">My orders</Link>
                <Link className="secondary-small-link" href={`/orders/${order.id}`}>Order details</Link>
                <Link className="secondary-small-link" href="/#market">Browse market</Link>
              </div>
            </section>
            <div className="confirmation-order-column">
              <section className="confirmation-items-card" aria-label="Order items">
                <div className="order-group-heading">
                  <h2>Items from {order.farmerName}</h2>
                  <p>{order.items.length ? `${order.items[0].productName} · ${order.fulfillment} order` : "Pickup order"}</p>
                </div>
                <div className="order-line-list">
                  {order.items.map((item) => {
                    const product = mockProducts.find((candidate) => candidate.id === item.productId);
                    return (
                      <article className="order-line confirmation-line" key={item.id}>
                        <div className="order-line-image">
                          {product?.imageUrl ? <Image src={product.imageUrl} alt="" fill sizes="64px" /> : <span aria-hidden="true">🌿</span>}
                        </div>
                        <div className="order-line-copy"><h3>{item.productName}</h3><p>{item.quantity} {item.unit} × {item.unitPriceEtb} ETB</p></div>
                        <div className="order-line-end"><strong>{item.lineTotalEtb} ETB</strong></div>
                      </article>
                    );
                  })}
                </div>
                <div className="confirmation-total"><span>Total</span><strong>{order.totalAmountEtb} ETB</strong></div>
              </section>
              <aside className="pickup-card order-pickup-card">
                <p className="pickup-card-title"><PinIcon /> Pickup only</p>
                <p className="pickup-location">{order.farmerName} farm gate</p>
                <p className="pickup-description">Arrange a pickup time with the farmer after confirmation. Payment is handled outside Farmers Market.</p>
              </aside>
            </div>
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
