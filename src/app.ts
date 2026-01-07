// src/app.ts
import express, { Application } from "express";
import dotenv from "dotenv";
import morgan from "morgan";
import cors from "cors";
import { UserRoutes } from "./modules/user/user.routes";

// Load environment variables
dotenv.config();

const app: Application = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Routes
app.use("/api/users", UserRoutes); // All user routes prefixed with /api/users

// Health check route
app.get("/api/health", (_req, res) => {
  res.status(200).json({ status: "success", message: "API is running 🚀" });
});

// Global error handler
app.use((err: any, _req: any, res: any, _next: any) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    status: "error",
    message: err.message || "Internal Server Error",
  });
});

export default app;
