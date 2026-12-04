// Connects to MongoDB Atlas using Mongoose and reports the connection state.
import mongoose from "mongoose";
import { env } from "./env";

export async function connectDatabase(): Promise<void> {
  mongoose.connection.on("connected", () => {
    console.log(`[db] Connected to MongoDB (database: ${mongoose.connection.name})`);
  });

  mongoose.connection.on("disconnected", () => {
    console.warn("[db] Disconnected from MongoDB");
  });

  mongoose.connection.on("error", (error) => {
    console.error("[db] MongoDB error:", error.message);
  });

  await mongoose.connect(env.mongoUri, {
    serverSelectionTimeoutMS: 10000, // give up after 10 seconds instead of hanging
  });
}

// Mongoose readyState numbers converted into readable words for the health route.
export function getDatabaseStatus(): string {
  const states: Record<number, string> = {
    0: "disconnected",
    1: "connected",
    2: "connecting",
    3: "disconnecting",
  };
  return states[mongoose.connection.readyState] ?? "unknown";
}

export async function disconnectDatabase(): Promise<void> {
  await mongoose.connection.close();
}
