"use client";

import Link from "next/link";
import { DashboardSkeleton } from "../components/dashboard/DashboardSkeleton";
import { LowStockNotice } from "../components/dashboard/LowStockNotice";
import { RecentOrdersTable } from "../components/dashboard/RecentOrdersTable";
import { SummaryCard } from "../components/dashboard/SummaryCard";
import { WelcomeBanner } from "../components/dashboard/WelcomeBanner";
import { FarmerIcon } from "../components/navigation/FarmerIcon";
import { useFarmerDashboard } from "../hooks/useFarmerDashboard";

const MOCK_LOW_STOCK_THRESHOLD = 5;

export function FarmerDashboardPage() {
  const { products, orders, retry } = useFarmerDashboard();

  if (products.status === "loading" && orders.status === "loading") return <DashboardSkeleton />;

  const allProducts = products.status === "success" ? products.data : [];
  const allOrders = orders.status === "success" ? orders.data : [];
  const activeProductCount = allProducts.filter((product) => product.isActive).length;
  const pendingOrderCount = allOrders.filter((order) => order.status === "Pending").length;
  const confirmedOrderCount = allOrders.filter((order) => order.status === "Confirmed").length;
  const currentOrderCount = pendingOrderCount + confirmedOrderCount;
  const lowStockProducts = allProducts.filter((product) => product.isActive && product.stockQuantity > 0 && product.stockQuantity <= MOCK_LOW_STOCK_THRESHOLD);
  const recentOrders = [...allOrders].sort((left, right) => Date.parse(right.createdUtc) - Date.parse(left.createdUtc)).slice(0, 5);

  return (
    <div className="space-y-8">
      <WelcomeBanner />
      <div className="grid gap-5 sm:grid-cols-2">
        <SummaryCard error={products.status === "error"} helper="Available in the market" icon="box" label="Active products" onRetry={retry} tone="green" value={activeProductCount} />
        <SummaryCard error={orders.status === "error"} helper={`${pendingOrderCount} pending · ${confirmedOrderCount} confirmed`} icon="clipboard" label="Current orders" onRetry={retry} tone="amber" value={currentOrderCount} />
      </div>

      {products.status === "success" && allProducts.length === 0 ? <section className="rounded-[var(--farmer-radius-card)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)] p-6 text-center"><p className="font-medium">You haven’t listed any products yet.</p><Link className="mt-3 inline-flex min-h-11 items-center rounded-[var(--farmer-radius-control)] bg-[var(--farmer-green-800)] px-4 font-semibold text-white" href="/farmer/products">Manage products</Link></section> : null}
      {products.status === "success" ? <LowStockNotice products={lowStockProducts} /> : null}

      <section aria-labelledby="recent-orders-heading">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4"><div><h2 className="text-3xl font-semibold tracking-tight" id="recent-orders-heading">Recent pickup orders</h2><p className="mt-1 text-[var(--farmer-muted)]">The latest activity from your customers.</p></div><Link className="inline-flex min-h-11 items-center gap-2 rounded-[var(--farmer-radius-control)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)] px-4 font-semibold text-[var(--farmer-green-800)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--farmer-green-700)]" href="/farmer/orders">View all orders <FarmerIcon className="size-4" name="chevron" /></Link></div>
        {orders.status === "error" ? <div className="rounded-[var(--farmer-radius-card)] border border-[var(--farmer-danger-bg)] bg-[var(--farmer-surface)] p-6"><p className="font-medium text-[var(--farmer-danger-text)]">Couldn’t load recent orders.</p><button className="mt-3 min-h-11 rounded-[var(--farmer-radius-control)] border border-[var(--farmer-border)] px-4 font-semibold text-[var(--farmer-green-800)]" onClick={retry} type="button">Try again</button></div> : <RecentOrdersTable orders={recentOrders} />}
      </section>

      <div className="flex items-center gap-3 text-[var(--farmer-muted)]"><FarmerIcon className="size-6 text-[var(--farmer-green-700)]" name="box" /><span>Keep your catalogue current.</span><Link className="font-semibold text-[var(--farmer-green-700)]" href="/farmer/products">Manage products</Link></div>
    </div>
  );
}
