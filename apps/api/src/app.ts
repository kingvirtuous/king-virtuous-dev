import { Hono } from "hono";
import { cors } from "hono/cors";
import { checkDatabaseConnection } from "@king-virtuous/database";
import { healthResponseSchema, type HealthResponse } from "@king-virtuous/shared";

export interface ApiBindings {
  APP_ENV?: string;
  CORS_ORIGIN?: string;
  DATABASE_URL?: string;
}

/**
 * Builds the King Virtuous Hono API application.
 * Kept as a factory for clean testing and Worker runtime execution.
 */
export function createApp() {
  const app = new Hono<{ Bindings: ApiBindings }>();

  app.use("*", async (c, next) => {
    const allowedOrigin = c.env?.CORS_ORIGIN || "http://localhost:3000";
    const corsMiddleware = cors({
      origin: allowedOrigin,
      allowMethods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
      allowHeaders: ["Content-Type", "Authorization"],
      credentials: true,
    });
    return corsMiddleware(c, next);
  });

  app.get("/", (c) => {
    return c.json({
      service: "king-virtuous-api",
      status: "ok",
      phase: "phase-1-foundation",
    });
  });

  app.get("/health", async (c) => {
    const databaseUrl = c.env?.DATABASE_URL;
    let database: HealthResponse["database"] = "not_configured";

    if (databaseUrl) {
      try {
        await checkDatabaseConnection(databaseUrl);
        database = "connected";
      } catch (error) {
        const errors: Array<{ name: string; message: string; code?: string }> = [];
        let currentError: unknown = error;

        while (currentError instanceof Error) {
          const code =
            "code" in currentError && typeof currentError.code === "string"
              ? currentError.code
              : undefined;
          errors.push({
            name: currentError.name,
            message: currentError.message,
            ...(code ? { code } : {}),
          });
          currentError = currentError.cause;
        }

        const details = JSON.stringify(
          errors.length > 0 ? errors : [{ name: "UnknownError", message: String(error) }],
        ).replace(/postgres(?:ql)?:\/\/[^\s"'\\\]]+/gi, "[connection string redacted]");
        console.error("Database health check failed:", details);
        database = "error";
      }
    }

    const payload = healthResponseSchema.parse({
      status: database === "error" ? "degraded" : "ok",
      service: "king-virtuous-api",
      timestamp: new Date().toISOString(),
      database,
    });

    return c.json(payload, database === "error" ? 503 : 200);
  });

  app.notFound((c) => {
    return c.json({ error: "Not Found" }, 404);
  });

  app.onError((err, c) => {
    console.error("Unhandled API error:", err instanceof Error ? err.message : "Unknown error");
    return c.json({ error: "Internal Server Error" }, 500);
  });

  return app;
}
