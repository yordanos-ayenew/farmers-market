"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ProductForm } from "../components/products/ProductForm";
import { setProductMutationNotice } from "../components/products/productMutationNotice";
import { FarmerIcon } from "../components/navigation/FarmerIcon";
import { useFarmerProduct } from "../hooks/useFarmerProduct";
import { useFarmerProductMutations } from "../hooks/useFarmerProductMutations";
import type { ProductInput } from "../types/domain";

export function FarmerProductEditPage({ productId }: { productId: string }) {
  const router = useRouter();
  const { status, product, retry } = useFarmerProduct(productId);
  const { updateProduct, isSubmitting } = useFarmerProductMutations();

  if (status === "loading") return <div className="space-y-4" aria-busy="true"><div className="h-8 w-40 animate-pulse rounded bg-[var(--farmer-sage-100)]" /><div className="h-96 animate-pulse rounded-[var(--farmer-radius-card)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)]" /></div>;
  if (status === "error" || product === null) return <section className="rounded-[var(--farmer-radius-card)] border border-[#efcfca] bg-[var(--farmer-surface)] p-6 shadow-[0_1px_2px_rgba(23,61,45,0.03)]"><p className="text-sm font-semibold tracking-[0.12em] text-[var(--farmer-danger-text)]">PRODUCT UNAVAILABLE</p><h1 className="mt-3 text-2xl font-semibold text-[var(--farmer-danger-text)]">Product unavailable</h1><p className="mt-2 text-[var(--farmer-muted)]">This product could not be loaded. It may have been removed or you may not have access.</p><div className="mt-5 flex flex-wrap gap-3"><button className="min-h-11 rounded-[var(--farmer-radius-control)] border border-[var(--farmer-border)] px-4 font-semibold text-[var(--farmer-green-800)] transition-colors hover:bg-[var(--farmer-sage-50)]" onClick={retry} type="button">Try again</button><Link className="inline-flex min-h-11 items-center rounded-[var(--farmer-radius-control)] px-4 font-semibold text-[var(--farmer-green-800)] transition-colors hover:bg-[var(--farmer-sage-50)]" href="/farmer/products">Back to products</Link></div></section>;

  const saveProduct = async (input: ProductInput) => {
    const updated = await updateProduct(product.id, input);
    setProductMutationNotice({ title: "Product updated", message: `Your changes to ${updated.name} were saved.` });
    router.push("/farmer/products");
  };

  return (
    <div className="space-y-6">
      <Link className="inline-flex items-center gap-1.5 font-semibold text-[var(--farmer-green-700)] transition-colors hover:text-[var(--farmer-green-800)]" href="/farmer/products"><FarmerIcon className="size-4" name="arrow-left" /> Back to products</Link>
      <header>
        <p className="text-sm font-semibold tracking-[0.14em] text-[var(--farmer-green-700)]">FARM INVENTORY</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[var(--farmer-text)] sm:text-5xl">Edit product</h1>
        <p className="mt-3 max-w-2xl text-lg text-[var(--farmer-muted)]">Update how this product appears to customers.</p>
      </header>
      <ProductForm isSubmitting={isSubmitting} mode="edit" onSubmit={saveProduct} product={product} />
    </div>
  );
}
