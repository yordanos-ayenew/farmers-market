"use client";

import { useEffect, useReducer } from "react";
import { farmerService } from "../services/farmerServiceFactory";
import type { FarmerOrder } from "../types/domain";

type OrderState =
  | { status: "loading"; order: null; error: null }
  | { status: "success"; order: FarmerOrder; error: null }
  | { status: "error"; order: null; error: Error };

type OrderAction = { type: "retry" } | { type: "resolved"; state: OrderState };

function orderReducer(state: OrderState & { requestId: number }, action: OrderAction): OrderState & { requestId: number } {
  if (action.type === "retry") return { status: "loading", order: null, error: null, requestId: state.requestId + 1 };
  return { ...action.state, requestId: state.requestId };
}

export function useFarmerOrder(orderId: string) {
  const [state, dispatch] = useReducer(orderReducer, { status: "loading", order: null, error: null, requestId: 0 });

  useEffect(() => {
    let cancelled = false;
    const loadOrder = async () => {
      try {
        const order = await farmerService.getOrder(orderId);
        if (!cancelled) dispatch({ type: "resolved", state: { status: "success", order, error: null } });
      } catch (error) {
        if (!cancelled) dispatch({ type: "resolved", state: { status: "error", order: null, error: error instanceof Error ? error : new Error("Couldn't load this order.") } });
      }
    };
    void loadOrder();
    return () => { cancelled = true; };
  }, [orderId, state.requestId]);

  return { ...state, retry: () => dispatch({ type: "retry" }) };
}
