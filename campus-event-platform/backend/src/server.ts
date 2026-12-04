// Entry point: connect to the database first, then start listening for requests.
import app from "./app";
import { env } from "./config/env";
import { connectDatabase, disconnectDatabase } from "./config/db";

async function startServer(): Promise<void> {
  try {
    await connectDatabase();
  } catch (error) {
    console.error("[db] Could not connect to MongoDB:", (error as Error).message);
    console.error("[db] Check MONGODB_URI in backend/.env and Network Access in MongoDB Atlas.");
    process.exit(1);
  }

  const server = app.listen(env.port, () => {
    console.log(`[server] API running at http://localhost:${env.port} (${env.nodeEnv})`);
  });

  // Close everything cleanly when the process is stopped (Ctrl+C or Render restart)
  const shutdown = async (signal: string) => {
    console.log(`[server] ${signal} received, shutting down...`);
    server.close(async () => {
      await disconnectDatabase();
      process.exit(0);
    });
  };

  process.on("SIGINT", () => shutdown("SIGINT"));
  process.on("SIGTERM", () => shutdown("SIGTERM"));
}

startServer();
