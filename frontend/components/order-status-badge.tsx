import type { OrderStatus } from "@/lib/mock-data";

const STATUS_STYLE: Record<OrderStatus, string> = {
  Pending: "order-status-badge status-pending",
  Confirmed: "order-status-badge status-confirmed",
  Completed: "order-status-badge status-completed",
  Cancelled: "order-status-badge status-cancelled",
};

export function getOrderStatusDescription(status: OrderStatus): string {
  switch (status) {
    case "Pending":
      return "Submitted and waiting for the farmer to confirm.";
    case "Confirmed":
      return "The farmer accepted your order and is preparing it for pickup.";
    case "Completed":
      return "Pickup has been completed.";
    case "Cancelled":
      return "This order was cancelled and cannot be reopened.";
  }
}

export default function OrderStatusBadge({ status }: { status: OrderStatus }) {
  return <span className={STATUS_STYLE[status]}>{status}</span>;
}
