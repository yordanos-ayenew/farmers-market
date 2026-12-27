"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { OrderActionPanel } from "../components/orders/OrderActionPanel";
import { OrderInfoCards } from "../components/orders/OrderInfoCards";
import { OrderItemsTable } from "../components/orders/OrderItemsTable";
import { OrderProgressTracker } from "../components/orders/OrderProgressTracker";
import { OrderStatusPill } from "../components/orders/OrderStatusPill";
import { useFarmerOrder } from "../hooks/useFarmerOrder";
import { useFarmerOrderMutations } from "../hooks/useFarmerOrderMutations";
import { formatDate } from "../utils/date";
import { formatEtb } from "../utils/currency";

export function FarmerOrderDetailsPage({ orderId }: { orderId: string }) {
  const router = useRouter();
  const { status, order, retry } = useFarmerOrder(orderId);
  const { confirmOrder, completeOrder, isSubmitting } = useFarmerOrderMutations();
  const [actionError, setActionError] = useState<string | null>(null);

  if (status === "loading") return <div className="space-y-4">{Array.from({ length: 4 }, (_, i) => <div className="h-28 animate-pulse rounded-[var(--farmer-radius-card)] bg-[var(--farmer-surface)]" key={i} />)}</div>;
  if (status === "error" || order === null) return <section className="rounded-[var(--farmer-radius-card)] border border-[var(--farmer-danger-bg)] bg-[var(--farmer-surface)] p-6"><h1 className="text-2xl font-semibold text-[var(--farmer-danger-text)]">Order unavailable</h1><p className="mt-2 text-[var(--farmer-muted)]">This pickup order could not be loaded. It may have been removed or you may not have access.</p><div className="mt-4 flex gap-3"><button className="min-h-11 rounded-[var(--farmer-radius-control)] border border-[var(--farmer-border)] px-4 font-semibold" onClick={retry} type="button">Try again</button><Link className="inline-flex min-h-11 items-center rounded-[var(--farmer-radius-control)] px-4 font-semibold text-[var(--farmer-green-800)]" href="/farmer/orders">Back to orders</Link></div></section>;

  const runAction = async (action: () => Promise<unknown>) => {
    try { setActionError(null); await action(); router.refresh(); retry(); } catch (error) { setActionError(error instanceof Error ? error.message : "Couldn't update this order. Please try again."); retry(); }
  };

  return (
    <div className="space-y-6">
      <Link className="inline-flex items-center font-semibold text-[var(--farmer-green-700)]" href="/farmer/orders">← Back to orders</Link>
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold tracking-[0.14em] text-[var(--farmer-green-700)]">PICKUP ORDER</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Order {order.reference}</h1>
          <p className="mt-3 text-lg text-[var(--farmer-muted)]">Placed {formatDate(order.createdUtc)} · {formatEtb(order.totalAmountEtb)}</p>
        </div>
        <OrderStatusPill status={order.status} />
      </header>

      {actionError ? <p className="rounded-[var(--farmer-radius-control)] bg-[var(--farmer-danger-bg)] p-4 font-medium text-[var(--farmer-danger-text)]" role="alert">{actionError}</p> : null}

      <OrderProgressTracker status={order.status} />
      <OrderInfoCards order={order} />
      <OrderItemsTable items={order.items} totalAmountEtb={order.totalAmountEtb} />
      <OrderActionPanel isSubmitting={isSubmitting} onComplete={() => void runAction(() => completeOrder(order.id))} onConfirm={() => void runAction(() => confirmOrder(order.id))} orderId={order.id} status={order.status} />
    </div>
  );
}
