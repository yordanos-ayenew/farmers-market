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
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[var(--farmer-text)] sm:text-5xl">Pickup orders</h1>
        <p className="mt-3 max-w-2xl text-lg text-[var(--farmer-muted)]">Review requests, confirm availability and close orders after pickup.</p>
      </header>

      {resource.status === "success" && hasOrders ? <OrderSummaryCards confirmed={counts.confirmed} pending={counts.pending} /> : null}
      <OrdersTableToolbar onSearchChange={setSearch} onStatusChange={setStatus} search={search} status={status} />

      {resource.status === "loading" ? <OrdersTableSkeleton /> : null}
      {resource.status === "error" ? <section className="rounded-[var(--farmer-radius-card)] border border-[#efcfca] bg-[var(--farmer-surface)] p-6 shadow-[0_1px_2px_rgba(23,61,45,0.03)]"><p className="font-semibold text-[var(--farmer-danger-text)]">Could not load pickup orders.</p><p className="mt-1 text-[var(--farmer-muted)]">Check your connection and try again.</p><button className="mt-4 min-h-11 rounded-[var(--farmer-radius-control)] border border-[var(--farmer-border)] bg-white px-4 font-semibold text-[var(--farmer-green-800)] transition-colors hover:bg-[var(--farmer-sage-50)]" onClick={retry} type="button">Try again</button></section> : null}
      {resource.status === "success" && !hasOrders ? <OrdersEmptyState /> : null}
      {resource.status === "success" && hasOrders && filteredOrders.length === 0 ? <OrdersEmptyState filtered onClearFilters={clearFilters} /> : null}
      {resource.status === "success" && filteredOrders.length > 0 ? <OrdersTable orders={filteredOrders} /> : null}
    </div>
  );
}
