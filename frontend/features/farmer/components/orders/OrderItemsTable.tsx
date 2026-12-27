import type { OrderItem } from "../../types/domain";
import { formatEtb, formatEtbPerUnit } from "../../utils/currency";

export function OrderItemsTable({ items, totalAmountEtb }: { items: readonly OrderItem[]; totalAmountEtb: number }) {
  return (
    <section className="overflow-hidden rounded-[var(--farmer-radius-card)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)]">
      <div className="border-b border-[var(--farmer-border)] px-6 py-5"><h2 className="text-2xl font-semibold">Order items</h2></div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[620px] border-collapse text-left">
          <caption className="sr-only">Order items</caption>
          <thead className="bg-[var(--farmer-sage-50)] text-xs uppercase text-[var(--farmer-muted)]"><tr><th className="px-5 py-4 font-semibold">Product</th><th className="px-5 py-4 font-semibold">Quantity</th><th className="px-5 py-4 font-semibold">Unit price</th><th className="px-5 py-4 text-right font-semibold">Amount</th></tr></thead>
          <tbody>
            {items.map((item) => (
              <tr className="border-t border-[var(--farmer-border)]" key={item.id}>
                <td className="px-5 py-4 font-medium">{item.productNameSnapshot}</td>
                <td className="px-5 py-4 text-[var(--farmer-muted)]">{item.quantity} {item.unit}</td>
                <td className="px-5 py-4 text-[var(--farmer-muted)]">{formatEtbPerUnit(item.unitPriceEtb, item.unit)}</td>
                <td className="px-5 py-4 text-right font-semibold">{formatEtb(item.lineTotalEtb)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t border-[var(--farmer-border)] bg-[var(--farmer-sage-50)]">
              <th className="px-5 py-4 text-base font-semibold" colSpan={3}>Total</th>
              <td className="px-5 py-4 text-right text-lg font-semibold">{formatEtb(totalAmountEtb)}</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </section>
  );
}
