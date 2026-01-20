import { Pool } from "pg";

export class DatabaseConfig {
  private static instance: Pool;

  static getInstance(): Pool {
    console.log(process.env.DB_HOST);
    if (!DatabaseConfig.instance) {
      DatabaseConfig.instance = new Pool({
        host: process.env.DB_HOST || "db",
        port: parseInt(process.env.DB_PORT || "5432"),
        database: process.env.DB_NAME || "car_rental",
        user: process.env.DB_USER || "postgres",
        password: process.env.DB_PASSWORD || "postgres",
        max: 20,
        idleTimeoutMillis: 30000,
        connectionTimeoutMillis: 2000,
      });

      DatabaseConfig.instance.on("error", (err) => {
        console.error("Unexpected database error:", err);
      });
    }

    return DatabaseConfig.instance;
  }

  static async testConnection(): Promise<boolean> {
    try {
      const pool = DatabaseConfig.getInstance();
      await pool.query("SELECT NOW()");
      console.log("✅ Database connected successfully");
      return true;
    } catch (error) {
      console.error("❌ Database connection failed:", error);
      return false;
    }
  }
}
