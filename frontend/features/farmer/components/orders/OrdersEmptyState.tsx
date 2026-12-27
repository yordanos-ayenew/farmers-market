export function OrdersEmptyState({ filtered, onClearFilters }: { filtered?: boolean; onClearFilters?: () => void }) {
  return (
    <div className="rounded-[var(--farmer-radius-card)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)] px-6 py-14 text-center">
      <span aria-hidden="true" className="mx-auto grid size-16 place-items-center rounded-full bg-[var(--farmer-sage-50)] text-2xl text-[var(--farmer-green-700)]">□</span>
      <h2 className="mt-5 text-2xl font-semibold">{filtered ? "No orders match these filters" : "No pickup orders yet"}</h2>
      <p className="mx-auto mt-3 max-w-md text-[var(--farmer-muted)]">{filtered ? "Try a different search or status filter." : "New pickup requests from customers will appear here."}</p>
      {filtered && onClearFilters ? <button className="mt-5 min-h-11 rounded-[var(--farmer-radius-control)] border border-[var(--farmer-border)] px-4 font-semibold text-[var(--farmer-green-800)]" onClick={onClearFilters} type="button">Clear filters</button> : null}
    </div>
  );
}
