import Link from "next/link";
import type { OrderStatus } from "../../types/domain";
import { getAvailableOrderActions } from "../../utils/orderStatus";

interface OrderActionPanelProps {
  orderId: string;
  status: OrderStatus;
  isSubmitting: boolean;
  onConfirm: () => void;
  onComplete: () => void;
}

export function OrderActionPanel({ orderId, status, isSubmitting, onConfirm, onComplete }: OrderActionPanelProps) {
  const actions = getAvailableOrderActions(status);

  if (actions.length === 0) {
    return (
      <section className="rounded-[var(--farmer-radius-card)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)] p-6">
        <p className="text-sm font-semibold tracking-[0.12em] text-[var(--farmer-green-700)]">{status === "Completed" ? "ORDER COMPLETED" : "ORDER CLOSED"}</p>
        <h2 className="mt-3 text-2xl font-semibold">{status === "Completed" ? "Order completed" : "Order closed"}</h2>
        <p className="mt-3 text-[var(--farmer-muted)]">{status === "Completed" ? "This pickup was completed. No further actions are available." : "This order was cancelled. No further actions are available."}</p>
      </section>
    );
  }

  const isPending = status === "Pending";
  return (
    <section className="rounded-[var(--farmer-radius-card)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)] p-6">
      <p className="text-sm font-semibold tracking-[0.12em] text-[var(--farmer-green-700)]">{isPending ? "REVIEW THIS REQUEST" : "READY FOR PICKUP"}</p>
      <h2 className="mt-3 text-2xl font-semibold">{isPending ? "Review this request" : "Ready for pickup"}</h2>
      <p className="mt-3 text-[var(--farmer-muted)]">{isPending ? "Confirm the order if you can prepare it for pickup, or cancel it if you cannot fulfill it." : "Mark the order as completed after the customer picks it up. Cancel only if the pickup cannot happen."}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        {isPending ? <button className="min-h-11 rounded-[var(--farmer-radius-control)] bg-[var(--farmer-green-800)] px-5 font-semibold text-white disabled:opacity-60" disabled={isSubmitting} onClick={onConfirm} type="button">{isSubmitting ? "Saving..." : "Confirm order"}</button> : <button className="min-h-11 rounded-[var(--farmer-radius-control)] bg-[var(--farmer-green-800)] px-5 font-semibold text-white disabled:opacity-60" disabled={isSubmitting} onClick={onComplete} type="button">{isSubmitting ? "Saving..." : "Mark completed"}</button>}
        <Link className="inline-flex min-h-11 items-center rounded-[var(--farmer-radius-control)] border border-[var(--farmer-danger-bg)] px-5 font-semibold text-[var(--farmer-danger-text)]" href={`/farmer/orders/${orderId}/cancel`}>Cancel order</Link>
      </div>
    </section>
  );
}
