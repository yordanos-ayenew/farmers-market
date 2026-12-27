"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ProductForm } from "../components/products/ProductForm";
import { setProductMutationNotice } from "../components/products/productMutationNotice";
import { useFarmerProductMutations } from "../hooks/useFarmerProductMutations";
import type { ProductInput } from "../types/domain";

export function FarmerProductCreatePage() {
  const router = useRouter();
  const { createProduct, isSubmitting } = useFarmerProductMutations();
  const saveProduct = async (input: ProductInput) => {
    const product = await createProduct(input);
    setProductMutationNotice({ title: "Product created", message: `${product.name} is now listed in the market.` });
    router.push("/farmer/products");
  };

  return <div><Link className="inline-flex items-center font-semibold text-[var(--farmer-green-700)]" href="/farmer/products">← Back to products</Link><p className="mt-4 text-sm font-semibold tracking-[0.14em] text-[var(--farmer-green-700)]">FARM INVENTORY</p><h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Add product</h1><p className="mt-3 text-lg text-[var(--farmer-muted)]">Add something fresh to your farm’s market listing.</p><div className="mt-8"><ProductForm isSubmitting={isSubmitting} mode="create" onSubmit={saveProduct} /></div></div>;
}
