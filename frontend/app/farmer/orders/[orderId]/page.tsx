import { FarmerOrderDetailsPage } from "../../../../features/farmer/pages/FarmerOrderDetailsPage";

export default async function FarmerOrderDetailsRoute({ params }: { params: Promise<{ orderId: string }> }) {
  const { orderId } = await params;
  return <FarmerOrderDetailsPage orderId={orderId} />;
}
