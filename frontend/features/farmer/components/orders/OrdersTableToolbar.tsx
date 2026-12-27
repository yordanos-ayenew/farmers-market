import type { OrderStatusFilter } from "../../hooks/useFarmerOrders";
import { FarmerIcon } from "../navigation/FarmerIcon";

interface OrdersTableToolbarProps {
  search: string;
  status: OrderStatusFilter;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: OrderStatusFilter) => void;
}

export function OrdersTableToolbar({ search, status, onSearchChange, onStatusChange }: OrdersTableToolbarProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      {/* Search input — grows to fill available space */}
      <label className="relative flex min-h-12 flex-1 items-center gap-3 rounded-[var(--farmer-radius-control)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)] px-4 shadow-[0_1px_2px_rgba(23,61,45,0.02)] transition-colors focus-within:border-[var(--farmer-green-700)]">
        <FarmerIcon className="size-5 shrink-0 text-[var(--farmer-green-700)]" name="search" />
        <span className="sr-only">Search order number or customer</span>
        <input
          className="min-w-0 flex-1 bg-transparent text-sm text-[var(--farmer-text)] outline-none placeholder:text-[var(--farmer-muted)]"
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search order number or customer"
          type="search"
          value={search}
        />
      </label>

      {/* Status filter — fixed width, never clips */}
      <div className="flex shrink-0 items-center rounded-[var(--farmer-radius-control)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)] shadow-[0_1px_2px_rgba(23,61,45,0.02)] transition-colors focus-within:border-[var(--farmer-green-700)]">
        <label className="sr-only" htmlFor="order-status-filter">Order status</label>
        <select
          className="h-12 cursor-pointer rounded-[var(--farmer-radius-control)] bg-transparent py-0 pl-4 pr-8 text-sm font-semibold text-[var(--farmer-green-800)] outline-none"
          id="order-status-filter"
          onChange={(event) => onStatusChange(event.target.value as OrderStatusFilter)}
          value={status}
        >
          <option value="all">All statuses</option>
          <option value="Pending">Pending</option>
          <option value="Confirmed">Confirmed</option>
          <option value="Completed">Completed</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>
    </div>
  );
}
