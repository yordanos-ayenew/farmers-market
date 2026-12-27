import { mapFarmerOrderResponseDto } from "../mappers/orderMapper";
import { mapProductInputToCreateRequestDto, mapProductInputToUpdateRequestDto, mapProductResponseDto } from "../mappers/productMapper";
import type { ApiErrorResponse, ApiPageResponse, FarmerOrderResponseDto, ProductResponseDto } from "../types/api";
import type { FarmerOrder, OrderFilters, PageResult, Product, ProductFilters, ProductInput } from "../types/domain";
import { FarmerServiceError, type FarmerService, type FarmerServiceErrorCode } from "./farmerService";

export interface FarmerApiServiceOptions {
  baseUrl?: string;
  fetchFn?: typeof fetch;
  getAccessToken?: () => string | null | Promise<string | null>;
}

type QueryValue = string | number | boolean | undefined;

function normalizeBaseUrl(baseUrl: string): string {
  return baseUrl.endsWith("/") ? baseUrl.slice(0, -1) : baseUrl;
}

function buildQuery(params: Record<string, QueryValue>): string {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === "") continue;
    search.set(key, String(value));
  }
  const query = search.toString();
  return query ? `?${query}` : "";
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isApiErrorResponse(value: unknown): value is ApiErrorResponse {
  return isRecord(value) && typeof value.code === "string" && typeof value.message === "string" && Array.isArray(value.details);
}

function mapStatusToCode(status: number, apiCode: string | undefined, fallback: FarmerServiceErrorCode): FarmerServiceErrorCode {
  const known: Record<string, FarmerServiceErrorCode> = {
    VALIDATION_FAILED: "VALIDATION_FAILED",
    FORBIDDEN_RESOURCE: "FORBIDDEN_RESOURCE",
    PRODUCT_NOT_FOUND: "PRODUCT_NOT_FOUND",
    ORDER_NOT_FOUND: "ORDER_NOT_FOUND",
    INVALID_ORDER_TRANSITION: "INVALID_ORDER_TRANSITION",
  };
  if (apiCode && known[apiCode]) return known[apiCode];
  if (status === 400) return "VALIDATION_FAILED";
  if (status === 401 || status === 403) return "FORBIDDEN_RESOURCE";
  if (status === 404) return fallback;
  if (status === 409) return "INVALID_ORDER_TRANSITION";
  return "SERVICE_UNAVAILABLE";
}

async function readError(response: Response, fallback: FarmerServiceErrorCode): Promise<FarmerServiceError> {
  let body: unknown = null;
  try {
    body = await response.json();
  } catch {
    body = null;
  }
  if (isApiErrorResponse(body)) {
    return new FarmerServiceError(response.status, mapStatusToCode(response.status, body.code, fallback), body.message);
  }
  const message = response.status === 401
    ? "Your session has expired. Please sign in again."
    : response.status === 403
      ? "You do not have access to this farmer resource."
      : response.status === 404
        ? "The requested resource was not found."
        : response.status === 409
          ? "This action is no longer valid for the current resource state."
          : "The farmer service is currently unavailable. Please try again.";
  return new FarmerServiceError(response.status, mapStatusToCode(response.status, undefined, fallback), message);
}

function ensurePage<T>(value: unknown): PageResult<T> {
  if (Array.isArray(value)) {
    return { items: value as T[], page: 1, pageSize: value.length || 20, totalCount: value.length, totalPages: 1 };
  }
  if (isRecord(value) && Array.isArray(value.items)) {
    const page = typeof value.page === "number" ? value.page : 1;
    const pageSize = typeof value.pageSize === "number" ? value.pageSize : (value.items as T[]).length || 20;
    const totalCount = typeof value.totalCount === "number" ? value.totalCount : (value.items as T[]).length;
    const totalPages = typeof value.totalPages === "number" ? value.totalPages : Math.max(1, Math.ceil(totalCount / Math.max(1, pageSize)));
    return { items: value.items as T[], page, pageSize, totalCount, totalPages };
  }
  throw new FarmerServiceError(500, "SERVICE_UNAVAILABLE", "The farmer service returned an unexpected response.");
}

