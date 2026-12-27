export type UserRole = "Customer" | "Farmer" | "Admin";

export const ORDER_STATUSES = ["Pending", "Confirmed", "Completed", "Cancelled"] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number];

export type ProductUnit = "kg" | "bunch" | "piece" | "crate" | (string & {});

export interface FarmerProfile {
  id: string;
  fullName: string;
  farmName?: string | null;
  location?: string | null;
  role: "Farmer";
}

export interface Product {
  id: string;
  farmerId: string;
  name: string;
  description?: string | null;
  category: string;
  unit: ProductUnit;
  priceEtb: number;
  stockQuantity: number;
  isActive: boolean;
  imageUrl?: string | null;
  createdUtc: string;
  updatedUtc: string;
}

export interface OrderItem {
  id: string;
  orderId: string;
  productId: string;
  productNameSnapshot: string;
  unit: ProductUnit;
  unitPriceEtb: number;
  quantity: number;
  lineTotalEtb: number;
}

export interface FarmerOrder {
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
  items: OrderItem[];
  createdUtc: string;
  updatedUtc: string;
}

export interface ProductInput {
  name: string;
  description?: string;
  category: string;
  unit: ProductUnit;
  priceEtb: number;
  stockQuantity: number;
  isActive: boolean;
}

export interface ProductFilters {
  search?: string;
  status?: "all" | "active" | "inactive";
  category?: string;
  isActive?: boolean;
  page?: number;
  pageSize?: number;
}

export interface OrderFilters {
  search?: string;
  status?: OrderStatus | "all";
  page?: number;
  pageSize?: number;
}

export interface PageResult<T> {
  items: T[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}
