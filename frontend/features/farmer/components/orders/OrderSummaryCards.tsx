interface OrderSummaryCardsProps {
  pending: number;
  confirmed: number;
}

export function OrderSummaryCards({ pending, confirmed }: OrderSummaryCardsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <section className="rounded-[var(--farmer-radius-card)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)] p-5">
        <p className="text-sm font-semibold tracking-[0.08em] text-[var(--farmer-muted)]">PENDING</p>
        <p className="mt-3 text-4xl font-semibold text-[var(--farmer-green-800)]">{pending}</p>
        <p className="mt-2 text-[var(--farmer-muted)]">Requests waiting for your confirmation.</p>
      </section>
      <section className="rounded-[var(--farmer-radius-card)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)] p-5">
        <p className="text-sm font-semibold tracking-[0.08em] text-[var(--farmer-muted)]">CONFIRMED</p>
        <p className="mt-3 text-4xl font-semibold text-[var(--farmer-green-800)]">{confirmed}</p>
        <p className="mt-2 text-[var(--farmer-muted)]">Orders ready for customer pickup.</p>
      </section>
    </div>
  );
}
