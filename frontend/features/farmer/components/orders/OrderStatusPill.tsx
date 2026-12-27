import type { OrderStatus } from "../../types/domain";

function statusClass(status: OrderStatus): string {
  if (status === "Pending") return "bg-[var(--farmer-amber-bg)] text-[var(--farmer-amber-text)]";
  if (status === "Cancelled") return "bg-[var(--farmer-danger-bg)] text-[var(--farmer-danger-text)]";
  return "bg-[var(--farmer-success-bg)] text-[var(--farmer-success-text)]";
}

export function OrderStatusPill({ status }: { status: OrderStatus }) {
  return <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold ${statusClass(status)}`}><span aria-hidden="true" className="size-1.5 rounded-full bg-current" />{status}</span>;
}
