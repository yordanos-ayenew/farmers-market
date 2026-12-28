import { Suspense } from "react";
import type { Metadata } from "next";
import CustomerOrderDetail from "@/components/customer-order-detail";

export const metadata: Metadata = {
  title: "Order details | Farmers Market",
};

async function OrderDetailContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <CustomerOrderDetail orderId={id} />;
}

export default function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={null}>
      <OrderDetailContent params={params} />
    </Suspense>
  );
}
