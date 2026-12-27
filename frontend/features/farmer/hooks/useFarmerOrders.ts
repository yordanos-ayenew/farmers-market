"use client";

import { useEffect, useMemo, useReducer, useState } from "react";
import { farmerService } from "../services/farmerServiceFactory";
import type { FarmerOrder, OrderStatus } from "../types/domain";

export type OrderStatusFilter = "all" | OrderStatus;

type OrdersResource =
  | { status: "loading"; data: null; error: null }
  | { status: "success"; data: FarmerOrder[]; error: null }
  | { status: "error"; data: null; error: Error };

interface OrdersState {
  resource: OrdersResource;
  requestId: number;
}

type OrdersAction = { type: "retry" } | { type: "resolved"; resource: OrdersResource };

function ordersReducer(state: OrdersState, action: OrdersAction): OrdersState {
  if (action.type === "retry") {
    return { resource: { status: "loading", data: null, error: null }, requestId: state.requestId + 1 };
  }
  return { ...state, resource: action.resource };
}

export function useFarmerOrders() {
  const [state, dispatch] = useReducer(ordersReducer, { resource: { status: "loading", data: null, error: null }, requestId: 0 });
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<OrderStatusFilter>("all");

  useEffect(() => {
    let cancelled = false;
    const loadOrders = async () => {
      try {
        const result = await farmerService.getMyOrders({ page: 1, pageSize: 100 });
        if (!cancelled) dispatch({ type: "resolved", resource: { status: "success", data: result.items, error: null } });
      } catch (error) {
        if (!cancelled) dispatch({ type: "resolved", resource: { status: "error", data: null, error: error instanceof Error ? error : new Error("Could not load pickup orders.") } });
      }
    };
    void loadOrders();
    return () => { cancelled = true; };
  }, [state.requestId]);

  const filteredOrders = useMemo(() => {
    if (state.resource.status !== "success") return [];
    const normalizedSearch = search.trim().toLocaleLowerCase();
    return state.resource.data.filter((order) => {
      const haystack = `${order.reference} ${order.customerName}`.toLocaleLowerCase();
      const matchesSearch = normalizedSearch === "" || haystack.includes(normalizedSearch);
      const matchesStatus = status === "all" || order.status === status;
      return matchesSearch && matchesStatus;
    });
  }, [search, state.resource, status]);

  const counts = useMemo(() => {
    if (state.resource.status !== "success") return { pending: 0, confirmed: 0 };
    return {
      pending: state.resource.data.filter((order) => order.status === "Pending").length,
      confirmed: state.resource.data.filter((order) => order.status === "Confirmed").length,
    };
  }, [state.resource]);

  return {
    resource: state.resource,
    search,
    setSearch,
    status,
    setStatus,
    filteredOrders,
    counts,
    clearFilters: () => { setSearch(""); setStatus("all"); },
    retry: () => dispatch({ type: "retry" }),
  };
}
