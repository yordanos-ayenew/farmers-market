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
    <div className="flex flex-col gap-3 sm:flex-row">
      <label className="relative flex min-h-14 flex-1 items-center rounded-[var(--farmer-radius-control)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)] px-4 text-[var(--farmer-green-700)] focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--farmer-green-700)]">
        <FarmerIcon className="size-5 shrink-0" name="search" />
        <span className="sr-only">Search orders or customers</span>
        <input className="min-w-0 flex-1 bg-transparent px-3 text-base text-[var(--farmer-text)] outline-none placeholder:text-[var(--farmer-muted)]" onChange={(event) => onSearchChange(event.target.value)} placeholder="Search orders or customers" type="search" value={search} />
      </label>
      <label className="flex min-h-14 items-center gap-2 rounded-[var(--farmer-radius-control)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)] px-4 font-semibold text-[var(--farmer-green-800)] focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--farmer-green-700)]">
        <span className="sr-only">Order status</span>
        <select aria-label="Order status" className="min-w-36 bg-transparent outline-none" onChange={(event) => onStatusChange(event.target.value as OrderStatusFilter)} value={status}>
          <option value="all">All statuses</option>
          <option value="Pending">Pending</option>
          <option value="Confirmed">Confirmed</option>
          <option value="Completed">Completed</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </label>
    </div>
  );
}
