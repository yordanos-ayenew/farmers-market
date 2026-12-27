import Link from "next/link";
import type { FarmerOrder } from "../../types/domain";
import { formatEtb } from "../../utils/currency";
import { formatDate } from "../../utils/date";
import { FarmerIcon } from "../navigation/FarmerIcon";
import { OrderStatusPill } from "./OrderStatusPill";

export function OrdersTable({ orders }: { orders: readonly FarmerOrder[] }) {
  return (
    <div className="overflow-x-auto rounded-[var(--farmer-radius-card)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)] shadow-[0_1px_2px_rgba(23,61,45,0.03)]">
      <table className="w-full min-w-[760px] border-collapse text-left">
        <caption className="sr-only">Pickup orders</caption>
        <thead className="bg-[var(--farmer-sage-50)] text-[11px] uppercase tracking-[0.08em] text-[var(--farmer-muted)]"><tr><th className="px-5 py-4 font-semibold">Reference</th><th className="px-5 py-4 font-semibold">Customer</th><th className="px-5 py-4 font-semibold">Placed</th><th className="px-5 py-4 text-right font-semibold">Total</th><th className="px-5 py-4 font-semibold">Status</th><th className="w-12 px-3 py-4"><span className="sr-only">View order</span></th></tr></thead>
        <tbody>
          {orders.map((order) => (
            <tr className="border-t border-[var(--farmer-border)] transition-colors hover:bg-[var(--farmer-sage-50)]/45" key={order.id}>
              <td className="px-5 py-[18px] font-semibold text-[var(--farmer-green-800)]">{order.reference}</td>
              <td className="px-5 py-[18px] text-[var(--farmer-muted)]">{order.customerName}</td>
              <td className="px-5 py-[18px] text-[var(--farmer-muted)]">{formatDate(order.createdUtc)}</td>
              <td className="px-5 py-[18px] text-right font-semibold text-[var(--farmer-text)]">{formatEtb(order.totalAmountEtb)}</td>
              <td className="px-5 py-[18px]"><OrderStatusPill status={order.status} /></td>
              <td className="px-3 py-[18px]"><Link aria-label={`View order ${order.reference}`} className="grid size-10 place-items-center rounded-[var(--farmer-radius-control)] text-[var(--farmer-green-700)] transition-colors hover:bg-[var(--farmer-sage-100)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--farmer-green-700)]" href={`/farmer/orders/${order.id}`}><FarmerIcon className="size-5" name="chevron" /></Link></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
