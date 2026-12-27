import type { FarmerService } from "./farmerService";
import { createMockFarmerService, type MockFarmerServiceOptions } from "./mockFarmerService";

export interface FarmerServiceFactoryOptions {
  useMockApi?: boolean;
  mockOptions?: MockFarmerServiceOptions;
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

  throw new FarmerServiceConfigurationError(
    "The live FarmerService adapter is not configured. Confirm the API contract before disabling mock mode.",
  );
}

export const farmerService = createFarmerService();
