"use client";

import { useState } from "react";
import { farmerService } from "../services/farmerServiceFactory";
import type { Product, ProductInput } from "../types/domain";

export function useFarmerProductMutations() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function runMutation<T>(operation: () => Promise<T>): Promise<T> {
    setIsSubmitting(true);
    try {
      return await operation();
    } finally {
      setIsSubmitting(false);
    }
  }

  return {
    isSubmitting,
    createProduct: (input: ProductInput): Promise<Product> => runMutation(() => farmerService.createProduct(input)),
    updateProduct: (id: string, input: ProductInput): Promise<Product> => runMutation(() => farmerService.updateProduct(id, input)),
    deactivateProduct: (id: string): Promise<void> => runMutation(() => farmerService.deactivateProduct(id)),
  };
}
