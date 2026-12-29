import { checkDatabaseConnection } from "@king-virtuous/database";
import { describe, expect, it, vi } from "vitest";
import { healthResponseSchema } from "@king-virtuous/shared";
import { createAuth } from "./auth.js";
import { createApp } from "./app.js";

vi.mock("@king-virtuous/database", () => ({
  checkDatabaseConnection: vi.fn(),
  createDb: vi.fn(),
  accounts: {},
  sessions: {},
  twoFactors: {},
  users: {},
  verifications: {},
}));

vi.mock("./auth.js", () => ({
  createAuth: vi.fn(),
  isAuthConfigured: (env: {
    DATABASE_URL?: string;
    BETTER_AUTH_SECRET?: string;
    BETTER_AUTH_URL?: string;
    TRUSTED_ORIGINS?: string;
  }) =>
    Boolean(
      env.DATABASE_URL &&
      env.BETTER_AUTH_SECRET &&
      env.BETTER_AUTH_SECRET.length >= 32 &&
      env.BETTER_AUTH_URL &&
      env.TRUSTED_ORIGINS,
    ),
}));

describe("king-virtuous-api", () => {
  const app = createApp();
  const configuredAuthEnvironment = {
    DATABASE_URL: "postgresql://db.example/kingvirtuous",
    BETTER_AUTH_SECRET: "a-32-character-or-longer-local-test-secret",
    BETTER_AUTH_URL: "http://localhost:8787",
    TRUSTED_ORIGINS: "http://localhost:3000",
  };

  it("responds to GET / with service metadata", async () => {
    const res = await app.request("/");
    expect(res.status).toBe(200);

    const body = (await res.json()) as Record<string, unknown>;
    expect(body).toMatchObject({
      service: "king-virtuous-api",
      status: "ok",
      phase: "phase-1-foundation",
    });
  });

  it("responds to GET /health with not_configured when DATABASE_URL is absent", async () => {
    const res = await app.request("/health", {}, {});
    expect(res.status).toBe(200);

    const json = await res.json();
    const parsed = healthResponseSchema.parse(json);
    expect(parsed.status).toBe("ok");
    expect(parsed.service).toBe("king-virtuous-api");
    expect(parsed.database).toBe("not_configured");
  });

  it("does not serve authentication endpoints until auth secrets are configured", async () => {
    const res = await app.request("/api/auth/get-session", {}, {});

    expect(res.status).toBe(503);
    await expect(res.json()).resolves.toEqual({
      error: "Authentication is not configured.",
    });
  });

  it("redacts database URLs from unhandled authentication errors", async () => {
    vi.mocked(createAuth).mockImplementationOnce(() => {
      throw new Error("Database failure: postgresql://db_user:secret@db.example/neondb");
    });
    const logError = vi.spyOn(console, "error").mockImplementation(() => {});

    try {
      const res = await app.request("/api/auth/get-session", {}, { ...configuredAuthEnvironment });

      expect(res.status).toBe(500);
      expect(logError).toHaveBeenCalledWith(
        "Unhandled API error:",
        "Database failure: [connection string redacted]",
      );
      expect(JSON.stringify(logError.mock.calls)).not.toContain("secret");
    } finally {
      logError.mockRestore();
    }
  });

  it("does not expose the admin session endpoint until auth is configured", async () => {
    const res = await app.request("/api/admin/session", {}, {});

    expect(res.status).toBe(503);
    await expect(res.json()).resolves.toEqual({
      error: "Authentication is not configured.",
    });
  });

  it("rejects admin-session requests without a session", async () => {
    vi.mocked(createAuth).mockReturnValueOnce({
      api: { getSession: vi.fn().mockResolvedValue(null) },
    } as unknown as ReturnType<typeof createAuth>);

    const res = await app.request("/api/admin/session", {}, { ...configuredAuthEnvironment });

    expect(res.status).toBe(401);
    expect(res.headers.get("Cache-Control")).toBe("no-store");
  });

  it("rejects admin sessions until two-factor authentication is enabled", async () => {
    vi.mocked(createAuth).mockReturnValueOnce({
      api: {
        getSession: vi.fn().mockResolvedValue({
          user: {
            id: "owner-id",
            name: "Owner",
            email: "owner@example.com",
            twoFactorEnabled: false,
          },
        }),
      },
    } as unknown as ReturnType<typeof createAuth>);

    const res = await app.request("/api/admin/session", {}, { ...configuredAuthEnvironment });

    expect(res.status).toBe(403);
    await expect(res.json()).resolves.toEqual({
      error: "Two-factor authentication is required.",
    });
  });

  it("returns only minimal owner details for a verified admin session", async () => {
    vi.mocked(createAuth).mockReturnValueOnce({
      api: {
        getSession: vi.fn().mockResolvedValue({
          user: {
            id: "owner-id",
            name: "Owner",
            email: "owner@example.com",
            twoFactorEnabled: true,
            password: "must-not-be-returned",
          },
        }),
      },
    } as unknown as ReturnType<typeof createAuth>);

    const res = await app.request("/api/admin/session", {}, { ...configuredAuthEnvironment });

    expect(res.status).toBe(200);
    await expect(res.json()).resolves.toEqual({
      user: {
        id: "owner-id",
        name: "Owner",
        email: "owner@example.com",
      },
    });
    expect(res.headers.get("Cache-Control")).toBe("no-store");
  });

  it("only grants credentialed CORS to configured web origins", async () => {
    const allowed = await app.request(
      "/health",
      { headers: { Origin: "http://localhost:3000" } },
      { CORS_ORIGIN: "http://localhost:3000,https://portfolio.example" },
    );
    const rejected = await app.request(
      "/health",
      { headers: { Origin: "https://attacker.example" } },
      { CORS_ORIGIN: "http://localhost:3000,https://portfolio.example" },
    );

    expect(allowed.headers.get("Access-Control-Allow-Origin")).toBe("http://localhost:3000");
    expect(allowed.headers.get("Access-Control-Allow-Credentials")).toBe("true");
    expect(rejected.headers.get("Access-Control-Allow-Origin")).toBeNull();
  });

  it("logs database health failures without exposing the connection string", async () => {
    vi.mocked(checkDatabaseConnection).mockRejectedValueOnce(
      new Error("Failed query: SELECT 1", {
        cause: new Error("Connection failed: postgresql://db_user:secret@db.example/neondb"),
      }),
    );
    const logError = vi.spyOn(console, "error").mockImplementation(() => {});

    try {
      const res = await app.request(
        "/health",
        {},
        { DATABASE_URL: "postgresql://db_user:secret@db.example/neondb" },
      );

      expect(res.status).toBe(503);
      expect(logError).toHaveBeenCalledWith(
        "Database health check failed:",
        '[{"name":"Error","message":"Failed query: SELECT 1"},{"name":"Error","message":"Connection failed: [connection string redacted]"}]',
      );
      expect(JSON.stringify(logError.mock.calls)).not.toContain("secret");
    } finally {
      logError.mockRestore();
    }
  });

  it("returns 404 JSON for unknown routes", async () => {
    const res = await app.request("/does-not-exist");
    expect(res.status).toBe(404);

    const body = (await res.json()) as Record<string, unknown>;
    expect(body).toEqual({ error: "Not Found" });
  });
});
