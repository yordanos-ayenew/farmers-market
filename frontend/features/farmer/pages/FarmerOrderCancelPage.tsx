"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { OrderStatusPill } from "../components/orders/OrderStatusPill";
import { useFarmerOrder } from "../hooks/useFarmerOrder";
import { useFarmerOrderMutations } from "../hooks/useFarmerOrderMutations";
import { formatEtb } from "../utils/currency";

export function FarmerOrderCancelPage({ orderId }: { orderId: string }) {
  const router = useRouter();
  const { status, order, retry } = useFarmerOrder(orderId);
  const { cancelOrder, isSubmitting } = useFarmerOrderMutations();
  const [mutationError, setMutationError] = useState<string | null>(null);

  if (status === "loading") return <div className="h-72 animate-pulse rounded-[var(--farmer-radius-card)] bg-[var(--farmer-surface)]" />;
  if (status === "error" || order === null) return <section className="rounded-[var(--farmer-radius-card)] border border-[var(--farmer-danger-bg)] bg-[var(--farmer-surface)] p-6"><h1 className="text-2xl font-semibold text-[var(--farmer-danger-text)]">Order unavailable</h1><p className="mt-2 text-[var(--farmer-muted)]">This pickup order could not be loaded.</p><div className="mt-4 flex gap-3"><button className="min-h-11 rounded-[var(--farmer-radius-control)] border border-[var(--farmer-border)] px-4 font-semibold" onClick={retry} type="button">Try again</button><Link className="inline-flex min-h-11 items-center px-4 font-semibold text-[var(--farmer-green-800)]" href="/farmer/orders">Back to orders</Link></div></section>;

  const canCancel = order.status === "Pending" || order.status === "Confirmed";
  const confirmCancellation = async () => {
    try {
      setMutationError(null);
      await cancelOrder(order.id);
      router.push(`/farmer/orders/${order.id}`);
      router.refresh();
    } catch (error) {
      setMutationError(error instanceof Error ? error.message : "Couldn't cancel this order. Please try again.");
    }
  };

  return (
    <div>
      <Link className="inline-flex items-center font-semibold text-[var(--farmer-green-700)]" href={`/farmer/orders/${order.id}`}>← Back to order {order.reference}</Link>
      <p className="mt-4 text-sm font-semibold tracking-[0.14em] text-[var(--farmer-green-700)]">PICKUP ORDER</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Cancel order</h1>
      <p className="mt-3 text-lg text-[var(--farmer-muted)]">Review the pickup request before cancelling.</p>

      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.7fr)_minmax(280px,0.7fr)]">
        <section className="rounded-[var(--farmer-radius-card)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)] p-7">
          <span className="grid size-14 place-items-center rounded-xl bg-[var(--farmer-danger-bg)] text-2xl text-[var(--farmer-danger-text)]">!</span>
          <h2 className="mt-6 text-3xl font-semibold">Cancel order {order.reference}?</h2>
          <p className="mt-4 text-lg text-[var(--farmer-muted)]">This will cancel the pickup request from {order.customerName}. The customer will not be able to collect this order, and a cancelled order cannot be reopened.</p>
          {!canCancel ? <p className="mt-4 rounded-[var(--farmer-radius-control)] bg-[var(--farmer-sage-50)] p-3 font-medium text-[var(--farmer-muted)]" role="status">This order is already {order.status.toLowerCase()} and can no longer be cancelled.</p> : null}
          {mutationError ? <p className="mt-4 rounded-[var(--farmer-radius-control)] bg-[var(--farmer-danger-bg)] p-3 font-medium text-[var(--farmer-danger-text)]" role="alert">{mutationError}</p> : null}
          <div className="mt-6 flex flex-wrap justify-end gap-3 border-t border-[var(--farmer-border)] pt-5">
            <Link className="inline-flex min-h-11 items-center rounded-[var(--farmer-radius-control)] border border-[var(--farmer-border)] px-4 font-semibold text-[var(--farmer-green-800)]" href={`/farmer/orders/${order.id}`}>Keep order</Link>
            <button className="min-h-11 rounded-[var(--farmer-radius-control)] bg-[var(--farmer-danger-text)] px-5 font-semibold text-white disabled:opacity-60" disabled={isSubmitting || !canCancel} onClick={() => void confirmCancellation()} type="button">{isSubmitting ? "Cancelling..." : "Cancel order"}</button>
          </div>
        </section>

        <aside className="rounded-[var(--farmer-radius-card)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)] p-6">
          <p className="text-sm font-semibold tracking-[0.14em] text-[var(--farmer-green-700)]">ORDER AFFECTED</p>
          <h2 className="mt-4 text-2xl font-semibold">{order.reference}</h2>
          <dl className="mt-4 space-y-3 text-[var(--farmer-muted)]">
            <div><dt className="text-sm">Customer</dt><dd className="font-medium text-[var(--farmer-text)]">{order.customerName}</dd></div>
            <div><dt className="text-sm">Total</dt><dd className="font-medium text-[var(--farmer-text)]">{formatEtb(order.totalAmountEtb)}</dd></div>
          </dl>
          <div className="mt-4"><OrderStatusPill status={order.status} /></div>
        </aside>
      </div>
    </div>
  );
}
