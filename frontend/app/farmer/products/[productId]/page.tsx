import { FarmerProductEditPage } from "../../../../features/farmer/pages/FarmerProductEditPage";

export default async function FarmerProductEditRoute({ params }: { params: Promise<{ productId: string }> }) {
  const { productId } = await params;
  return <FarmerProductEditPage productId={productId} />;
}
