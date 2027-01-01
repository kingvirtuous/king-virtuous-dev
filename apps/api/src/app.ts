import { Hono } from "hono";
import { cors } from "hono/cors";
import { checkDatabaseConnection } from "@king-virtuous/database";
import { healthResponseSchema, type HealthResponse } from "@king-virtuous/shared";
import { createAuth, isAuthConfigured, type AuthEnvironment } from "./auth.js";

export interface ApiBindings extends AuthEnvironment {
  APP_ENV?: string;
  CORS_ORIGIN?: string;
}

const authInstances = new WeakMap<ApiBindings, ReturnType<typeof createAuth>>();

function redactConnectionString(message: string): string {
  return message.replace(/postgres(?:ql)?:\/\/[^\s"'\\\]]+/gi, "[connection string redacted]");
}

function getAuth(env: ApiBindings) {
  const cached = authInstances.get(env);
  if (cached) return cached;

  const auth = createAuth(env);
  authInstances.set(env, auth);
  return auth;
}

/**
 * Builds the King Virtuous Hono API application.
 * Kept as a factory for clean testing and Worker runtime execution.
 */
export function createApp() {
  const app = new Hono<{ Bindings: ApiBindings }>();

  app.use("*", async (c, next) => {
    const allowedOrigins = (c.env?.CORS_ORIGIN || "http://localhost:3000")
      .split(",")
      .map((origin) => origin.trim())
      .filter(Boolean);
    const corsMiddleware = cors({
      origin: (origin) => (origin && allowedOrigins.includes(origin) ? origin : ""),
      allowMethods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
      allowHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
      credentials: true,
      maxAge: 600,
    });
    return corsMiddleware(c, next);
  });

  app.use("/api/auth/*", async (c, next) => {
    await next();
    c.header("Cache-Control", "no-store");
  });

  app.use("/api/admin/*", async (c, next) => {
    await next();
    c.header("Cache-Control", "no-store");
  });

  app.all("/api/auth/*", (c) => {
    if (!isAuthConfigured(c.env)) {
      return c.json({ error: "Authentication is not configured." }, 503);
    }

    return getAuth(c.env).handler(c.req.raw);
  });

  app.get("/api/admin/session", async (c) => {
    if (!isAuthConfigured(c.env)) {
      return c.json({ error: "Authentication is not configured." }, 503);
    }

    const auth = getAuth(c.env);
    const session = await auth.api.getSession({ headers: c.req.raw.headers });
    if (!session) {
      return c.json({ error: "Authentication required." }, 401);
    }

    if (!session.user.twoFactorEnabled) {
      return c.json({ error: "Two-factor authentication is required." }, 403);
    }

    return c.json({
      user: {
        id: session.user.id,
        name: session.user.name,
        email: session.user.email,
      },
    });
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

        const details = redactConnectionString(
          JSON.stringify(
            errors.length > 0 ? errors : [{ name: "UnknownError", message: String(error) }],
          ),
        );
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
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error("Unhandled API error:", redactConnectionString(message));
    return c.json({ error: "Internal Server Error" }, 500);
  });

  return app;
}
