import { getMockOrdersForCustomer, mockProducts, type MockOrder, type MockOrderItem, type MockProduct } from "@/lib/mock-data";

const CART_KEY = "farmers-market-cart";
const LAST_ORDER_KEY = "farmers-market-last-order";
const CUSTOMER_ORDERS_KEY = "farmers-market-customer-orders";
const CURRENT_CUSTOMER_ID = "user-customer-001";

export interface CartEntry {
  productId: string;
  quantity: number;
}

export interface CartLine extends CartEntry {
  product: MockProduct;
  lineTotalEtb: number;
}

function readEntries(): CartEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const stored: unknown = JSON.parse(window.localStorage.getItem(CART_KEY) ?? "[]");
    if (!Array.isArray(stored)) return [];
    return stored.filter((entry): entry is CartEntry =>
      typeof entry?.productId === "string" && Number.isInteger(entry?.quantity) && entry.quantity > 0,
    );
  } catch {
    return [];
  }
}

function writeEntries(entries: CartEntry[]) {
  window.localStorage.setItem(CART_KEY, JSON.stringify(entries));
  window.dispatchEvent(new Event("farmers-market-cart-change"));
}

export function getCartLines(): CartLine[] {
  return readEntries().flatMap((entry) => {
    const product = mockProducts.find((item) => item.id === entry.productId && item.isActive);
    if (!product) return [];
    return [{ ...entry, product, lineTotalEtb: product.priceEtb * entry.quantity }];
  });
}

export function addProductToCart(product: MockProduct, quantity: number): string | null {
  if (!product.isActive || product.stockQuantity <= 0) return "This product is currently unavailable.";
  if (quantity > product.stockQuantity) return "There is not enough stock for that quantity.";

  const entries = readEntries();
  const existingLines = getCartLines();
  if (existingLines.length > 0 && existingLines.some((line) => line.product.farmerId !== product.farmerId)) {
    return "An order can include products from one farmer. Finish or clear your current order first.";
  }

  const existing = entries.find((entry) => entry.productId === product.id);
  const nextQuantity = (existing?.quantity ?? 0) + quantity;
  if (nextQuantity > product.stockQuantity) return "There is not enough stock for that quantity.";
  if (existing) existing.quantity = nextQuantity;
  else entries.push({ productId: product.id, quantity });
  writeEntries(entries);
  return null;
}

export function updateCartQuantity(productId: string, quantity: number) {
  const product = mockProducts.find((item) => item.id === productId);
  if (!product) return;
  if (quantity <= 0) {
    writeEntries(readEntries().filter((entry) => entry.productId !== productId));
    return;
  }
  writeEntries(readEntries().map((entry) => entry.productId === productId
    ? { ...entry, quantity: Math.min(quantity, product.stockQuantity) }
    : entry));
}

export function removeFromCart(productId: string) {
  writeEntries(readEntries().filter((entry) => entry.productId !== productId));
}

function readStoredOrders(): MockOrder[] | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CUSTOMER_ORDERS_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as MockOrder[]) : null;
  } catch {
    return null;
  }
}

function writeStoredOrders(orders: MockOrder[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(CUSTOMER_ORDERS_KEY, JSON.stringify(orders));
}

export function getCustomerOrders(): MockOrder[] {
  const seeded = getMockOrdersForCustomer(CURRENT_CUSTOMER_ID);
  if (typeof window === "undefined") return seeded;

  const stored = readStoredOrders();
  if (!stored) {
    writeStoredOrders(seeded);
    return [...seeded].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  return [...stored]
    .filter((order) => order.customerId === CURRENT_CUSTOMER_ID)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export function getCustomerOrderById(orderId: string): MockOrder | null {
  return getCustomerOrders().find((order) => order.id === orderId) ?? null;
}

export function cancelCustomerOrder(
  orderId: string,
): { ok: true; order: MockOrder } | { ok: false; reason: "not_found" | "invalid_transition"; order?: MockOrder } {
  const orders = getCustomerOrders();
  const target = orders.find((order) => order.id === orderId);
  if (!target) {
    return { ok: false, reason: "not_found" };
  }
  if (target.status !== "Pending") {
    return { ok: false, reason: "invalid_transition", order: target };
  }

  const updatedOrder: MockOrder = { ...target, status: "Cancelled" };
  const nextOrders = orders.map((order) => (order.id === orderId ? updatedOrder : order));
  writeStoredOrders(nextOrders);

  const lastOrder = getLastMockOrder();
  if (lastOrder?.id === orderId && typeof window !== "undefined") {
    window.localStorage.setItem(LAST_ORDER_KEY, JSON.stringify(updatedOrder));
  }

  return { ok: true, order: updatedOrder };
}

export function placeMockOrder(lines: CartLine[]): MockOrder | null {
  if (lines.length === 0) return null;
  const firstProduct = lines[0].product;
  if (lines.some((line) => line.product.farmerId !== firstProduct.farmerId)) return null;
  if (lines.some((line) => line.quantity > line.product.stockQuantity || !line.product.isActive)) return null;

  const items: MockOrderItem[] = lines.map((line, index) => ({
    id: `mock-item-${index + 1}`,
    productId: line.product.id,
    productName: line.product.name,
    unit: line.product.unit,
    unitPriceEtb: line.product.priceEtb,
    quantity: line.quantity,
    lineTotalEtb: line.lineTotalEtb,
  }));
  const order: MockOrder = {
    id: `FM-${String(Date.now()).slice(-6)}`,
    customerId: CURRENT_CUSTOMER_ID,
    customerName: "Aster Bekele",
    farmerId: firstProduct.farmerId,
    farmerName: firstProduct.farmerName,
    status: "Pending",
    totalAmountEtb: items.reduce((total, item) => total + item.lineTotalEtb, 0),
    createdAt: new Date().toISOString(),
    fulfillment: "Pickup",
    items,
  };

  const existing = getCustomerOrders();
  writeStoredOrders([order, ...existing]);
  window.localStorage.setItem(LAST_ORDER_KEY, JSON.stringify(order));
  writeEntries([]);
  return order;
}

export function getLastMockOrder(): MockOrder | null {
  if (typeof window === "undefined") return null;
  try {
    const stored = window.localStorage.getItem(LAST_ORDER_KEY);
    return stored ? JSON.parse(stored) as MockOrder : null;
  } catch {
    return null;
  }
}
