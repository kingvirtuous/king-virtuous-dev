import { checkDatabaseConnection } from "@king-virtuous/database";
import { describe, expect, it, vi } from "vitest";
import { healthResponseSchema } from "@king-virtuous/shared";
import { createApp } from "./app.js";

vi.mock("@king-virtuous/database", () => ({
  checkDatabaseConnection: vi.fn(),
}));

describe("king-virtuous-api", () => {
  const app = createApp();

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
