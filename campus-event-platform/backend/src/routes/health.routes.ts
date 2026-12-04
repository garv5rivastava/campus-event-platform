// GET /api/health  ->  tells us if the server and the database are working.
// The frontend calls this to show the "System Status" card.
import { Router, Request, Response } from "express";
import mongoose from "mongoose";
import { getDatabaseStatus } from "../config/db";
import { env } from "../config/env";

const router = Router();

router.get("/", async (_req: Request, res: Response) => {
  const dbStatus = getDatabaseStatus();
  let dbPingMs: number | null = null;

  // Actually talk to the database, so "connected" really means it answers.
  if (dbStatus === "connected" && mongoose.connection.db) {
    const start = Date.now();
    try {
      await mongoose.connection.db.admin().ping();
      dbPingMs = Date.now() - start;
    } catch {
      dbPingMs = null;
    }
  }

  const healthy = dbStatus === "connected" && dbPingMs !== null;

  res.status(healthy ? 200 : 503).json({
    success: healthy,
    data: {
      server: "running",
      database: dbStatus,
      databaseName: mongoose.connection.name || null,
      dbPingMs: dbPingMs,
      environment: env.nodeEnv,
      uptimeSeconds: Math.round(process.uptime()),
      timestamp: new Date().toISOString(),
    },
  });
});

export default router;
