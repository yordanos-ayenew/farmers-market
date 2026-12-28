import { Suspense } from "react";
import { FarmerOrderCancelPage } from "../../../../../features/farmer/pages/FarmerOrderCancelPage";

async function FarmerOrderCancelContent({ params }: { params: Promise<{ orderId: string }> }) {
  const { orderId } = await params;
  return <FarmerOrderCancelPage orderId={orderId} />;
}

export default function FarmerOrderCancelRoute({ params }: { params: Promise<{ orderId: string }> }) {
  return (
    <Suspense fallback={null}>
      <FarmerOrderCancelContent params={params} />
    </Suspense>
  );
}
