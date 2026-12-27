import Link from "next/link";
import type { Product } from "../../types/domain";
import { formatEtbPerUnit } from "../../utils/currency";
import { FarmerIcon } from "../navigation/FarmerIcon";
import { ProductStatusBadge } from "./ProductStatusBadge";

interface ProductTableProps {
  products: readonly Product[];
}

function productTileClass(product: Product): string {
  if (!product.isActive) return "bg-[var(--farmer-sage-50)] text-[var(--farmer-muted)]";
  if (product.stockQuantity <= 5) return "bg-[var(--farmer-amber-bg)] text-[var(--farmer-amber-text)]";
  return "bg-[var(--farmer-sage-100)] text-[var(--farmer-green-700)]";
}

export function ProductTable({ products }: ProductTableProps) {
  return (
    <div className="overflow-x-auto rounded-[var(--farmer-radius-card)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)]">
      <table className="w-full min-w-[760px] border-collapse text-left">
        <caption className="sr-only">Your farm products</caption>
        <thead className="bg-[var(--farmer-sage-50)] text-xs uppercase text-[var(--farmer-muted)]"><tr><th className="px-5 py-4 font-semibold">Product</th><th className="px-5 py-4 font-semibold">Category</th><th className="px-5 py-4 font-semibold">Price / Unit</th><th className="px-5 py-4 font-semibold">Stock</th><th className="px-5 py-4 font-semibold">Visibility</th><th className="w-16 px-3 py-4"><span className="sr-only">Edit product</span></th></tr></thead>
        <tbody>
          {products.map((product) => <tr className="border-t border-[var(--farmer-border)]" key={product.id}><td className="px-5 py-4"><div className="flex items-center gap-3"><span className={`grid size-12 place-items-center rounded-xl ${productTileClass(product)}`}><FarmerIcon className="size-6" name="sprout" /></span><span className="font-semibold">{product.name}</span></div></td><td className="px-5 py-4 text-[var(--farmer-muted)]">{product.category}</td><td className="px-5 py-4 font-semibold">{formatEtbPerUnit(product.priceEtb, product.unit)}</td><td className="px-5 py-4 text-[var(--farmer-muted)]">{product.stockQuantity} {product.unit}</td><td className="px-5 py-4"><ProductStatusBadge isActive={product.isActive} /></td><td className="px-3 py-4"><Link aria-label={`Edit ${product.name}`} className="grid size-11 place-items-center rounded-[var(--farmer-radius-control)] text-[var(--farmer-green-700)] hover:bg-[var(--farmer-sage-50)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--farmer-green-700)]" href={`/farmer/products/${product.id}`}><FarmerIcon className="size-5" name="edit" /></Link></td></tr>)}
        </tbody>
      </table>
    </div>
  );
}
