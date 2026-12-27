import type {
  FarmerOrder,
  OrderFilters,
  OrderStatus,
  PageResult,
  Product,
  ProductFilters,
  ProductInput,
} from "../types/domain";
import { canPerformOrderAction } from "../utils/orderStatus";
import { FarmerServiceError, type FarmerService } from "./farmerService";

const MOCK_FARMER_ID = "farmer-01";
const MOCK_TIMESTAMP = "2026-12-26T08:00:00Z";

const initialProducts: readonly Product[] = [
  {
    id: "prod-1001",
    farmerId: MOCK_FARMER_ID,
    name: "Roma tomatoes",
    description: "Firm, juicy tomatoes grown outdoors in Holeta.",
    category: "Vegetables",
    unit: "kg",
    priceEtb: 85,
    stockQuantity: 18,
    isActive: true,
    imageUrl: null,
    createdUtc: "2026-12-20T08:00:00Z",
    updatedUtc: "2026-12-26T07:30:00Z",
  },
  {
    id: "prod-1002",
    farmerId: MOCK_FARMER_ID,
    name: "Red onions",
    description: "Fresh red onions.",
    category: "Vegetables",
    unit: "kg",
    priceEtb: 70,
    stockQuantity: 4,
    isActive: true,
    imageUrl: null,
    createdUtc: "2026-12-18T08:00:00Z",
    updatedUtc: "2026-12-25T07:30:00Z",
  },
  {
    id: "prod-1003",
    farmerId: MOCK_FARMER_ID,
    name: "Shiro potatoes",
    description: "Fresh potatoes from Holeta.",
    category: "Vegetables",
    unit: "kg",
    priceEtb: 65,
    stockQuantity: 22,
    isActive: true,
    imageUrl: null,
    createdUtc: "2026-12-15T08:00:00Z",
    updatedUtc: "2026-12-24T07:30:00Z",
  },
];

const initialOrders: readonly FarmerOrder[] = [
  {
    id: "order-1048",
    reference: "FM-1048",
    customerId: "customer-02",
    customerName: "Hana Tesfaye",
    customerContact: "hana.tesfaye@example.com",
    farmerId: MOCK_FARMER_ID,
    farmName: "Green Ridge Farm",
    pickupArea: "Holeta, Oromia",
    pickupTiming: "By arrangement",
    paymentNote: "Payment is arranged outside the app.",
    status: "Pending",
    totalAmountEtb: 240,
    items: [
      { id: "item-1", orderId: "order-1048", productId: "prod-1001", productNameSnapshot: "Roma tomatoes", unit: "kg", unitPriceEtb: 85, quantity: 2, lineTotalEtb: 170 },
      { id: "item-4", orderId: "order-1048", productId: "prod-1002", productNameSnapshot: "Red onions", unit: "kg", unitPriceEtb: 70, quantity: 1, lineTotalEtb: 70 },
    ],
    createdUtc: "2026-12-26T08:00:00Z",
    updatedUtc: "2026-12-26T08:00:00Z",
  },
  {
    id: "order-1041",
    reference: "FM-1041",
    customerId: "customer-03",
    customerName: "Meron Bekele",
    customerContact: null,
    farmerId: MOCK_FARMER_ID,
    status: "Confirmed",
    totalAmountEtb: 195,
    items: [{ id: "item-2", orderId: "order-1041", productId: "prod-1002", productNameSnapshot: "Red onions", unit: "kg", unitPriceEtb: 65, quantity: 3, lineTotalEtb: 195 }],
    createdUtc: "2026-12-24T08:00:00Z",
    updatedUtc: "2026-12-24T09:00:00Z",
  },
  {
    id: "order-1036",
    reference: "FM-1036",
    customerId: "customer-04",
    customerName: "Dawit Alemu",
    customerContact: null,
    farmerId: MOCK_FARMER_ID,
    status: "Completed",
    totalAmountEtb: 340,
    items: [{ id: "item-3", orderId: "order-1036", productId: "prod-1003", productNameSnapshot: "Shiro potatoes", unit: "kg", unitPriceEtb: 170, quantity: 2, lineTotalEtb: 340 }],
    createdUtc: "2026-12-22T08:00:00Z",
    updatedUtc: "2026-12-22T10:00:00Z",
  },
  {
    id: "order-1030",
    reference: "FM-1030",
    customerId: "customer-05",
    customerName: "Selam Mulu",
    customerContact: null,
    farmerId: MOCK_FARMER_ID,
    farmName: "Green Ridge Farm",
    pickupArea: "Holeta, Oromia",
    pickupTiming: "By arrangement",
    paymentNote: "Payment is arranged outside the app.",
    status: "Cancelled",
    totalAmountEtb: 140,
    items: [{ id: "item-5", orderId: "order-1030", productId: "prod-1002", productNameSnapshot: "Red onions", unit: "kg", unitPriceEtb: 70, quantity: 2, lineTotalEtb: 140 }],
    createdUtc: "2026-12-21T08:00:00Z",
    updatedUtc: "2026-12-21T09:00:00Z",
  },
];