export function createFarmerApiService(options: FarmerApiServiceOptions = {}): FarmerService {
  const baseUrl = normalizeBaseUrl(options.baseUrl ?? process.env.NEXT_PUBLIC_API_BASE_URL ?? "/api/v1");
  const fetchFn = options.fetchFn ?? fetch;

  const request = async <T>(path: string, init: RequestInit | undefined, fallback: FarmerServiceErrorCode): Promise<T> => {
    const token = (await options.getAccessToken?.()) ?? null;
    const headers = new Headers(init?.headers);
    if (!headers.has("Accept")) headers.set("Accept", "application/json");
    if (init?.body && !headers.has("Content-Type")) headers.set("Content-Type", "application/json");
    if (token) headers.set("Authorization", `Bearer ${token}`);

    let response: Response;
    try {
      response = await fetchFn(`${baseUrl}${path}`, { ...init, headers, credentials: "include" });
    } catch {
      throw new FarmerServiceError(503, "SERVICE_UNAVAILABLE", "Could not reach the farmer service. Check your connection and try again.");
    }

    if (!response.ok) throw await readError(response, fallback);
    if (response.status === 204) return undefined as T;

    const text = await response.text();
    if (!text) return undefined as T;
    try {
      return JSON.parse(text) as T;
    } catch {
      throw new FarmerServiceError(500, "SERVICE_UNAVAILABLE", "The farmer service returned an unreadable response.");
    }
  };

  return {
    async getMyProducts(filters: ProductFilters = {}): Promise<PageResult<Product>> {
      const query = buildQuery({
        search: filters.search,
        status: filters.status && filters.status !== "all" ? filters.status : undefined,
        category: filters.category,
        isActive: typeof filters.isActive === "boolean" ? filters.isActive : undefined,
        page: filters.page,
        pageSize: filters.pageSize,
      });
      const data = await request<ApiPageResponse<ProductResponseDto> | ProductResponseDto[]>(`/products${query}`, { method: "GET" }, "SERVICE_UNAVAILABLE");
      const page = ensurePage<ProductResponseDto>(data);
      return { ...page, items: page.items.map(mapProductResponseDto) };
    },

    async getProduct(id: string): Promise<Product> {
      const data = await request<ProductResponseDto>(`/products/${encodeURIComponent(id)}`, { method: "GET" }, "PRODUCT_NOT_FOUND");
      return mapProductResponseDto(data);
    },

    async createProduct(input: ProductInput): Promise<Product> {
      const data = await request<ProductResponseDto>("/products", { method: "POST", body: JSON.stringify(mapProductInputToCreateRequestDto(input)) }, "VALIDATION_FAILED");
      return mapProductResponseDto(data);
    },

    async updateProduct(id: string, input: ProductInput): Promise<Product> {
      const data = await request<ProductResponseDto>(`/products/${encodeURIComponent(id)}`, { method: "PUT", body: JSON.stringify(mapProductInputToUpdateRequestDto(input)) }, "PRODUCT_NOT_FOUND");
      return mapProductResponseDto(data);
    },

    async deactivateProduct(id: string): Promise<void> {
      // Soft-delete/deactivation contract follows the proposed API table (DELETE /products/{id}).
      // Image upload and low-stock threshold endpoints remain unconfirmed and are intentionally not called.
      await request<void>(`/products/${encodeURIComponent(id)}`, { method: "DELETE" }, "PRODUCT_NOT_FOUND");
    },

    async getMyOrders(filters: OrderFilters = {}): Promise<PageResult<FarmerOrder>> {
      const query = buildQuery({
        search: filters.search,
        status: filters.status && filters.status !== "all" ? filters.status : undefined,
        page: filters.page,
        pageSize: filters.pageSize,
      });
      const data = await request<ApiPageResponse<FarmerOrderResponseDto> | FarmerOrderResponseDto[]>(`/orders${query}`, { method: "GET" }, "SERVICE_UNAVAILABLE");
      const page = ensurePage<FarmerOrderResponseDto>(data);
      return { ...page, items: page.items.map(mapFarmerOrderResponseDto) };
    },

    async getOrder(id: string): Promise<FarmerOrder> {
      const data = await request<FarmerOrderResponseDto>(`/orders/${encodeURIComponent(id)}`, { method: "GET" }, "ORDER_NOT_FOUND");
      return mapFarmerOrderResponseDto(data);
    },

    async confirmOrder(id: string): Promise<FarmerOrder> {
      const data = await request<FarmerOrderResponseDto>(`/orders/${encodeURIComponent(id)}/confirm`, { method: "PATCH" }, "INVALID_ORDER_TRANSITION");
      return mapFarmerOrderResponseDto(data);
    },

    async completeOrder(id: string): Promise<FarmerOrder> {
      const data = await request<FarmerOrderResponseDto>(`/orders/${encodeURIComponent(id)}/complete`, { method: "PATCH" }, "INVALID_ORDER_TRANSITION");
      return mapFarmerOrderResponseDto(data);
    },

    async cancelOrder(id: string): Promise<FarmerOrder> {
      const data = await request<FarmerOrderResponseDto>(`/orders/${encodeURIComponent(id)}/cancel`, { method: "PATCH" }, "INVALID_ORDER_TRANSITION");
      return mapFarmerOrderResponseDto(data);
    },
  };
}
