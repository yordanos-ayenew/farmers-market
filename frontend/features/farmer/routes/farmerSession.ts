import type { FarmerProfile } from "../types/domain";

export type FarmerSessionState = "loading" | "authenticated" | "unauthenticated";

export interface FarmerSession {
  state: FarmerSessionState;
  user: FarmerProfile | null;
}

export interface FarmerSessionSource {
  getSession(): FarmerSession;
}

const mockFarmerProfile: FarmerProfile = {
  id: "farmer-01",
  fullName: "Mekdes Bekele",
  farmName: "Green Ridge Farm",
  location: "Holeta, Oromia",
  role: "Farmer",
};

function isMockMode(): boolean {
  const setting = process.env.NEXT_PUBLIC_USE_MOCK_API;
  return process.env.NODE_ENV !== "production" && setting !== "false";
}

export function createMockFarmerSessionSource(): FarmerSessionSource {
  return {
    getSession: () => ({ state: "authenticated", user: mockFarmerProfile }),
  };
}

export function createUnavailableFarmerSessionSource(): FarmerSessionSource {
  return {
    getSession: () => ({ state: "unauthenticated", user: null }),
  };
}

export function createDefaultFarmerSessionSource(): FarmerSessionSource {
  return isMockMode() ? createMockFarmerSessionSource() : createUnavailableFarmerSessionSource();
}