export interface MockFarmerServiceOptions {
  latencyMs?: number;
}

export interface MockFarmerService extends FarmerService {
  reset(): void;
}

function cloneProduct(product: Product): Product {
  return { ...product };
}

function cloneOrder(order: FarmerOrder): FarmerOrder {
  return { ...order, items: order.items.map((item) => ({ ...item })) };
}

function createPageResult<T>(items: readonly T[], page = 1, pageSize = 20): PageResult<T> {
  const normalizedPage = Math.max(1, Math.floor(page));
  const normalizedPageSize = Math.max(1, Math.floor(pageSize));
  const totalCount = items.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / normalizedPageSize));
  const start = (normalizedPage - 1) * normalizedPageSize;

  return {
    items: items.slice(start, start + normalizedPageSize),
    page: normalizedPage,
    pageSize: normalizedPageSize,
    totalCount,
    totalPages,
  };
}

function matchesSearch(value: string, search: string | undefined): boolean {
  return search === undefined || search.trim() === "" || value.toLocaleLowerCase().includes(search.trim().toLocaleLowerCase());
}

function nextMockTimestamp(sequence: number): string {
  return new Date(Date.parse(MOCK_TIMESTAMP) + sequence * 60_000).toISOString();
}

export function createMockFarmerService(options: MockFarmerServiceOptions = {}): MockFarmerService {
  const latencyMs = options.latencyMs ?? 250;
  let products = initialProducts.map(cloneProduct);
  let orders = initialOrders.map(cloneOrder);
  let mutationSequence = 0;
  let nextProductNumber = 1004;

  const delay = () => new Promise<void>((resolve) => setTimeout(resolve, latencyMs));
  const mutationTimestamp = () => {
    mutationSequence += 1;
    return nextMockTimestamp(mutationSequence);
  };

  const findOrder = (id: string): FarmerOrder => {
    const order = orders.find((candidate) => candidate.id === id);
    if (order === undefined) {
      throw new FarmerServiceError(404, "ORDER_NOT_FOUND", "Order not found.");
    }
    return order;
  };

  const updateOrderStatus = async (id: string, action: "confirm" | "complete" | "cancel", nextStatus: OrderStatus): Promise<FarmerOrder> => {
    await delay();
    const order = findOrder(id);
    if (!canPerformOrderAction(order.status, action)) {
      throw new FarmerServiceError(409, "INVALID_ORDER_TRANSITION", "This order cannot make that transition.");
    }
    order.status = nextStatus;
    order.updatedUtc = mutationTimestamp();
    return cloneOrder(order);
  };

  return {
    async getMyProducts(filters = {}): Promise<PageResult<Product>> {
      await delay();
      const matchingProducts = products.filter((product) => {
        const matchesStatus =
          filters.status === undefined ||
          filters.status === "all" ||
          (filters.status === "active" && product.isActive) ||
          (filters.status === "inactive" && !product.isActive);
        const matchesActive = filters.isActive === undefined || product.isActive === filters.isActive;
        const matchesCategory = filters.category === undefined || product.category === filters.category;
        return matchesStatus && matchesActive && matchesCategory && matchesSearch(product.name, filters.search);
      });
      const page = createPageResult(matchingProducts.map(cloneProduct), filters.page, filters.pageSize);
      return { ...page, items: page.items.map(cloneProduct) };
    },

    async getProduct(id): Promise<Product> {
      await delay();
      const product = products.find((candidate) => candidate.id === id);
      if (product === undefined) {
        throw new FarmerServiceError(404, "PRODUCT_NOT_FOUND", "Product not found.");
      }
      return cloneProduct(product);
    },

    async createProduct(input): Promise<Product> {
      await delay();
      const timestamp = mutationTimestamp();
      const product: Product = {
        id: `prod-${nextProductNumber}`,
        farmerId: MOCK_FARMER_ID,
        name: input.name.trim(),
        description: input.description?.trim() || null,
        category: input.category,
        unit: input.unit,
        priceEtb: input.priceEtb,
        stockQuantity: input.stockQuantity,
        isActive: input.isActive,
        imageUrl: null,
        createdUtc: timestamp,
        updatedUtc: timestamp,
      };
      nextProductNumber += 1;
      products = [...products, product];
      return cloneProduct(product);
    },

    async updateProduct(id, input): Promise<Product> {
      await delay();
      const index = products.findIndex((candidate) => candidate.id === id);
      if (index === -1) {
        throw new FarmerServiceError(404, "PRODUCT_NOT_FOUND", "Product not found.");
      }
      const current = products[index];
      const updated: Product = {
        ...current,
        name: input.name.trim(),
        description: input.description?.trim() || null,
        category: input.category,
        unit: input.unit,
        priceEtb: input.priceEtb,
        stockQuantity: input.stockQuantity,
        isActive: input.isActive,
        updatedUtc: mutationTimestamp(),
      };
      products = products.map((product, productIndex) => (productIndex === index ? updated : product));
      return cloneProduct(updated);
    },

    async deactivateProduct(id): Promise<void> {
      await delay();
      const index = products.findIndex((candidate) => candidate.id === id);
      if (index === -1) {
        throw new FarmerServiceError(404, "PRODUCT_NOT_FOUND", "Product not found.");
      }
      const current = products[index];
      products = products.map((product, productIndex) =>
        productIndex === index ? { ...current, isActive: false, updatedUtc: mutationTimestamp() } : product,
      );
    },

    async getMyOrders(filters = {}): Promise<PageResult<FarmerOrder>> {
      await delay();
      const matchingOrders = orders
        .filter((order) => {
          const matchesStatus = filters.status === undefined || filters.status === "all" || order.status === filters.status;
          const searchable = `${order.reference} ${order.customerName}`;
          return matchesStatus && matchesSearch(searchable, filters.search);
        })
        .sort((left, right) => Date.parse(right.createdUtc) - Date.parse(left.createdUtc));
      const page = createPageResult(matchingOrders.map(cloneOrder), filters.page, filters.pageSize);
      return { ...page, items: page.items.map(cloneOrder) };
    },

    async getOrder(id): Promise<FarmerOrder> {
      await delay();
      return cloneOrder(findOrder(id));
    },

    confirmOrder(id): Promise<FarmerOrder> {
      return updateOrderStatus(id, "confirm", "Confirmed");
    },

    completeOrder(id): Promise<FarmerOrder> {
      return updateOrderStatus(id, "complete", "Completed");
    },

    cancelOrder(id): Promise<FarmerOrder> {
      return updateOrderStatus(id, "cancel", "Cancelled");
    },

    reset(): void {
      products = initialProducts.map(cloneProduct);
      orders = initialOrders.map(cloneOrder);
      mutationSequence = 0;
      nextProductNumber = 1004;
    },
  };
}
