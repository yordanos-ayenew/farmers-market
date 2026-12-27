"use client";

import { useEffect, useReducer } from "react";
import { farmerService } from "../services/farmerServiceFactory";
import type { Product } from "../types/domain";

type ProductState =
  | { status: "loading"; product: null; error: null }
  | { status: "success"; product: Product; error: null }
  | { status: "error"; product: null; error: Error };

type ProductAction = { type: "retry" } | { type: "resolved"; state: ProductState };

function productReducer(state: ProductState & { requestId: number }, action: ProductAction): ProductState & { requestId: number } {
  if (action.type === "retry") return { status: "loading", product: null, error: null, requestId: state.requestId + 1 };
  return { ...action.state, requestId: state.requestId };
}

export function useFarmerProduct(productId: string) {
  const [state, dispatch] = useReducer(productReducer, { status: "loading", product: null, error: null, requestId: 0 });

  useEffect(() => {
    let cancelled = false;
    const loadProduct = async () => {
      try {
        const product = await farmerService.getProduct(productId);
        if (!cancelled) dispatch({ type: "resolved", state: { status: "success", product, error: null } });
      } catch (error) {
        if (!cancelled) dispatch({ type: "resolved", state: { status: "error", product: null, error: error instanceof Error ? error : new Error("Couldn't load this product.") } });
      }
    };
    void loadProduct();
    return () => { cancelled = true; };
  }, [productId, state.requestId]);

  return { ...state, retry: () => dispatch({ type: "retry" }) };
}
