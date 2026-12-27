import { FarmerProductDeactivatePage } from "../../../../../features/farmer/pages/FarmerProductDeactivatePage";

export default async function FarmerProductDeactivateRoute({ params }: { params: Promise<{ productId: string }> }) {
  const { productId } = await params;
  return <FarmerProductDeactivatePage productId={productId} />;
}
