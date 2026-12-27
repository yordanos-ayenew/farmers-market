"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FarmerIcon } from "../components/navigation/FarmerIcon";
import { OrderStatusPill } from "../components/orders/OrderStatusPill";
import { useFarmerOrder } from "../hooks/useFarmerOrder";
import { useFarmerOrderMutations } from "../hooks/useFarmerOrderMutations";
import { formatEtb } from "../utils/currency";

export function FarmerOrderCancelPage({ orderId }: { orderId: string }) {
  const router = useRouter();
  const { status, order, retry } = useFarmerOrder(orderId);
  const { cancelOrder, isSubmitting } = useFarmerOrderMutations();
  const [mutationError, setMutationError] = useState<string | null>(null);

  if (status === "loading") return <div className="h-72 animate-pulse rounded-[var(--farmer-radius-card)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)]" />;
  if (status === "error" || order === null) return <section className="rounded-[var(--farmer-radius-card)] border border-[#efcfca] bg-[var(--farmer-surface)] p-6 shadow-[0_1px_2px_rgba(23,61,45,0.03)]"><p className="text-sm font-semibold tracking-[0.12em] text-[var(--farmer-danger-text)]">ORDER UNAVAILABLE</p><h1 className="mt-3 text-2xl font-semibold text-[var(--farmer-danger-text)]">Order unavailable</h1><p className="mt-2 text-[var(--farmer-muted)]">This pickup order could not be loaded.</p><div className="mt-5 flex flex-wrap gap-3"><button className="min-h-11 rounded-[var(--farmer-radius-control)] border border-[var(--farmer-border)] px-4 font-semibold text-[var(--farmer-green-800)] transition-colors hover:bg-[var(--farmer-sage-50)]" onClick={retry} type="button">Try again</button><Link className="inline-flex min-h-11 items-center rounded-[var(--farmer-radius-control)] px-4 font-semibold text-[var(--farmer-green-800)] transition-colors hover:bg-[var(--farmer-sage-50)]" href="/farmer/orders">Back to orders</Link></div></section>;

  const canCancel = order.status === "Pending" || order.status === "Confirmed";
  const confirmCancellation = async () => {
    try {
      setMutationError(null);
      await cancelOrder(order.id);
      router.push(`/farmer/orders/${order.id}`);
      router.refresh();
    } catch (error) {
      setMutationError(error instanceof Error ? error.message : "Could not cancel this order. Please try again.");
    }
  };

  return (
    <div className="space-y-6">
      <Link className="inline-flex items-center gap-1.5 font-semibold text-[var(--farmer-green-700)] transition-colors hover:text-[var(--farmer-green-800)]" href={`/farmer/orders/${order.id}`}><FarmerIcon className="size-4" name="arrow-left" /> Back to order {order.reference}</Link>
      <header>
        <p className="text-sm font-semibold tracking-[0.14em] text-[var(--farmer-green-700)]">PICKUP ORDER</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[var(--farmer-text)] sm:text-5xl">Cancel order</h1>
        <p className="mt-3 max-w-2xl text-lg text-[var(--farmer-muted)]">Review the pickup request before cancelling.</p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.7fr)_minmax(300px,0.72fr)]">
        <section className="rounded-[var(--farmer-radius-card)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)] p-7 shadow-[0_1px_2px_rgba(23,61,45,0.03)]">
          <span className="grid size-14 place-items-center rounded-2xl bg-[var(--farmer-danger-bg)] text-[var(--farmer-danger-text)]">
            <svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} viewBox="0 0 24 24" className="size-7">
              <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
              <line x1="12" y1="9" x2="12" y2="13" />
              <line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
          </span>
          <h2 className="mt-6 text-3xl font-semibold tracking-tight text-[var(--farmer-text)]">Cancel order {order.reference}?</h2>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-[var(--farmer-muted)]">This will cancel the pickup request from {order.customerName}. The customer will not be able to collect this order, and a cancelled order cannot be reopened.</p>
          {!canCancel ? <p className="mt-5 rounded-[var(--farmer-radius-control)] border border-[var(--farmer-border)] bg-[var(--farmer-sage-50)] p-4 font-medium text-[var(--farmer-muted)]" role="status">This order is already {order.status.toLowerCase()} and can no longer be cancelled.</p> : null}
          {mutationError ? <p className="mt-5 rounded-[var(--farmer-radius-control)] border border-[#efcfca] bg-[var(--farmer-danger-bg)] p-4 font-medium text-[var(--farmer-danger-text)]" role="alert">{mutationError}</p> : null}
          <div className="mt-8 flex flex-wrap justify-end gap-3 border-t border-[var(--farmer-border)] pt-5">
            <Link className="inline-flex min-h-11 items-center rounded-[var(--farmer-radius-control)] border border-[var(--farmer-border)] bg-white px-5 font-semibold text-[var(--farmer-green-800)] transition-colors hover:bg-[var(--farmer-sage-50)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--farmer-green-700)]" href={`/farmer/orders/${order.id}`}>Keep order</Link>
            <button className="inline-flex min-h-11 items-center rounded-[var(--farmer-radius-control)] bg-[var(--farmer-danger-text)] px-5 font-semibold text-white shadow-sm transition-colors hover:bg-[#74302a] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--farmer-danger-text)]" disabled={isSubmitting || !canCancel} onClick={() => void confirmCancellation()} type="button">{isSubmitting ? "Cancelling..." : "Cancel order"}</button>
          </div>
        </section>

        <aside className="rounded-[var(--farmer-radius-card)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)] p-6 shadow-[0_1px_2px_rgba(23,61,45,0.03)]">
          <p className="text-sm font-semibold tracking-[0.14em] text-[var(--farmer-green-700)]">ORDER AFFECTED</p>
          <h2 className="mt-4 text-2xl font-semibold text-[var(--farmer-text)]">{order.reference}</h2>
          <p className="mt-2 text-[15px] text-[var(--farmer-muted)]">
            {order.customerName} · {formatEtb(order.totalAmountEtb)}
          </p>
          <div className="mt-4"><OrderStatusPill status={order.status} /></div>
        </aside>
      </div>
    </div>
  );
}
