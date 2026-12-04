// One shared Axios instance for the whole app.
// Later phases add the JWT token to every request here (interceptor).
import axios, { AxiosError } from "axios";

const baseURL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const api = axios.create({
  baseURL: baseURL,
  timeout: 15000,
  headers: { "Content-Type": "application/json" },
});

// Turns any Axios error into a short message we can show to the user.
export function getErrorMessage(error: unknown): string {
  if (error instanceof AxiosError) {
    if (error.response?.data && typeof error.response.data === "object" && "message" in error.response.data) {
      return String(error.response.data.message);
    }
    if (error.code === "ECONNABORTED") {
      return "The server took too long to respond.";
    }
    if (!error.response) {
      return "Cannot reach the server. Is the backend running?";
    }
    return `Request failed with status ${error.response.status}`;
  }
  if (error instanceof Error) {
    return error.message;
  }
  return "Something went wrong";
}
