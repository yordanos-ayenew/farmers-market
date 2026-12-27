import { FarmerOrderCancelPage } from "../../../../../features/farmer/pages/FarmerOrderCancelPage";

export default async function FarmerOrderCancelRoute({ params }: { params: Promise<{ orderId: string }> }) {
  const { orderId } = await params;
  return <FarmerOrderCancelPage orderId={orderId} />;
}
