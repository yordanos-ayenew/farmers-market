interface OrderSummaryCardsProps {
  pending: number;
  confirmed: number;
}

function ClockIcon() {
  return (
    <svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} viewBox="0 0 24 24" className="size-5">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 3" />
    </svg>
  );
}

function CheckCircleIcon() {
  return (
    <svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} viewBox="0 0 24 24" className="size-5">
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12 3 3 5-5" />
    </svg>
  );
}

export function OrderSummaryCards({ pending, confirmed }: OrderSummaryCardsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {/* Pending */}
      <section className="rounded-[var(--farmer-radius-card)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)] p-5 shadow-[0_1px_2px_rgba(23,61,45,0.03)]">
        <div className="flex items-center gap-2 text-[var(--farmer-amber-text)]">
          <span className="grid size-9 place-items-center rounded-full bg-[var(--farmer-amber-bg)]">
            <ClockIcon />
          </span>
          <p className="text-sm font-semibold tracking-[0.08em] text-[var(--farmer-muted)]">Pending</p>
        </div>
        <p className="mt-4 text-4xl font-semibold leading-none text-[var(--farmer-green-950)]">{pending}</p>
        <p className="mt-3 text-[15px] text-[var(--farmer-muted)]">Needs your confirmation.</p>
      </section>

      {/* Confirmed */}
      <section className="rounded-[var(--farmer-radius-card)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)] p-5 shadow-[0_1px_2px_rgba(23,61,45,0.03)]">
        <div className="flex items-center gap-2 text-[var(--farmer-success-text)]">
          <span className="grid size-9 place-items-center rounded-full bg-[var(--farmer-success-bg)]">
            <CheckCircleIcon />
          </span>
          <p className="text-sm font-semibold tracking-[0.08em] text-[var(--farmer-muted)]">Confirmed</p>
        </div>
        <p className="mt-4 text-4xl font-semibold leading-none text-[var(--farmer-green-950)]">{confirmed}</p>
        <p className="mt-3 text-[15px] text-[var(--farmer-muted)]">Ready for pickup arrangements.</p>
      </section>
    </div>
  );
}
