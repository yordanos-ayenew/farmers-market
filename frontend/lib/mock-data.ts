/**
 * Temporary frontend fixtures for development while the API is being built.
 * Replace imports from this module with API calls once endpoints are available.
 * Values follow the project guide: ETB prices, one farmer per order, and pickup.
 */

export type UserRole = "Customer" | "Farmer" | "Admin";
export type OrderStatus = "Pending" | "Confirmed" | "Completed" | "Cancelled";
export type ProductUnit = "kg" | "bunch" | "piece" | "dozen" | "crate";

export interface MockUser {
  id: string;
  fullName: string;
  role: UserRole;
  location: string;
}

export interface MockProduct {
  id: string;
  farmerId: string;
  farmerName: string;
  name: string;
  description: string;
  category: string;
  unit: ProductUnit;
  priceEtb: number;
  stockQuantity: number;
  isActive: boolean;
  location: string;
  /** Remote image URL; keep a placeholder fallback in the UI if it fails to load. */
  imageUrl: string | null;
}

export interface MockOrderItem {
  id: string;
  productId: string;
  productName: string;
  unit: ProductUnit;
  unitPriceEtb: number;
  quantity: number;
  lineTotalEtb: number;
}

export interface MockOrder {
  id: string;
  customerId: string;
  customerName: string;
  farmerId: string;
  farmerName: string;
  status: OrderStatus;
  totalAmountEtb: number;
  createdAt: string;
  fulfillment: "Pickup";
  items: MockOrderItem[];
}

export const mockUsers: MockUser[] = [
  { id: "user-customer-001", fullName: "Aster Bekele", role: "Customer", location: "Addis Ababa" },
  { id: "user-farmer-001", fullName: "Green Ridge Farm", role: "Farmer", location: "Holeta" },
  { id: "user-farmer-002", fullName: "Mulu Family Farm", role: "Farmer", location: "Sebeta" },
  { id: "user-farmer-003", fullName: "Abebe Grain Farm", role: "Farmer", location: "Debre Zeit" },
  { id: "user-farmer-004", fullName: "Lomi Valley Farm", role: "Farmer", location: "Arba Minch" },
];

export const mockCategories = ["Vegetables", "Grains", "Eggs", "Fruit"] as const;
export const mockLocations = ["All locations", "Holeta", "Debre Zeit", "Sebeta", "Arba Minch"] as const;

export const mockProducts: MockProduct[] = [
  {
    id: "product-tomatoes-001",
    farmerId: "user-farmer-001",
    farmerName: "Green Ridge Farm",
    name: "Roma tomatoes",
    description: "Fresh, firm tomatoes picked from a nearby family farm.",
    category: "Vegetables",
    unit: "kg",
    priceEtb: 85,
    stockQuantity: 24,
    isActive: true,
    location: "Holeta",
    imageUrl: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "product-eggs-001",
    farmerId: "user-farmer-002",
    farmerName: "Mulu Family Farm",
    name: "Farm eggs",
    description: "Farm-fresh eggs, carefully collected and packed.",
    category: "Eggs",
    unit: "dozen",
    priceEtb: 180,
    stockQuantity: 60,
    isActive: true,
    location: "Sebeta",
    imageUrl: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "product-onions-001",
    farmerId: "user-farmer-001",
    farmerName: "Green Ridge Farm",
    name: "Red onions",
    description: "Locally grown onions with a mild, sweet flavor.",
    category: "Vegetables",
    unit: "kg",
    priceEtb: 70,
    stockQuantity: 4,
    isActive: true,
    location: "Holeta",
    imageUrl: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "product-teff-001",
    farmerId: "user-farmer-003",
    farmerName: "Abebe Grain Farm",
    name: "White teff",
    description: "Cleaned white teff from the current harvest.",
    category: "Grains",
    unit: "kg",
    priceEtb: 165,
    stockQuantity: 32,
    isActive: true,
    location: "Debre Zeit",
    imageUrl: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "product-potatoes-001",
    farmerId: "user-farmer-001",
    farmerName: "Green Ridge Farm",
    name: "Shiro potatoes",
    description: "Earthy red potatoes, sorted and ready for pickup.",
    category: "Vegetables",
    unit: "kg",
    priceEtb: 55,
    stockQuantity: 16,
    isActive: true,
    location: "Holeta",
    imageUrl: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "product-bananas-001",
    farmerId: "user-farmer-004",
    farmerName: "Lomi Valley Farm",
    name: "Sweet bananas",
    description: "Sweet, locally grown bananas sold by the kilogram.",
    category: "Fruit",
    unit: "kg",
    priceEtb: 95,
    stockQuantity: 0,
    isActive: true,
    location: "Arba Minch",
    imageUrl: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=900&q=80",
  },
];

export const mockOrders: MockOrder[] = [
  {
    id: "FM-1048",
    customerId: "user-customer-001",
    customerName: "Aster Bekele",
    farmerId: "user-farmer-001",
    farmerName: "Green Ridge Farm",
    status: "Pending",
    totalAmountEtb: 170,
    createdAt: "2026-12-26T07:42:00Z",
    fulfillment: "Pickup",
    items: [
      {
        id: "item-1048-1",
        productId: "product-tomatoes-001",
        productName: "Roma tomatoes",
        unit: "kg",
        unitPriceEtb: 85,
        quantity: 2,
        lineTotalEtb: 170,
      },
    ],
  },
  {
    id: "FM-1036",
    customerId: "user-customer-001",
    customerName: "Aster Bekele",
    farmerId: "user-farmer-002",
    farmerName: "Mulu Family Farm",
    status: "Confirmed",
    totalAmountEtb: 180,
    createdAt: "2026-12-25T09:15:00Z",
    fulfillment: "Pickup",
    items: [
      {
        id: "item-1036-1",
        productId: "product-eggs-001",
        productName: "Farm eggs",
        unit: "dozen",
        unitPriceEtb: 180,
        quantity: 1,
        lineTotalEtb: 180,
      },
    ],
  },
];

/** A farmer-scoped product list for dashboard and product-management screens. */
export function getMockProductsForFarmer(farmerId: string): MockProduct[] {
  return mockProducts.filter((product) => product.farmerId === farmerId);
}

/** A farmer-scoped order list for farmer order-management screens. */
export function getMockOrdersForFarmer(farmerId: string): MockOrder[] {
  return mockOrders.filter((order) => order.farmerId === farmerId);
}

/** Customer list for My Orders; a real API must enforce this ownership check. */
export function getMockOrdersForCustomer(customerId: string): MockOrder[] {
  return mockOrders.filter((order) => order.customerId === customerId);
}
