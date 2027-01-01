import { describe, expect, it } from "vitest";
import { GET } from "./route.js";

describe("web /api/health", () => {
  it("returns 200 OK with service metadata", async () => {
    const response = await GET();
    expect(response.status).toBe(200);

    const data = (await response.json()) as Record<string, unknown>;
    expect(data).toMatchObject({
      status: "ok",
      service: "king-virtuous-web",
      runtime: "cloudflare-workers-vinext",
    });
  });
});
