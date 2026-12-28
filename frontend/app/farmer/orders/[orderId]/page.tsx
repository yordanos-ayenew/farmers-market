import { Suspense } from "react";
import { FarmerOrderDetailsPage } from "../../../../features/farmer/pages/FarmerOrderDetailsPage";

async function FarmerOrderDetailsContent({ params }: { params: Promise<{ orderId: string }> }) {
  const { orderId } = await params;
  return <FarmerOrderDetailsPage orderId={orderId} />;
}

export default function FarmerOrderDetailsRoute({ params }: { params: Promise<{ orderId: string }> }) {
  return (
    <Suspense fallback={null}>
      <FarmerOrderDetailsContent params={params} />
    </Suspense>
  );
}
