"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { getCustomerOrders } from "@/lib/cart-storage";
import type { MockOrder, OrderStatus } from "@/lib/mock-data";
import { BasketIcon } from "@/components/icons/market-icons";
import OrderStatusBadge from "@/components/order-status-badge";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

const STATUS_FILTERS: Array<"All" | OrderStatus> = ["All", "Pending", "Confirmed", "Completed", "Cancelled"];

function formatOrderDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "Recent";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

function summarizeItems(order: MockOrder): string {
  if (order.items.length === 0) return "No items";
  const first = order.items[0];
  if (order.items.length === 1) {
    return `${first.quantity} ${first.unit} ${first.productName}`;
  }
  return `${first.productName} + ${order.items.length - 1} more`;
}

export default function CustomerOrders() {
  const [orders, setOrders] = useState<MockOrder[]>([]);
  const [statusFilter, setStatusFilter] = useState<"All" | OrderStatus>("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  function loadOrders() {
    setLoading(true);
    setError(null);
    try {
      setOrders(getCustomerOrders());
    } catch {
      setError("We could not load your orders right now. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (active) loadOrders();
    });
    return () => {
      active = false;
    };
  }, []);

  const filteredOrders = useMemo(() => {
    if (statusFilter === "All") return orders;
    return orders.filter((order) => order.status === statusFilter);
  }, [orders, statusFilter]);

  return (
    <div className="page-shell">
      <SiteHeader />
      <main className="order-main">
        <Link className="continue-shopping" href="/#market">‹ Browse market</Link>
        <div className="order-page-heading">
          <h1>My orders</h1>
          <p>Track your pickup requests and view details for each farm order.</p>
        </div>

        {!loading && !error && orders.length > 0 && (
          <div className="filter-row orders-filter-row" aria-label="Filter orders by status">
            {STATUS_FILTERS.map((status) => (
              <button
                key={status}
                type="button"
                className={`filter-chip ${statusFilter === status ? "selected" : ""}`}
                aria-pressed={statusFilter === status}
                onClick={() => setStatusFilter(status)}
              >
                {status}
              </button>
            ))}
          </div>
        )}

        {loading ? (
          <div className="orders-skeleton-list" role="status" aria-label="Loading orders">
            <div className="skeleton-card" />
            <div className="skeleton-card" />
            <div className="skeleton-card" />
          </div>
        ) : error ? (
          <section className="order-empty-state" role="alert">
            <h2>Could not load orders</h2>
            <p>{error}</p>
            <button type="button" className="retry-button" onClick={loadOrders}>Try again</button>
          </section>
        ) : orders.length === 0 ? (
          <section className="order-empty-state">
            <span className="empty-icon"><BasketIcon /></span>
            <h2>No orders yet</h2>
            <p>Browse local produce and place your first pickup order from a nearby farmer.</p>
            <Link href="/#market">Browse market</Link>
          </section>
        ) : filteredOrders.length === 0 ? (
          <section className="order-empty-state">
            <h2>No {statusFilter.toLowerCase()} orders</h2>
            <p>You do not have any orders with the {statusFilter} status right now.</p>
            <button type="button" className="retry-button" onClick={() => setStatusFilter("All")}>Show all orders</button>
          </section>
        ) : (
          <div className="orders-list" aria-label="Customer order history">
            {filteredOrders.map((order) => (
              <article className="customer-order-card" key={order.id}>
                <div className="customer-order-top">
                  <div>
                    <p className="customer-order-id">#{order.id}</p>
                    <h2>{order.farmerName}</h2>
                  </div>
                  <OrderStatusBadge status={order.status} />
                </div>

                <div className="customer-order-meta">
                  <span>{summarizeItems(order)}</span>
                  <span>·</span>
                  <span>{formatOrderDate(order.createdAt)}</span>
                  <span>·</span>
                  <span>{order.fulfillment}</span>
                </div>

                <div className="customer-order-bottom">
                  <div className="customer-order-total">
                    <span>Total</span>
                    <strong>{order.totalAmountEtb} ETB</strong>
                  </div>
                  <Link className="secondary-small-link customer-order-link" href={`/orders/${order.id}`}>
                    View details
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
