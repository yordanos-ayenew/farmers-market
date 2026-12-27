import type { OrderStatus } from "../../types/domain";

const steps = ["Order placed", "Order confirmed", "Ready for pickup"] as const;

function stepState(status: OrderStatus): [boolean, boolean, boolean] {
  if (status === "Pending") return [true, false, false];
  if (status === "Confirmed") return [true, true, false];
  if (status === "Completed") return [true, true, true];
  return [true, false, false]; // Cancelled: placed done, rest closed by cancellation context
}

export function OrderProgressTracker({ status }: { status: OrderStatus }) {
  const [placed, confirmed, completed] = stepState(status);
  const done = [placed, confirmed, completed];
  const labels = status === "Cancelled" ? ["Order placed", "Cancelled", "Closed"] as const : steps;
  const cancelledDone = status === "Cancelled" ? [true, true, true] as const : done;

  return (
    <section className="rounded-[var(--farmer-radius-card)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)] p-6">
      <h2 className="text-2xl font-semibold">Pickup progress</h2>
      <ol className="mt-6 grid gap-4 md:grid-cols-3">
        {labels.map((label, index) => {
          const isDone = cancelledDone[index];
          const isCurrent = (status === "Pending" && index === 0) || (status === "Confirmed" && index === 1) || (status === "Completed" && index === 2) || (status === "Cancelled" && index === 1);
          return (
            <li className="flex items-start gap-3" key={label}>
              <span className={`mt-0.5 grid size-8 shrink-0 place-items-center rounded-full text-sm font-semibold ${isDone ? "bg-[var(--farmer-green-800)] text-white" : "bg-[var(--farmer-sage-100)] text-[var(--farmer-muted)]"} ${isCurrent ? "ring-4 ring-[var(--farmer-sage-100)]" : ""}`}>{index + 1}</span>
              <div>
                <p className={`font-semibold ${isDone ? "text-[var(--farmer-text)]" : "text-[var(--farmer-muted)]"}`}>{label}</p>
                <p className="text-sm text-[var(--farmer-muted)]">{isDone ? (isCurrent ? "Current stage" : "Completed") : "Upcoming"}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
