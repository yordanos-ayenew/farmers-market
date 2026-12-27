"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ProductForm } from "../components/products/ProductForm";
import { setProductMutationNotice } from "../components/products/productMutationNotice";
import { useFarmerProduct } from "../hooks/useFarmerProduct";
import { useFarmerProductMutations } from "../hooks/useFarmerProductMutations";
import type { ProductInput } from "../types/domain";

export function FarmerProductEditPage({ productId }: { productId: string }) {
  const router = useRouter();
  const { status, product, retry } = useFarmerProduct(productId);
  const { updateProduct, isSubmitting } = useFarmerProductMutations();
  if (status === "loading") return <div className="h-96 animate-pulse rounded-[var(--farmer-radius-card)] bg-[var(--farmer-surface)]" />;
  if (status === "error" || product === null) return <section className="rounded-[var(--farmer-radius-card)] border border-[var(--farmer-danger-bg)] bg-[var(--farmer-surface)] p-6"><h1 className="text-2xl font-semibold text-[var(--farmer-danger-text)]">Product unavailable</h1><p className="mt-2 text-[var(--farmer-muted)]">This product could not be loaded.</p><button className="mt-4 min-h-11 rounded-[var(--farmer-radius-control)] border border-[var(--farmer-border)] px-4 font-semibold" onClick={retry} type="button">Try again</button></section>;
  const saveProduct = async (input: ProductInput) => { const updated = await updateProduct(product.id, input); setProductMutationNotice({ title: "Product updated", message: `Your changes to ${updated.name} were saved.` }); router.push("/farmer/products"); };
  return <div><Link className="inline-flex items-center font-semibold text-[var(--farmer-green-700)]" href="/farmer/products">← Back to products</Link><p className="mt-4 text-sm font-semibold tracking-[0.14em] text-[var(--farmer-green-700)]">FARM INVENTORY</p><h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Edit product</h1><p className="mt-3 text-lg text-[var(--farmer-muted)]">Update how this product appears to customers.</p><div className="mt-8"><ProductForm isSubmitting={isSubmitting} mode="edit" onSubmit={saveProduct} product={product} /></div></div>;
}
