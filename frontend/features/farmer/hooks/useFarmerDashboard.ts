"use client";

import { useEffect, useReducer } from "react";
import { farmerService } from "../services/farmerServiceFactory";
import type { FarmerOrder, Product } from "../types/domain";

type ResourceState<T> =
  | { status: "loading"; data: null; error: null }
  | { status: "success"; data: T; error: null }
  | { status: "error"; data: null; error: Error };

interface DashboardState {
  products: ResourceState<Product[]>;
  orders: ResourceState<FarmerOrder[]>;
  requestId: number;
}

type DashboardAction =
  | { type: "retry" }
  | { type: "resolved"; products: ResourceState<Product[]>; orders: ResourceState<FarmerOrder[]> };

const loadingResource = <T,>(): ResourceState<T> => ({ status: "loading", data: null, error: null });

const initialState: DashboardState = {
  products: loadingResource<Product[]>(),
  orders: loadingResource<FarmerOrder[]>(),
  requestId: 0,
};

function dashboardReducer(state: DashboardState, action: DashboardAction): DashboardState {
  if (action.type === "retry") {
    return { products: loadingResource<Product[]>(), orders: loadingResource<FarmerOrder[]>(), requestId: state.requestId + 1 };
  }

  return { ...state, products: action.products, orders: action.orders };
}

function toResource<T>(result: PromiseSettledResult<T>): ResourceState<T> {
  if (result.status === "fulfilled") {
    return { status: "success", data: result.value, error: null };
  }

  return {
    status: "error",
    data: null,
    error: result.reason instanceof Error ? result.reason : new Error("Couldn't load this information."),
  };
}

export function useFarmerDashboard() {
  const [state, dispatch] = useReducer(dashboardReducer, initialState);

  useEffect(() => {
    let cancelled = false;

    const loadDashboard = async () => {
      const [productsResult, ordersResult] = await Promise.allSettled([
        farmerService.getMyProducts({ page: 1, pageSize: 100 }),
        farmerService.getMyOrders({ page: 1, pageSize: 100 }),
      ]);

      if (cancelled) return;

      const products = toResource(productsResult);
      const orders = toResource(ordersResult);
      dispatch({
        type: "resolved",
        products: products.status === "success" ? { ...products, data: products.data.items } : products,
        orders: orders.status === "success" ? { ...orders, data: orders.data.items } : orders,
      });
    };

    void loadDashboard();
    return () => {
      cancelled = true;
    };
  }, [state.requestId]);

  return {
    ...state,
    retry: () => dispatch({ type: "retry" }),
  };
}
