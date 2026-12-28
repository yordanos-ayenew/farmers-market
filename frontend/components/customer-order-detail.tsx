"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { cancelCustomerOrder, getCustomerOrderById } from "@/lib/cart-storage";
import { mockProducts, mockUsers, type MockOrder } from "@/lib/mock-data";
import { PinIcon } from "@/components/icons/market-icons";
import OrderStatusBadge, { getOrderStatusDescription } from "@/components/order-status-badge";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

function formatOrderTimestamp(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "Recent";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}

export default function CustomerOrderDetail({ orderId }: { orderId: string }) {
  const [order, setOrder] = useState<MockOrder | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [confirmingCancel, setConfirmingCancel] = useState(false);
  const [cancelling, setCancelling] = useState(false);
  const [actionMessage, setActionMessage] = useState<{ kind: "success" | "error"; text: string } | null>(null);

  const loadOrder = useCallback(() => {
    setLoading(true);
    setError(null);
    try {
      const found = getCustomerOrderById(orderId);
      setOrder(found);
    } catch {
      setError("We could not load this order right now. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [orderId]);

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (active) loadOrder();
    });
    return () => {
      active = false;
    };
  }, [loadOrder]);

  function handleConfirmCancel() {
    if (!order || cancelling) return;
    setCancelling(true);
    setActionMessage(null);

    const result = cancelCustomerOrder(order.id);
    setCancelling(false);
    setConfirmingCancel(false);

    if (result.ok) {
      setOrder(result.order);
      setActionMessage({
        kind: "success",
        text: "Your order has been cancelled. Reserved stock has been released.",
      });
      return;
    }

    if (result.order) {
      setOrder(result.order);
    }
    setActionMessage({
      kind: "error",
      text:
        result.reason === "invalid_transition"
          ? "This order can no longer be cancelled because its status has already changed."
          : "Order could not be found.",
    });
  }

  const farmerLocation = order
    ? mockUsers.find((user) => user.id === order.farmerId)?.location ?? "Local farm"
    : "Local farm";

  return (
    <div className="page-shell">
      <SiteHeader />
      <main className="order-main">
        <Link className="continue-shopping" href="/orders">‹ My orders</Link>

        {loading ? (
          <div className="orders-skeleton-list" role="status" aria-label="Loading order details">
            <div className="skeleton-card skeleton-tall" />
            <div className="skeleton-card" />
          </div>
        ) : error ? (
          <section className="order-empty-state" role="alert">
            <h1>Could not load order</h1>
            <p>{error}</p>
            <button type="button" className="retry-button" onClick={loadOrder}>Try again</button>
          </section>
        ) : !order ? (
          <section className="order-empty-state">
            <h1>Order not found</h1>
            <p>We could not find order #{orderId}. It may belong to another account or no longer exist.</p>
            <Link href="/orders">Back to My orders</Link>
          </section>
        ) : (
          <>
            <div className="order-detail-header">
              <div>
                <p className="confirmation-kicker">Order details</p>
                <h1>Order #{order.id}</h1>
                <p className="order-detail-subtitle">
                  Placed {formatOrderTimestamp(order.createdAt)} · {order.farmerName}
                </p>
              </div>
              <OrderStatusBadge status={order.status} />
            </div>

            {actionMessage && (
              <p
                className={actionMessage.kind === "error" ? "auth-error-banner order-action-banner" : "auth-feedback order-action-banner"}
                role="status"
              >
                {actionMessage.text}
              </p>
            )}

            <div className="order-review-layout">
              <div className="order-review-primary">
                <section className="order-items-card" aria-labelledby="detail-items-title">
                  <div className="order-group-heading">
                    <h2 id="detail-items-title">Items from {order.farmerName}</h2>
                    <p>{getOrderStatusDescription(order.status)}</p>
                  </div>
                  <div className="order-line-list">
                    {order.items.map((item) => {
                      const product = mockProducts.find((candidate) => candidate.id === item.productId);
                      return (
                        <article className="order-line" key={item.id}>
                          <div className="order-line-image">
                            {product?.imageUrl ? (
                              <Image src={product.imageUrl} alt="" fill sizes="64px" />
                            ) : (
                              <span aria-hidden="true">🌿</span>
                            )}
                          </div>
                          <div className="order-line-copy">
                            <h3>{item.productName}</h3>
                            <p>{item.quantity} {item.unit} × {item.unitPriceEtb} ETB</p>
                          </div>
                          <div className="order-line-end">
                            <strong>{item.lineTotalEtb} ETB</strong>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </section>

                <aside className="pickup-card order-pickup-card">
                  <p className="pickup-card-title"><PinIcon /> Pickup only</p>
                  <p className="pickup-location">{order.farmerName} farm gate · {farmerLocation}</p>
                  <p className="pickup-description">
                    Arrange a pickup time with the farmer after confirmation. Payment is handled outside Farmers Market.
                  </p>
                </aside>
              </div>

              <aside className="order-summary-card" aria-label="Order summary and actions">
                <h2>Order summary</h2>
                <div className="order-summary-row">
                  <span>Status</span>
                  <OrderStatusBadge status={order.status} />
                </div>
                <div className="order-summary-row">
                  <span>Fulfillment</span>
                  <span>{order.fulfillment}</span>
                </div>
                <div className="order-total-row">
                  <span>Total</span>
                  <strong>{order.totalAmountEtb} ETB</strong>
                </div>

                {order.status === "Pending" ? (
                  <div className="cancel-order-section">
                    {!confirmingCancel ? (
                      <button
                        type="button"
                        className="cancel-order-button"
                        onClick={() => setConfirmingCancel(true)}
                      >
                        Cancel order
                      </button>
                    ) : (
                      <div className="cancel-confirm-box" role="region" aria-label="Confirm order cancellation">
                        <p>Cancel this pickup order? Reserved stock will be released and this order cannot be reopened.</p>
                        <div className="cancel-confirm-actions">
                          <button
                            type="button"
                            className="secondary-small-link"
                            onClick={() => setConfirmingCancel(false)}
                            disabled={cancelling}
                          >
                            Keep order
                          </button>
                          <button
                            type="button"
                            className="confirm-cancel-button"
                            onClick={handleConfirmCancel}
                            disabled={cancelling}
                          >
                            {cancelling ? "Cancelling..." : "Confirm cancellation"}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="payment-note">
                    {order.status === "Confirmed"
                      ? "This order has been confirmed by the farmer and can no longer be cancelled here."
                      : order.status === "Completed"
                        ? "This pickup order is complete."
                        : "This order was cancelled."}
                  </p>
                )}

                <p className="payment-note">Payment is made directly outside the app.</p>
              </aside>
            </div>
          </>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
