// Shapes of the JSON our backend sends back.
// Every response has { success, data } or { success: false, message }.

export interface ApiSuccess<T> {
  success: true;
  data: T;
}

export interface ApiFailure {
  success: false;
  message: string;
  details?: unknown;
}

export interface HealthData {
  server: string;
  database: "connected" | "connecting" | "disconnected" | "disconnecting" | "unknown";
  databaseName: string | null;
  dbPingMs: number | null;
  environment: string;
  uptimeSeconds: number;
  timestamp: string;
}
