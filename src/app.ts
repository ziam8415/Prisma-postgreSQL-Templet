// src/app.ts
import express, { Application } from "express";
import dotenv from "dotenv";
import { UserRoutes } from "./modules/user/user.routes";
import { applyGlobalMiddleware, globalErrorHandler } from "./middlewares";

dotenv.config();

const app: Application = express();

// Apply all global middleware
applyGlobalMiddleware(app);

// Routes
app.use("/api/users", UserRoutes);

// Health check
app.get("/api/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "API is running 🚀",
  });
});

// Global error handler (MUST be last)
app.use(globalErrorHandler);

export default app;
