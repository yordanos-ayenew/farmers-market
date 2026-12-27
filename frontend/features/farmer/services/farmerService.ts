import type {
  FarmerOrder,
  OrderFilters,
  PageResult,
  Product,
  ProductFilters,
  ProductInput,
} from "../types/domain";

export type FarmerServiceErrorCode =
  | "VALIDATION_FAILED"
  | "FORBIDDEN_RESOURCE"
  | "PRODUCT_NOT_FOUND"
  | "ORDER_NOT_FOUND"
  | "INVALID_ORDER_TRANSITION"
  | "SERVICE_UNAVAILABLE";

export class FarmerServiceError extends Error {
  readonly status: number;
  readonly code: FarmerServiceErrorCode;

  constructor(status: number, code: FarmerServiceErrorCode, message: string) {
    super(message);
    this.name = "FarmerServiceError";
    this.status = status;
    this.code = code;
  }
}

export interface FarmerService {
  getMyProducts(filters?: ProductFilters): Promise<PageResult<Product>>;
  getProduct(id: string): Promise<Product>;
  createProduct(input: ProductInput): Promise<Product>;
  updateProduct(id: string, input: ProductInput): Promise<Product>;
  deactivateProduct(id: string): Promise<void>;
  getMyOrders(filters?: OrderFilters): Promise<PageResult<FarmerOrder>>;
  getOrder(id: string): Promise<FarmerOrder>;
  confirmOrder(id: string): Promise<FarmerOrder>;
  completeOrder(id: string): Promise<FarmerOrder>;
  cancelOrder(id: string): Promise<FarmerOrder>;
}
