import type { Metadata } from "next";
import CustomerOrderDetail from "@/components/customer-order-detail";

export const metadata: Metadata = {
  title: "Order details | Farmers Market",
};

export default async function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <CustomerOrderDetail orderId={id} />;
}
