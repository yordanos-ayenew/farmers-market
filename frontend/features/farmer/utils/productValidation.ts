import type { ProductInput, ProductUnit } from "../types/domain";

export type ProductField = keyof ProductInput;
export type ProductValidationErrors = Partial<Record<ProductField, string>>;

export interface ProductValidationInput {
  name: unknown;
  description?: unknown;
  category: unknown;
  unit: unknown;
  priceEtb: unknown;
  stockQuantity: unknown;
  isActive?: unknown;
}

export interface ProductValidationOptions {
  allowedCategories?: readonly string[];
  allowedUnits?: readonly ProductUnit[];
  allowFractionalStock?: boolean;
}

export interface ProductValidationResult {
  isValid: boolean;
  errors: ProductValidationErrors;
}

function hasAtMostTwoDecimalPlaces(value: number): boolean {
  return Math.abs(value * 100 - Math.round(value * 100)) < Number.EPSILON;
}

function toFiniteNumber(value: unknown): number | null {
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : null;
  }

  if (typeof value !== "string" || value.trim() === "") {
    return null;
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function hasAllowedValue(value: string, allowedValues: readonly string[] | undefined): boolean {
  return allowedValues === undefined || allowedValues.includes(value);
}

export function validateProductInput(
  input: ProductValidationInput,
  options: ProductValidationOptions = {},
): ProductValidationResult {
  const errors: ProductValidationErrors = {};
  const name = typeof input.name === "string" ? input.name.trim() : "";
  const description = typeof input.description === "string" ? input.description.trim() : "";
  const category = typeof input.category === "string" ? input.category.trim() : "";
  const unit = typeof input.unit === "string" ? input.unit.trim() : "";
  const price = toFiniteNumber(input.priceEtb);
  const stock = toFiniteNumber(input.stockQuantity);

  if (name.length < 2 || name.length > 80) {
    errors.name = "Enter a product name between 2 and 80 characters.";
  }

  if (description.length > 500) {
    errors.description = "Description must be 500 characters or fewer.";
  }

  if (category === "" || !hasAllowedValue(category, options.allowedCategories)) {
    errors.category = "Select a product category.";
  }

  if (unit === "" || !hasAllowedValue(unit, options.allowedUnits)) {
    errors.unit = "Select a unit.";
  }

  if (price === null || price <= 0 || !hasAtMostTwoDecimalPlaces(price)) {
    errors.priceEtb = "Enter a price greater than 0 ETB with up to 2 decimal places.";
  }

  if (
    stock === null ||
    stock < 0 ||
    (!options.allowFractionalStock && !Number.isInteger(stock))
  ) {
    errors.stockQuantity = "Enter a valid stock quantity of 0 or more.";
  }

  if (input.isActive !== undefined && typeof input.isActive !== "boolean") {
    errors.isActive = "Select a valid listing visibility.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
