import { createFarmerApiService, type FarmerApiServiceOptions } from "./farmerApi";
import type { FarmerService } from "./farmerService";
import { createMockFarmerService, type MockFarmerServiceOptions } from "./mockFarmerService";

export interface FarmerServiceFactoryOptions {
  useMockApi?: boolean;
  mockOptions?: MockFarmerServiceOptions;
  apiOptions?: FarmerApiServiceOptions;
}

export class FarmerServiceConfigurationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "FarmerServiceConfigurationError";
  }
}

function readMockApiSetting(): boolean {
  const configuredValue = process.env.NEXT_PUBLIC_USE_MOCK_API;

  if (configuredValue === "true") {
    return true;
  }

  if (configuredValue === "false") {
    return false;
  }

  return process.env.NODE_ENV !== "production";
}

export function createFarmerService(options: FarmerServiceFactoryOptions = {}): FarmerService {
  const useMockApi = options.useMockApi ?? readMockApiSetting();

  if (useMockApi) {
    if (process.env.NODE_ENV === "production") {
      throw new FarmerServiceConfigurationError("Mock FarmerService cannot run in production.");
    }

    return createMockFarmerService(options.mockOptions);
  }

  // Live mode uses the shared /api/v1 contract seam. Unconfirmed contract details
  // (image upload endpoint, low-stock threshold API, pickup/payment field names)
  // are intentionally left unmapped/inactive until backend Swagger confirms them.
  return createFarmerApiService(options.apiOptions);
}

export const farmerService = createFarmerService();
