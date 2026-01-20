// src/server.ts
import dotenv from "dotenv";
import { App } from "./App";
import { DatabaseConfig } from "./database/DatabaseConfig";

// Load environment variables
dotenv.config();

async function bootstrap() {
  try {
    console.log("🔧 Starting Car Rental API...");

    // Test database connection
    const dbConnected = await DatabaseConfig.testConnection();
    if (!dbConnected) {
      throw new Error("Failed to connect to database");
    }

    // Start server
    const app = new App();
    await app.start();

    // Graceful shutdown
    process.on("SIGTERM", () => {
      console.log("👋 SIGTERM received, shutting down gracefully...");
      process.exit(0);
    });

    process.on("SIGINT", () => {
      console.log("👋 SIGINT received, shutting down gracefully...");
      process.exit(0);
    });
  } catch (error) {
    console.error("❌ Failed to start server:", error);
    process.exit(1);
  }
}

bootstrap();
