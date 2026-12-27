import type { ProductStatusFilter } from "../../hooks/useFarmerProducts";
import { FarmerIcon } from "../navigation/FarmerIcon";

interface ProductTableToolbarProps {
  search: string;
  status: ProductStatusFilter;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: ProductStatusFilter) => void;
}

export function ProductTableToolbar({ search, status, onSearchChange, onStatusChange }: ProductTableToolbarProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <label className="relative flex min-h-14 flex-1 items-center rounded-[var(--farmer-radius-control)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)] px-4 text-[var(--farmer-green-700)] focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--farmer-green-700)]">
        <FarmerIcon className="size-5 shrink-0" name="search" />
        <span className="sr-only">Search your products</span>
        <input className="min-w-0 flex-1 bg-transparent px-3 text-base text-[var(--farmer-text)] outline-none placeholder:text-[var(--farmer-muted)]" onChange={(event) => onSearchChange(event.target.value)} placeholder="Search your products" type="search" value={search} />
      </label>
      <label className="flex min-h-14 items-center gap-2 rounded-[var(--farmer-radius-control)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)] px-4 font-semibold text-[var(--farmer-green-800)] focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--farmer-green-700)]">
        <span className="sr-only">Product status</span>
        <select aria-label="Product status" className="min-w-36 bg-transparent outline-none" onChange={(event) => onStatusChange(event.target.value as ProductStatusFilter)} value={status}>
          <option value="all">All statuses</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </label>
    </div>
  );
}
