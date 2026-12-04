import { AxiosError } from "axios";
import { api } from "./api";
import type { ApiSuccess, HealthData } from "../types/api";

// Calls GET /api/health.
// The backend replies 503 when the database is down but still sends the details,
// so we read the body from the error too instead of only showing "failed".
export async function fetchHealth(): Promise<HealthData> {
  try {
    const response = await api.get<ApiSuccess<HealthData>>("/health");
    return response.data.data;
  } catch (error) {
    if (error instanceof AxiosError && error.response?.status === 503 && error.response.data?.data) {
      return error.response.data.data as HealthData;
    }
    throw error;
  }
}
