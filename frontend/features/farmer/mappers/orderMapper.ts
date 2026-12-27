import type { FarmerOrderResponseDto, OrderItemResponseDto } from "../types/api";
import type { FarmerOrder, OrderItem } from "../types/domain";

export function mapOrderItemResponseDto(dto: OrderItemResponseDto, orderId: string): OrderItem {
  return {
    id: dto.id,
    orderId,
    productId: dto.productId,
    productNameSnapshot: dto.productNameSnapshot,
    unit: dto.unit,
    unitPriceEtb: dto.unitPriceEtb,
    quantity: dto.quantity,
    lineTotalEtb: dto.lineTotalEtb,
  };
}

export function mapFarmerOrderResponseDto(dto: FarmerOrderResponseDto): FarmerOrder {
  return {
    id: dto.id,
    reference: dto.reference,
    customerId: dto.customerId,
    customerName: dto.customerName,
    customerContact: dto.customerContact,
    farmerId: dto.farmerId,
    farmName: dto.farmName,
    pickupArea: dto.pickupArea,
    pickupTiming: dto.pickupTiming,
    paymentNote: dto.paymentNote,
    status: dto.status,
    totalAmountEtb: dto.totalAmountEtb,
    items: dto.items.map((item) => mapOrderItemResponseDto(item, dto.id)),
    createdUtc: dto.createdUtc,
    updatedUtc: dto.updatedUtc,
  };
}
