import type { Product } from "../../types/domain";

interface LowStockNoticeProps {
  products: readonly Product[];
}

export function LowStockNotice({ products }: LowStockNoticeProps) {
  if (products.length === 0) return null;

  return (
    <section className="flex gap-3 rounded-[var(--farmer-radius-card)] border border-[#f0ddb0] bg-[var(--farmer-amber-bg)]/70 px-4 py-3.5 text-[var(--farmer-amber-text)]" aria-label="Low stock notice">
      <span aria-hidden="true" className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-white/80 text-xs font-bold">!</span>
      <div>
        <p className="font-medium">{products.length === 1 ? `${products[0].name} is running low: ${products[0].stockQuantity} ${products[0].unit} remaining.` : "Some products are running low."}</p>
        {products.length > 1 ? <ul className="mt-1 list-disc pl-5 text-sm">{products.map((product) => <li key={product.id}>{product.name}: {product.stockQuantity} {product.unit} remaining</li>)}</ul> : null}
      </div>
    </section>
  );
}
