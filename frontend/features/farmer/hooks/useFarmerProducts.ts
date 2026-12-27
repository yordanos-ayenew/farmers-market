"use client";

import { useEffect, useMemo, useReducer, useState } from "react";
import { farmerService } from "../services/farmerServiceFactory";
import type { Product } from "../types/domain";

export type ProductStatusFilter = "all" | "active" | "inactive";

type ProductsResource =
  | { status: "loading"; data: null; error: null }
  | { status: "success"; data: Product[]; error: null }
  | { status: "error"; data: null; error: Error };

interface ProductsState {
  resource: ProductsResource;
  requestId: number;
}

type ProductsAction = { type: "retry" } | { type: "resolved"; resource: ProductsResource };

const initialState: ProductsState = {
  resource: { status: "loading", data: null, error: null },
  requestId: 0,
};

function productsReducer(state: ProductsState, action: ProductsAction): ProductsState {
  if (action.type === "retry") {
    return { resource: { status: "loading", data: null, error: null }, requestId: state.requestId + 1 };
  }

  return { ...state, resource: action.resource };
}

export function useFarmerProducts() {
  const [state, dispatch] = useReducer(productsReducer, initialState);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<ProductStatusFilter>("all");

  useEffect(() => {
    let cancelled = false;

    const loadProducts = async () => {
      try {
        const result = await farmerService.getMyProducts({ page: 1, pageSize: 100 });
        if (!cancelled) dispatch({ type: "resolved", resource: { status: "success", data: result.items, error: null } });
      } catch (error) {
        if (!cancelled) dispatch({ type: "resolved", resource: { status: "error", data: null, error: error instanceof Error ? error : new Error("Couldn't load products.") } });
      }
    };

    void loadProducts();
    return () => {
      cancelled = true;
    };
  }, [state.requestId]);

  const filteredProducts = useMemo(() => {
    if (state.resource.status !== "success") return [];
    const normalizedSearch = search.trim().toLocaleLowerCase();
    return state.resource.data.filter((product) => {
      const matchesSearch = normalizedSearch === "" || product.name.toLocaleLowerCase().includes(normalizedSearch);
      const matchesStatus = status === "all" || (status === "active" ? product.isActive : !product.isActive);
      return matchesSearch && matchesStatus;
    });
  }, [search, state.resource, status]);

  return {
    resource: state.resource,
    search,
    setSearch,
    status,
    setStatus,
    filteredProducts,
    clearFilters: () => {
      setSearch("");
      setStatus("all");
    },
    retry: () => dispatch({ type: "retry" }),
  };
}
