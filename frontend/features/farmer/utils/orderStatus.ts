import { ORDER_STATUSES, type OrderStatus } from "../types/domain";

export const ORDER_ACTIONS = ["confirm", "complete", "cancel"] as const;
export type OrderAction = (typeof ORDER_ACTIONS)[number];

const actionsByStatus: Record<OrderStatus, readonly OrderAction[]> = {
  Pending: ["confirm", "cancel"],
  Confirmed: ["complete", "cancel"],
  Completed: [],
  Cancelled: [],
};

export function isOrderStatus(value: string): value is OrderStatus {
  return (ORDER_STATUSES as readonly string[]).includes(value);
}

export function getAvailableOrderActions(status: OrderStatus): readonly OrderAction[] {
  return actionsByStatus[status];
}

export function canPerformOrderAction(status: OrderStatus, action: OrderAction): boolean {
  return getAvailableOrderActions(status).includes(action);
}

export function isTerminalOrderStatus(status: OrderStatus): boolean {
  return status === "Completed" || status === "Cancelled";
}
