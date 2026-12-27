"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import type { Product, ProductInput } from "../../types/domain";
import { validateProductInput, type ProductValidationErrors } from "../../utils/productValidation";
import { ListingVisibilityCard } from "./ListingVisibilityCard";
import { ProductPhotoCard } from "./ProductPhotoCard";

const mockCategories = ["Vegetables", "Grains", "Eggs", "Fruit"] as const;
const mockUnits = ["kg", "bunch", "piece", "crate"] as const;

interface ProductFormProps {
  mode: "create" | "edit";
  product?: Product;
  isSubmitting: boolean;
  onSubmit: (input: ProductInput) => Promise<void>;
}

interface ProductFormValues {
  name: string;
  description: string;
  category: string;
  unit: string;
  priceEtb: string;
  stockQuantity: string;
  isActive: boolean;
}

function getInitialValues(product: Product | undefined): ProductFormValues {
  return {
    name: product?.name ?? "",
    description: product?.description ?? "",
    category: product?.category ?? mockCategories[0],
    unit: product?.unit ?? "kg",
    priceEtb: product ? String(product.priceEtb) : "",
    stockQuantity: product ? String(product.stockQuantity) : "",
    isActive: product?.isActive ?? true,
  };
}

export function ProductForm({ mode, product, isSubmitting, onSubmit }: ProductFormProps) {
  const [values, setValues] = useState<ProductFormValues>(() => getInitialValues(product));
  const [errors, setErrors] = useState<ProductValidationErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const submitLabel = mode === "create" ? "Create product" : "Save changes";

  const updateValue = <Key extends keyof ProductFormValues>(key: Key, value: ProductFormValues[Key]) => setValues((current) => ({ ...current, [key]: value }));
  const fieldError = (field: keyof ProductValidationErrors) => errors[field];

  const submitForm = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateProductInput(values, { allowedCategories: mockCategories, allowedUnits: mockUnits });
    if (!validation.isValid) {
      setErrors(validation.errors);
      setSubmitError("Check the highlighted fields. Correct the product details before saving.");
      return;
    }

    setErrors({});
    setSubmitError(null);
    try {
      await onSubmit({ name: values.name.trim(), description: values.description.trim() || undefined, category: values.category, unit: values.unit, priceEtb: Number(values.priceEtb), stockQuantity: Number(values.stockQuantity), isActive: values.isActive });
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Couldn't save this product. Please try again.");
    }
  };

  const inputClass = (hasError: boolean) => `mt-2 min-h-12 w-full rounded-[var(--farmer-radius-control)] border bg-[var(--farmer-surface)] px-4 font-normal text-[var(--farmer-text)] outline-none transition-colors placeholder:text-[var(--farmer-muted)]/80 focus:border-[var(--farmer-green-700)] focus:ring-2 focus:ring-[var(--farmer-sage-100)] ${hasError ? "border-[var(--farmer-danger-text)] bg-[var(--farmer-danger-bg)]/20" : "border-[var(--farmer-border)]"}`;

  return (
    <form onSubmit={submitForm} noValidate>
      {submitError ? <div className="mb-6 flex gap-3 rounded-[var(--farmer-radius-card)] border border-[#efcfca] bg-[var(--farmer-danger-bg)] px-5 py-4 text-[var(--farmer-danger-text)]" role="alert"><span aria-hidden="true" className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-white/70 text-sm font-bold">!</span><div><p className="font-semibold">There was a problem saving this product</p><p className="mt-1 text-sm sm:text-[15px]">{submitError}</p></div></div> : null}
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.72fr)_minmax(300px,0.78fr)]">
        <section className="rounded-[var(--farmer-radius-card)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)] p-6 shadow-[0_1px_2px_rgba(23,61,45,0.03)] sm:p-7">
          <div className="border-b border-[var(--farmer-border)] pb-5">
            <h2 className="text-[2rem] font-semibold tracking-tight text-[var(--farmer-text)]">Product details</h2>
            <p className="mt-2 text-[15px] text-[var(--farmer-muted)]">Fields marked * are required.</p>
          </div>
          <div className="mt-6 space-y-5">
            <div>
              <label className="block text-[15px] font-semibold text-[var(--farmer-text)]" htmlFor="product-name">Product name *</label>
              <input id="product-name" aria-describedby={fieldError("name") ? "product-name-error" : undefined} aria-invalid={Boolean(fieldError("name"))} className={inputClass(Boolean(fieldError("name")))} onChange={(event) => updateValue("name", event.target.value)} placeholder="e.g. Roma tomatoes" value={values.name} />
              {fieldError("name") ? <p className="mt-2 text-sm text-[var(--farmer-danger-text)]" id="product-name-error">{fieldError("name")}</p> : null}
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-[15px] font-semibold text-[var(--farmer-text)]">Category *<select aria-invalid={Boolean(fieldError("category"))} className={inputClass(Boolean(fieldError("category")))} onChange={(event) => updateValue("category", event.target.value)} value={values.category}>{mockCategories.map((category) => <option key={category}>{category}</option>)}</select>{fieldError("category") ? <p className="mt-2 text-sm font-normal text-[var(--farmer-danger-text)]">{fieldError("category")}</p> : null}</label>
              <label className="block text-[15px] font-semibold text-[var(--farmer-text)]">Selling unit *<select aria-invalid={Boolean(fieldError("unit"))} className={inputClass(Boolean(fieldError("unit")))} onChange={(event) => updateValue("unit", event.target.value)} value={values.unit}>{mockUnits.map((unit) => <option key={unit}>{unit}</option>)}</select>{fieldError("unit") ? <p className="mt-2 text-sm font-normal text-[var(--farmer-danger-text)]">{fieldError("unit")}</p> : null}</label>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-[15px] font-semibold text-[var(--farmer-text)]">Price per unit *<div className={`mt-2 flex min-h-12 items-center rounded-[var(--farmer-radius-control)] border bg-[var(--farmer-surface)] transition-colors focus-within:border-[var(--farmer-green-700)] focus-within:ring-2 focus-within:ring-[var(--farmer-sage-100)] ${fieldError("priceEtb") ? "border-[var(--farmer-danger-text)] bg-[var(--farmer-danger-bg)]/20" : "border-[var(--farmer-border)]"}`}><input aria-invalid={Boolean(fieldError("priceEtb"))} className="min-w-0 flex-1 bg-transparent px-4 font-normal text-[var(--farmer-text)] outline-none placeholder:text-[var(--farmer-muted)]/80" inputMode="decimal" onChange={(event) => updateValue("priceEtb", event.target.value)} placeholder="e.g. 85" value={values.priceEtb} /><span className="border-l border-[var(--farmer-border)] px-4 text-sm font-medium text-[var(--farmer-muted)]">ETB</span></div>{fieldError("priceEtb") ? <p className="mt-2 text-sm text-[var(--farmer-danger-text)]">{fieldError("priceEtb")}</p> : null}</label>
              <label className="block text-[15px] font-semibold text-[var(--farmer-text)]">Stock quantity *<div className={`mt-2 flex min-h-12 items-center rounded-[var(--farmer-radius-control)] border bg-[var(--farmer-surface)] transition-colors focus-within:border-[var(--farmer-green-700)] focus-within:ring-2 focus-within:ring-[var(--farmer-sage-100)] ${fieldError("stockQuantity") ? "border-[var(--farmer-danger-text)] bg-[var(--farmer-danger-bg)]/20" : "border-[var(--farmer-border)]"}`}><input aria-invalid={Boolean(fieldError("stockQuantity"))} className="min-w-0 flex-1 bg-transparent px-4 font-normal text-[var(--farmer-text)] outline-none placeholder:text-[var(--farmer-muted)]/80" inputMode="numeric" onChange={(event) => updateValue("stockQuantity", event.target.value)} placeholder="e.g. 18" value={values.stockQuantity} /><span className="border-l border-[var(--farmer-border)] px-4 text-sm font-medium text-[var(--farmer-muted)]">{values.unit}</span></div>{fieldError("stockQuantity") ? <p className="mt-2 text-sm text-[var(--farmer-danger-text)]">{fieldError("stockQuantity")}</p> : null}</label>
            </div>
            <label className="block text-[15px] font-semibold text-[var(--farmer-text)]">Description<span className="ml-2 font-normal text-[var(--farmer-muted)]">(optional)</span><textarea className="mt-2 min-h-32 w-full rounded-[var(--farmer-radius-control)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)] px-4 py-3 font-normal text-[var(--farmer-text)] outline-none transition-colors placeholder:text-[var(--farmer-muted)]/80 focus:border-[var(--farmer-green-700)] focus:ring-2 focus:ring-[var(--farmer-sage-100)]" onChange={(event) => updateValue("description", event.target.value)} placeholder="Describe the produce, how it's grown or what makes it special." value={values.description} /></label>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-[var(--farmer-border)] pt-5">
            <Link className="inline-flex min-h-11 items-center rounded-[var(--farmer-radius-control)] border border-[var(--farmer-border)] bg-white px-5 font-semibold text-[var(--farmer-green-800)] transition-colors hover:bg-[var(--farmer-sage-50)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--farmer-green-700)]" href="/farmer/products">Cancel</Link>
            <button className="inline-flex min-h-11 items-center rounded-[var(--farmer-radius-control)] bg-[var(--farmer-green-800)] px-5 font-semibold text-white shadow-sm transition-colors hover:bg-[var(--farmer-green-700)] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--farmer-green-700)]" disabled={isSubmitting} type="submit">{isSubmitting ? "Saving..." : submitLabel}</button>
          </div>
        </section>
        <aside className="space-y-5"><ProductPhotoCard imageUrl={product?.imageUrl} mode={mode} /><ListingVisibilityCard deactivateHref={mode === "edit" && product?.isActive ? `/farmer/products/${product.id}/deactivate` : undefined} isActive={values.isActive} onActivate={!values.isActive ? () => updateValue("isActive", true) : undefined} /></aside>
      </div>
    </form>
  );
}
