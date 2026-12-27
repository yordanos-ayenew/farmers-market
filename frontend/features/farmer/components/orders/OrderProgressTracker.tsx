import type { OrderStatus } from "../../types/domain";

const STEPS = ["Pending", "Confirmed", "Completed"] as const;

function activeStep(status: OrderStatus): 0 | 1 | 2 {
  if (status === "Confirmed") return 1;
  if (status === "Completed") return 2;
  return 0; // Pending or Cancelled — treat Cancelled as step 0 for the bar
}

export function OrderProgressTracker({ status }: { status: OrderStatus }) {
  const active = activeStep(status);
  const isCancelled = status === "Cancelled";

  return (
    <section
      className="rounded-[var(--farmer-radius-card)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)] p-6 shadow-[0_1px_2px_rgba(23,61,45,0.03)]"
      aria-label="Pickup progress"
    >
      {/* Status pill aligned right */}
      <div className="mb-5 flex items-center justify-between gap-3">
        <p className="text-sm font-semibold tracking-[0.12em] text-[var(--farmer-green-700)]">
          Pickup progress
        </p>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold ${
            isCancelled
              ? "bg-[var(--farmer-danger-bg)] text-[var(--farmer-danger-text)]"
              : status === "Pending"
              ? "bg-[var(--farmer-amber-bg)] text-[var(--farmer-amber-text)]"
              : status === "Confirmed"
              ? "bg-[var(--farmer-success-bg)] text-[var(--farmer-success-text)]"
              : "bg-[var(--farmer-sage-100)] text-[var(--farmer-green-800)]"
          }`}
        >
          <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
          {status}
        </span>
      </div>

      {/* Horizontal stepper */}
      <ol className="relative flex items-center" aria-label="Order stages">
        {STEPS.map((step, index) => {
          const isDone = !isCancelled && index <= active;
          const isCurrent = !isCancelled && index === active;
          const isLast = index === STEPS.length - 1;

          return (
            <li
              key={step}
              className={`flex items-center ${isLast ? "flex-none" : "flex-1"}`}
            >
              {/* Circle */}
              <span className="flex shrink-0 flex-col items-center gap-2">
                <span
                  className={`grid size-8 place-items-center rounded-full text-sm font-semibold transition-colors
                    ${isDone
                      ? "bg-[var(--farmer-green-800)] text-white"
                      : "bg-[var(--farmer-sage-100)] text-[var(--farmer-muted)]"
                    }
                    ${isCurrent ? "ring-4 ring-[var(--farmer-sage-100)]" : ""}`}
                  aria-current={isCurrent ? "step" : undefined}
                >
                  {isDone && !isCurrent ? (
                    <svg
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.4}
                      viewBox="0 0 24 24"
                      className="size-3.5"
                      aria-hidden="true"
                    >
                      <path d="m5 13 4 4L19 7" />
                    </svg>
                  ) : (
                    index + 1
                  )}
                </span>
                <span
                  className={`text-xs font-medium ${
                    isDone ? "text-[var(--farmer-text)]" : "text-[var(--farmer-muted)]"
                  }`}
                >
                  {step}
                </span>
              </span>

              {/* Connector line */}
              {!isLast && (
                <span
                  aria-hidden="true"
                  className={`mx-2 h-px flex-1 ${
                    !isCancelled && index < active
                      ? "bg-[var(--farmer-green-800)]"
                      : "bg-[var(--farmer-border)]"
                  }`}
                />
              )}
            </li>
          );
        })}
      </ol>

      {/* Cancelled alert — shown inline below the stepper */}
      {isCancelled && (
        <div
          className="mt-5 flex items-start gap-3 rounded-[var(--farmer-radius-control)] border border-[#efcfca] bg-[var(--farmer-danger-bg)] px-4 py-3 text-[var(--farmer-danger-text)]"
          role="alert"
        >
          <svg
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            viewBox="0 0 24 24"
            className="mt-0.5 size-4 shrink-0"
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
          <div>
            <p className="text-sm font-semibold">Order cancelled</p>
            <p className="mt-0.5 text-sm leading-5 opacity-80">
              Pickup will not proceed. This order cannot be reopened.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
