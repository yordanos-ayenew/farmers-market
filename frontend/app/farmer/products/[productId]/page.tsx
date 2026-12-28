import { Suspense } from "react";
import { FarmerProductEditPage } from "../../../../features/farmer/pages/FarmerProductEditPage";

async function FarmerProductEditContent({ params }: { params: Promise<{ productId: string }> }) {
  const { productId } = await params;
  return <FarmerProductEditPage productId={productId} />;
}

export default function FarmerProductEditRoute({ params }: { params: Promise<{ productId: string }> }) {
  return (
    <Suspense fallback={null}>
      <FarmerProductEditContent params={params} />
    </Suspense>
  );
}
