import { FarmerIcon } from "../navigation/FarmerIcon";

interface OrdersEmptyStateProps {
  filtered?: boolean;
  onClearFilters?: () => void;
}

export function OrdersEmptyState({ filtered, onClearFilters }: OrdersEmptyStateProps) {
  /* ── Filtered empty ─────────────────────────────────────────── */
  if (filtered) {
    return (
      <section className="rounded-[var(--farmer-radius-card)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)] px-6 py-16 text-center shadow-[0_1px_2px_rgba(23,61,45,0.03)]">
        <span
          aria-hidden="true"
          className="mx-auto grid size-16 place-items-center rounded-2xl bg-[var(--farmer-sage-100)] text-[var(--farmer-green-700)]"
        >
          <FarmerIcon className="size-8" name="search" />
        </span>
        <h2 className="mt-5 text-2xl font-semibold text-[var(--farmer-text)]">
          No orders match these filters
        </h2>
        <p className="mx-auto mt-3 max-w-sm text-[var(--farmer-muted)]">
          Try a different search term or status filter.
        </p>
        {onClearFilters ? (
          <button
            className="mt-6 inline-flex min-h-11 items-center rounded-[var(--farmer-radius-control)] border border-[var(--farmer-border)] bg-white px-5 font-semibold text-[var(--farmer-green-800)] transition-colors hover:bg-[var(--farmer-sage-50)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--farmer-green-700)]"
            onClick={onClearFilters}
            type="button"
          >
            Clear filters
          </button>
        ) : null}
      </section>
    );
  }

  /* ── Unfiltered empty ───────────────────────────────────────── */
  return (
    <section className="rounded-[var(--farmer-radius-card)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)] px-6 py-16 text-center shadow-[0_1px_2px_rgba(23,61,45,0.03)]">
      <span
        aria-hidden="true"
        className="mx-auto grid size-16 place-items-center rounded-2xl bg-[var(--farmer-sage-100)] text-[var(--farmer-green-700)]"
      >
        <FarmerIcon className="size-8" name="clipboard" />
      </span>
      <h2 className="mt-5 text-2xl font-semibold text-[var(--farmer-text)]">
        No pickup orders yet
      </h2>
      <p className="mx-auto mt-3 max-w-sm text-[var(--farmer-muted)]">
        New pickup requests will appear here when customers place an order.
      </p>
    </section>
  );
}
