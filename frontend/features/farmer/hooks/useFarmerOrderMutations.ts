"use client";

import { useState } from "react";
import { farmerService } from "../services/farmerServiceFactory";
import type { FarmerOrder } from "../types/domain";

export function useFarmerOrderMutations() {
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
    confirmOrder: (id: string): Promise<FarmerOrder> => runMutation(() => farmerService.confirmOrder(id)),
    completeOrder: (id: string): Promise<FarmerOrder> => runMutation(() => farmerService.completeOrder(id)),
    cancelOrder: (id: string): Promise<FarmerOrder> => runMutation(() => farmerService.cancelOrder(id)),
  };
}
