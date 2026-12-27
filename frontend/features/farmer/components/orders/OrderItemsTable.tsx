import type { OrderItem } from "../../types/domain";
import { formatEtb, formatEtbPerUnit } from "../../utils/currency";

export function OrderItemsTable({ items, totalAmountEtb }: { items: readonly OrderItem[]; totalAmountEtb: number }) {
  return (
    <section className="overflow-hidden rounded-[var(--farmer-radius-card)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)] shadow-[0_1px_2px_rgba(23,61,45,0.03)]">
      <div className="border-b border-[var(--farmer-border)] px-5 py-4">
        <p className="text-sm font-semibold tracking-[0.12em] text-[var(--farmer-green-700)]">Order items</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[480px] border-collapse text-left">
          <caption className="sr-only">Order items</caption>
          <thead className="bg-[var(--farmer-sage-50)] text-[11px] uppercase tracking-[0.08em] text-[var(--farmer-muted)]">
            <tr>
              <th className="px-5 py-3 font-semibold">Product</th>
              <th className="px-5 py-3 font-semibold">Quantity</th>
              <th className="px-5 py-3 font-semibold">Unit price</th>
              <th className="px-5 py-3 text-right font-semibold">Amount</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr className="border-t border-[var(--farmer-border)]" key={item.id}>
                <td className="px-5 py-3.5 font-medium text-[var(--farmer-text)]">{item.productNameSnapshot}</td>
                <td className="px-5 py-3.5 text-[var(--farmer-muted)]">{item.quantity} {item.unit}</td>
                <td className="px-5 py-3.5 text-[var(--farmer-muted)]">{formatEtbPerUnit(item.unitPriceEtb, item.unit)}</td>
                <td className="px-5 py-3.5 text-right font-semibold text-[var(--farmer-text)]">{formatEtb(item.lineTotalEtb)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t-2 border-[var(--farmer-border)]">
              <th className="px-5 py-4 text-sm font-semibold text-[var(--farmer-text)]" colSpan={3}>
                Order total
              </th>
              <td className="px-5 py-4 text-right text-base font-semibold text-[var(--farmer-green-950)]">
                {formatEtb(totalAmountEtb)}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </section>
  );
}
