"use client";

import { OrdersEmptyState } from "../components/orders/OrdersEmptyState";
import { OrdersTable } from "../components/orders/OrdersTable";
import { OrdersTableSkeleton } from "../components/orders/OrdersTableSkeleton";
import { OrdersTableToolbar } from "../components/orders/OrdersTableToolbar";
import { OrderSummaryCards } from "../components/orders/OrderSummaryCards";
import { useFarmerOrders } from "../hooks/useFarmerOrders";

export function FarmerOrdersPage() {
  const { resource, search, setSearch, status, setStatus, filteredOrders, counts, clearFilters, retry } = useFarmerOrders();
  const allOrders = resource.status === "success" ? resource.data : [];
  const hasOrders = allOrders.length > 0;

  return (
    <div className="space-y-8">
      <header>
        <p className="text-sm font-semibold tracking-[0.14em] text-[var(--farmer-green-700)]">FARM PICKUP</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Pickup orders</h1>
        <p className="mt-3 text-lg text-[var(--farmer-muted)]">Review requests, confirm availability and close orders after pickup.</p>
      </header>

      {resource.status === "success" && hasOrders ? <OrderSummaryCards confirmed={counts.confirmed} pending={counts.pending} /> : null}
      <OrdersTableToolbar onSearchChange={setSearch} onStatusChange={setStatus} search={search} status={status} />

      {resource.status === "loading" ? <OrdersTableSkeleton /> : null}
      {resource.status === "error" ? <section className="rounded-[var(--farmer-radius-card)] border border-[var(--farmer-danger-bg)] bg-[var(--farmer-surface)] p-6"><p className="font-semibold text-[var(--farmer-danger-text)]">Could not load pickup orders.</p><p className="mt-1 text-[var(--farmer-muted)]">Check your connection and try again.</p><button className="mt-4 min-h-11 rounded-[var(--farmer-radius-control)] border border-[var(--farmer-border)] px-4 font-semibold text-[var(--farmer-green-800)]" onClick={retry} type="button">Try again</button></section> : null}
      {resource.status === "success" && !hasOrders ? <OrdersEmptyState /> : null}
      {resource.status === "success" && hasOrders && filteredOrders.length === 0 ? <OrdersEmptyState filtered onClearFilters={clearFilters} /> : null}
      {resource.status === "success" && filteredOrders.length > 0 ? <OrdersTable orders={filteredOrders} /> : null}
    </div>
  );
}

