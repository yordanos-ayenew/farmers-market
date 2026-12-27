import Link from "next/link";
import { FarmerIcon } from "../navigation/FarmerIcon";

interface ProductsEmptyStateProps {
  filtered?: boolean;
  onClearFilters?: () => void;
}

export function ProductsEmptyState({ filtered = false, onClearFilters }: ProductsEmptyStateProps) {
  if (filtered) {
    return <section className="rounded-[var(--farmer-radius-card)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)] px-6 py-14 text-center"><h2 className="text-2xl font-semibold">No products match these filters.</h2><button className="mt-4 min-h-11 rounded-[var(--farmer-radius-control)] border border-[var(--farmer-border)] px-4 font-semibold text-[var(--farmer-green-800)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--farmer-green-700)]" onClick={onClearFilters} type="button">Clear filters</button></section>;
  }

  return <section className="rounded-[var(--farmer-radius-card)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)] px-6 py-16 text-center"><span className="mx-auto grid size-20 place-items-center rounded-2xl bg-[var(--farmer-sage-100)] text-[var(--farmer-green-700)]"><FarmerIcon className="size-8" name="box" /></span><h2 className="mt-6 text-3xl font-semibold">No products yet</h2><p className="mx-auto mt-3 max-w-lg text-[var(--farmer-muted)]">Add your first product so customers can order it for pickup.</p><Link className="mt-6 inline-flex min-h-11 items-center rounded-[var(--farmer-radius-control)] bg-[var(--farmer-green-800)] px-5 font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--farmer-green-700)]" href="/farmer/products/new">+ Add first product</Link></section>;
}
