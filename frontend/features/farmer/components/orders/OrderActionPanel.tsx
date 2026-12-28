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

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2.4}
      viewBox="0 0 24 24"
      className="size-4"
    >
      <path d="m5 13 4 4L19 7" />
    </svg>
  );
}

export function OrderActionPanel({ orderId, status, isSubmitting, onConfirm, onComplete }: OrderActionPanelProps) {
  const actions = getAvailableOrderActions(status);

  /* Terminal states — no actions */
  if (actions.length === 0) {
    const isCompleted = status === "Completed";
    return (
      <section className="rounded-[var(--farmer-radius-card)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)] p-6 shadow-[0_1px_2px_rgba(23,61,45,0.03)]">
        <p className="text-sm font-semibold tracking-[0.12em] text-[var(--farmer-green-700)]">
          {isCompleted ? "ORDER COMPLETED" : "ORDER CLOSED"}
        </p>
        <h2 className="mt-3 text-xl font-semibold text-[var(--farmer-text)]">
          {isCompleted ? "Order completed" : "Order closed"}
        </h2>
        <p className="mt-2 text-[15px] leading-6 text-[var(--farmer-muted)]">
          {isCompleted
            ? "The customer has collected this order. No further actions are available."
            : "This order was cancelled. No further actions are available."}
        </p>
      </section>
    );
  }

  const isPending = status === "Pending";

  return (
    <section className="rounded-[var(--farmer-radius-card)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)] p-6 shadow-[0_1px_2px_rgba(23,61,45,0.03)]">
      <p className="text-sm font-semibold tracking-[0.12em] text-[var(--farmer-green-700)]">
        {isPending ? "REVIEW THIS REQUEST" : "READY FOR PICKUP"}
      </p>
      <h2 className="mt-3 text-xl font-semibold text-[var(--farmer-text)]">
        {isPending ? "Review this request" : "Ready for pickup"}
      </h2>
      <p className="mt-2 text-[15px] leading-6 text-[var(--farmer-muted)]">
        {isPending
          ? "Confirm once you can fulfill the order, or cancel if it can't be filled."
          : "Mark as completed only after the customer collects the order."}
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        {/* Primary action */}
        {isPending ? (
          <button
            className="inline-flex min-h-10 items-center gap-2 rounded-[var(--farmer-radius-control)] bg-[var(--farmer-green-800)] px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[var(--farmer-green-700)] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--farmer-green-700)]"
            disabled={isSubmitting}
            onClick={onConfirm}
            type="button"
          >
            <CheckIcon />
            {isSubmitting ? "Saving..." : "Confirm order"}
          </button>
        ) : (
          <button
            className="inline-flex min-h-10 items-center gap-2 rounded-[var(--farmer-radius-control)] bg-[var(--farmer-green-800)] px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[var(--farmer-green-700)] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--farmer-green-700)]"
            disabled={isSubmitting}
            onClick={onComplete}
            type="button"
          >
            <CheckIcon />
            {isSubmitting ? "Saving..." : "Mark completed"}
          </button>
        )}

        {/* Cancel — plain text link, matches Figma */}
        <Link
          className="inline-flex min-h-10 items-center px-2 text-sm font-semibold text-[var(--farmer-danger-text)] underline-offset-4 transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--farmer-danger-text)]"
          href={`/farmer/orders/${orderId}/cancel`}
        >
          Cancel order
        </Link>
      </div>
    </section>
  );
}
