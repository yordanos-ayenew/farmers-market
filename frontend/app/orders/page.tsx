import type { Metadata } from "next";
import CustomerOrders from "@/components/customer-orders";

export const metadata: Metadata = {
  title: "My orders | Farmers Market",
};

export default function OrdersPage() {
  return <CustomerOrders />;
}
