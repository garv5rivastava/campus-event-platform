// All API routes are registered here under /api.
// New modules (auth, events, bookings...) will be added in later phases.
import { Router } from "express";
import healthRoutes from "./health.routes";

const router = Router();

router.use("/health", healthRoutes);

export default router;
