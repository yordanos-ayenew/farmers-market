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
      setSubmitError(error instanceof Error ? error.message : "Couldn’t save this product. Please try again.");
    }
  };

  return (
    <form onSubmit={submitForm}>
      {submitError ? <div className="mb-6 flex gap-3 rounded-[var(--farmer-radius-card)] bg-[var(--farmer-danger-bg)] p-5 text-[var(--farmer-danger-text)]" role="alert"><span aria-hidden="true">△</span><div><p className="font-semibold">{submitError}</p></div></div> : null}
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.7fr)_minmax(280px,0.7fr)]">
        <section className="rounded-[var(--farmer-radius-card)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)] p-6"><h2 className="text-3xl font-semibold">Product details</h2><p className="mt-2 text-[var(--farmer-muted)]">Fields marked * are required.</p>
          <div className="mt-6 space-y-5">
            <label className="block font-semibold">Product name *<input aria-describedby={fieldError("name") ? "product-name-error" : undefined} aria-invalid={Boolean(fieldError("name"))} className={`mt-2 min-h-12 w-full rounded-[var(--farmer-radius-control)] border bg-[var(--farmer-surface)] px-4 font-normal outline-none focus:border-[var(--farmer-green-700)] focus:ring-2 focus:ring-[var(--farmer-sage-100)] ${fieldError("name") ? "border-[var(--farmer-danger-text)]" : "border-[var(--farmer-border)]"}`} onChange={(event) => updateValue("name", event.target.value)} placeholder="e.g. Roma tomatoes" value={values.name} /></label>{fieldError("name") ? <p className="mt-1 text-sm text-[var(--farmer-danger-text)]" id="product-name-error">{fieldError("name")}</p> : null}
            <div className="grid gap-5 sm:grid-cols-2"><label className="block font-semibold">Category *<select aria-invalid={Boolean(fieldError("category"))} className={`mt-2 min-h-12 w-full rounded-[var(--farmer-radius-control)] border bg-[var(--farmer-surface)] px-4 font-normal ${fieldError("category") ? "border-[var(--farmer-danger-text)]" : "border-[var(--farmer-border)]"}`} onChange={(event) => updateValue("category", event.target.value)} value={values.category}>{mockCategories.map((category) => <option key={category}>{category}</option>)}</select></label><label className="block font-semibold">Selling unit *<select aria-invalid={Boolean(fieldError("unit"))} className={`mt-2 min-h-12 w-full rounded-[var(--farmer-radius-control)] border bg-[var(--farmer-surface)] px-4 font-normal ${fieldError("unit") ? "border-[var(--farmer-danger-text)]" : "border-[var(--farmer-border)]"}`} onChange={(event) => updateValue("unit", event.target.value)} value={values.unit}>{mockUnits.map((unit) => <option key={unit}>{unit}</option>)}</select></label></div>
            <div className="grid gap-5 sm:grid-cols-2"><label className="block font-semibold">Price per unit *<div className={`mt-2 flex min-h-12 items-center rounded-[var(--farmer-radius-control)] border bg-[var(--farmer-surface)] ${fieldError("priceEtb") ? "border-[var(--farmer-danger-text)]" : "border-[var(--farmer-border)]"}`}><input aria-invalid={Boolean(fieldError("priceEtb"))} className="min-w-0 flex-1 bg-transparent px-4 font-normal outline-none" inputMode="decimal" onChange={(event) => updateValue("priceEtb", event.target.value)} placeholder="e.g. 85" value={values.priceEtb} /><span className="pr-4 text-[var(--farmer-muted)]">ETB</span></div>{fieldError("priceEtb") ? <p className="mt-1 text-sm text-[var(--farmer-danger-text)]">{fieldError("priceEtb")}</p> : null}</label><label className="block font-semibold">Stock quantity *<div className={`mt-2 flex min-h-12 items-center rounded-[var(--farmer-radius-control)] border bg-[var(--farmer-surface)] ${fieldError("stockQuantity") ? "border-[var(--farmer-danger-text)]" : "border-[var(--farmer-border)]"}`}><input aria-invalid={Boolean(fieldError("stockQuantity"))} className="min-w-0 flex-1 bg-transparent px-4 font-normal outline-none" inputMode="numeric" onChange={(event) => updateValue("stockQuantity", event.target.value)} placeholder="e.g. 18" value={values.stockQuantity} /><span className="pr-4 text-[var(--farmer-muted)]">{values.unit}</span></div>{fieldError("stockQuantity") ? <p className="mt-1 text-sm text-[var(--farmer-danger-text)]">{fieldError("stockQuantity")}</p> : null}</label></div>
            <label className="block font-semibold">Description<textarea className="mt-2 min-h-28 w-full rounded-[var(--farmer-radius-control)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)] px-4 py-3 font-normal outline-none focus:border-[var(--farmer-green-700)] focus:ring-2 focus:ring-[var(--farmer-sage-100)]" onChange={(event) => updateValue("description", event.target.value)} placeholder="Describe the produce, how it’s grown or what makes it special." value={values.description} /></label>
          </div>
          <div className="mt-6 flex flex-wrap justify-end gap-3 border-t border-[var(--farmer-border)] pt-5"><Link className="inline-flex min-h-11 items-center rounded-[var(--farmer-radius-control)] border border-[var(--farmer-border)] px-4 font-semibold text-[var(--farmer-green-800)]" href="/farmer/products">Cancel</Link><button className="min-h-11 rounded-[var(--farmer-radius-control)] bg-[var(--farmer-green-800)] px-5 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60" disabled={isSubmitting} type="submit">{isSubmitting ? "Saving…" : submitLabel}</button></div>
        </section>
        <aside className="space-y-5"><ProductPhotoCard imageUrl={product?.imageUrl} mode={mode} /><ListingVisibilityCard deactivateHref={mode === "edit" && product?.isActive ? `/farmer/products/${product.id}/deactivate` : undefined} isActive={values.isActive} onActivate={!values.isActive ? () => updateValue("isActive", true) : undefined} /></aside>
      </div>
    </form>
  );
}
