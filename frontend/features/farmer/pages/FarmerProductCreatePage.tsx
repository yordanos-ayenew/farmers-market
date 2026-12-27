"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ProductForm } from "../components/products/ProductForm";
import { setProductMutationNotice } from "../components/products/productMutationNotice";
import { FarmerIcon } from "../components/navigation/FarmerIcon";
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

  return (
    <div className="space-y-6">
      <Link className="inline-flex items-center gap-1.5 font-semibold text-[var(--farmer-green-700)] transition-colors hover:text-[var(--farmer-green-800)]" href="/farmer/products"><FarmerIcon className="size-4" name="arrow-left" /> Back to products</Link>
      <header>
        <p className="text-sm font-semibold tracking-[0.14em] text-[var(--farmer-green-700)]">FARM INVENTORY</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[var(--farmer-text)] sm:text-5xl">Add product</h1>
        <p className="mt-3 max-w-2xl text-lg text-[var(--farmer-muted)]">Add something fresh to your farm&apos;s market listing.</p>
      </header>
      <ProductForm isSubmitting={isSubmitting} mode="create" onSubmit={saveProduct} />
    </div>
  );
}
