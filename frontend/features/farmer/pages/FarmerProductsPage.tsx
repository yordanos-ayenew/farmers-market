"use client";

import Link from "next/link";
import { useState } from "react";
import { LowStockNotice } from "../components/dashboard/LowStockNotice";
import { ProductMutationBanner, type ProductMutationNotice } from "../components/products/ProductMutationBanner";
import { ProductsEmptyState } from "../components/products/ProductsEmptyState";
import { ProductTable } from "../components/products/ProductTable";
import { ProductTableSkeleton } from "../components/products/ProductTableSkeleton";
import { ProductTableToolbar } from "../components/products/ProductTableToolbar";
import { consumeProductMutationNotice } from "../components/products/productMutationNotice";
import { useFarmerProducts } from "../hooks/useFarmerProducts";

const MOCK_LOW_STOCK_THRESHOLD = 5;

interface FarmerProductsPageProps {
  notice?: ProductMutationNotice | null;
}

export function FarmerProductsPage({ notice = null }: FarmerProductsPageProps) {
  const { resource, search, setSearch, status, setStatus, filteredProducts, clearFilters, retry } = useFarmerProducts();
  const [mutationNotice] = useState(() => notice ?? consumeProductMutationNotice());
  const allProducts = resource.status === "success" ? resource.data : [];
  const lowStockProducts = filteredProducts.filter((product) => product.isActive && product.stockQuantity > 0 && product.stockQuantity <= MOCK_LOW_STOCK_THRESHOLD);
  const hasInactiveProducts = allProducts.some((product) => !product.isActive);

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-start justify-between gap-5">
        <div>
          <p className="text-sm font-semibold tracking-[0.14em] text-[var(--farmer-green-700)]">FARM INVENTORY</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[var(--farmer-text)] sm:text-5xl">Products</h1>
          <p className="mt-3 max-w-2xl text-lg text-[var(--farmer-muted)]">Manage prices, stock and visibility for products from your farm.</p>
        </div>
        <Link className="inline-flex min-h-12 items-center gap-2 rounded-[var(--farmer-radius-control)] bg-[var(--farmer-green-800)] px-5 font-semibold text-white shadow-sm transition-colors hover:bg-[var(--farmer-green-700)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--farmer-green-700)]" href="/farmer/products/new"><span aria-hidden="true" className="text-lg leading-none">+</span> Add product</Link>
      </header>
      <ProductMutationBanner notice={mutationNotice} />
      <ProductTableToolbar onSearchChange={setSearch} onStatusChange={setStatus} search={search} status={status} />

      {resource.status === "loading" ? <ProductTableSkeleton /> : null}
      {resource.status === "error" ? <section className="rounded-[var(--farmer-radius-card)] border border-[#efcfca] bg-[var(--farmer-surface)] p-6 shadow-[0_1px_2px_rgba(23,61,45,0.03)]"><p className="font-semibold text-[var(--farmer-danger-text)]">Couldn&apos;t load products.</p><p className="mt-1 text-[var(--farmer-muted)]">Check your connection and try again.</p><button className="mt-4 min-h-11 rounded-[var(--farmer-radius-control)] border border-[var(--farmer-border)] bg-white px-4 font-semibold text-[var(--farmer-green-800)] transition-colors hover:bg-[var(--farmer-sage-50)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--farmer-green-700)]" onClick={retry} type="button">Try again</button></section> : null}
      {resource.status === "success" && allProducts.length === 0 ? <ProductsEmptyState /> : null}
      {resource.status === "success" && allProducts.length > 0 && filteredProducts.length === 0 ? <ProductsEmptyState filtered onClearFilters={clearFilters} /> : null}
      {resource.status === "success" && filteredProducts.length > 0 ? <div className="space-y-4"><ProductTable products={filteredProducts} /><LowStockNotice products={lowStockProducts} />{hasInactiveProducts ? <p className="flex items-start gap-3 rounded-[var(--farmer-radius-control)] bg-[var(--farmer-sage-50)] px-4 py-3 text-[15px] text-[var(--farmer-muted)]"><span aria-hidden="true" className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-white text-xs font-semibold text-[var(--farmer-green-700)] ring-1 ring-[var(--farmer-border)]">i</span><span>To relist this product, edit it and set listing visibility to <span className="font-semibold text-[var(--farmer-text)]">Active</span>.</span></p> : null}</div> : null}
    </div>
  );
}
