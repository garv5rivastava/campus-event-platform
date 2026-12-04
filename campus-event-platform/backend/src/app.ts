// Builds the Express app: security middleware, JSON parsing, routes and error handling.
// Kept separate from server.ts so tests can import the app without starting the server.
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { env } from "./config/env";
import apiRoutes from "./routes";
import { errorHandler, notFound } from "./middleware/errorHandler";
import { ApiError } from "./utils/ApiError";

const app = express();

// Render sits behind a proxy, this lets rate limiting see the real client IP
app.set("trust proxy", 1);

app.use(helmet());

app.use(
  cors({
    origin: function (origin, callback) {
      // allow tools like Postman/curl (no origin) and our own frontend
      if (!origin || env.clientUrls.includes(origin)) {
        callback(null, true);
      } else {
        callback(new ApiError(403, `CORS blocked for origin: ${origin}`));
      }
    },
    credentials: true,
  })
);

app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));

// Basic protection against too many requests from one IP
app.use(
  "/api",
  rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    limit: 1000,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: { success: false, message: "Too many requests, please try again later" },
  })
);

app.get("/", (_req, res) => {
  res.json({ success: true, message: "Campus Event Platform API is running. Try GET /api/health" });
});

app.use("/api", apiRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
