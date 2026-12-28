import { Suspense } from "react";
import { FarmerProductDeactivatePage } from "../../../../../features/farmer/pages/FarmerProductDeactivatePage";

async function FarmerProductDeactivateContent({ params }: { params: Promise<{ productId: string }> }) {
  const { productId } = await params;
  return <FarmerProductDeactivatePage productId={productId} />;
}

export default function FarmerProductDeactivateRoute({ params }: { params: Promise<{ productId: string }> }) {
  return (
    <Suspense fallback={null}>
      <FarmerProductDeactivateContent params={params} />
    </Suspense>
  );
}
