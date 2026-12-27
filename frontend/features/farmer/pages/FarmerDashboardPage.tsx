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

      {products.status === "success" && allProducts.length === 0 ? <section className="rounded-[var(--farmer-radius-card)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)] p-8 text-center shadow-[0_1px_2px_rgba(23,61,45,0.03)]"><div className="mx-auto grid size-14 place-items-center rounded-2xl bg-[var(--farmer-sage-100)] text-[var(--farmer-green-700)]"><FarmerIcon className="size-7" name="box" /></div><h2 className="mt-5 text-2xl font-semibold text-[var(--farmer-text)]">No products yet</h2><p className="mt-2 text-[var(--farmer-muted)]">You haven&apos;t listed any products yet.</p><Link className="mt-5 inline-flex min-h-11 items-center rounded-[var(--farmer-radius-control)] bg-[var(--farmer-green-800)] px-5 font-semibold text-white shadow-sm transition-colors hover:bg-[var(--farmer-green-700)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--farmer-green-700)]" href="/farmer/products">Manage products</Link></section> : null}
      {products.status === "success" ? <LowStockNotice products={lowStockProducts} /> : null}

      <section aria-labelledby="recent-orders-heading" className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4"><div><h2 className="text-3xl font-semibold tracking-tight text-[var(--farmer-text)]" id="recent-orders-heading">Recent pickup orders</h2><p className="mt-2 text-[var(--farmer-muted)]">The latest activity from your customers.</p></div><Link className="inline-flex min-h-11 items-center gap-2 rounded-[var(--farmer-radius-control)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)] px-4 font-semibold text-[var(--farmer-green-800)] shadow-[0_1px_2px_rgba(23,61,45,0.02)] transition-colors hover:bg-[var(--farmer-sage-50)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--farmer-green-700)]" href="/farmer/orders">View all orders <FarmerIcon className="size-4" name="chevron" /></Link></div>
        {orders.status === "error" ? <div className="rounded-[var(--farmer-radius-card)] border border-[#efcfca] bg-[var(--farmer-surface)] p-6 shadow-[0_1px_2px_rgba(23,61,45,0.03)]"><p className="font-semibold text-[var(--farmer-danger-text)]">Couldn&apos;t load recent orders.</p><p className="mt-1 text-[var(--farmer-muted)]">Check your connection and try again.</p><button className="mt-4 min-h-11 rounded-[var(--farmer-radius-control)] border border-[var(--farmer-border)] px-4 font-semibold text-[var(--farmer-green-800)] transition-colors hover:bg-[var(--farmer-sage-50)]" onClick={retry} type="button">Try again</button></div> : <RecentOrdersTable orders={recentOrders} />}
      </section>

      <div className="flex flex-wrap items-center gap-3 rounded-[var(--farmer-radius-card)] border border-transparent px-1 py-1 text-[var(--farmer-muted)]"><span className="grid size-10 place-items-center rounded-xl bg-[var(--farmer-sage-100)] text-[var(--farmer-green-700)]"><FarmerIcon className="size-5" name="box" /></span><span>Keep your catalogue current.</span><Link className="font-semibold text-[var(--farmer-green-700)] underline decoration-[var(--farmer-green-700)]/30 underline-offset-4 transition-colors hover:text-[var(--farmer-green-800)]" href="/farmer/products">Manage products</Link></div>
    </div>
  );
}
