import type { OrderStatus } from "./domain";

export interface ProductResponseDto {
  id: string;
  farmerId: string;
  name: string;
  description?: string | null;
  category: string;
  unit: string;
  priceEtb: number;
  stockQuantity: number;
  isActive: boolean;
  imageUrl?: string | null;
  createdUtc: string;
  updatedUtc: string;
}

export interface ProductCreateRequestDto {
  name: string;
  description?: string;
  category: string;
  unit: string;
  priceEtb: number;
  stockQuantity: number;
  isActive: boolean;
}

export type ProductUpdateRequestDto = ProductCreateRequestDto;

export interface OrderItemResponseDto {
  id: string;
  productId: string;
  productNameSnapshot: string;
  unit: string;
  unitPriceEtb: number;
  quantity: number;
  lineTotalEtb: number;
}

export interface FarmerOrderResponseDto {
  id: string;
  reference: string;
  customerId: string;
  customerName: string;
  customerContact?: string | null;
  farmerId: string;
  farmName?: string | null;
  pickupArea?: string | null;
  pickupTiming?: string | null;
  paymentNote?: string | null;
  status: OrderStatus;
  totalAmountEtb: number;
  items: OrderItemResponseDto[];
  createdUtc: string;
  updatedUtc: string;
}

export interface ApiErrorDetail {
  field?: string;
  code?: string;
  message: string;
}

export interface ApiErrorResponse {
  code: string;
  message: string;
  details: ApiErrorDetail[];
}

export interface ApiPageResponse<T> {
  items: T[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}
