import { describe, expect, it } from "vitest";
import { createAuth, isAuthConfigured } from "./auth.js";

const validAuthEnvironment = {
  DATABASE_URL: "postgresql://db.example/kingvirtuous",
  BETTER_AUTH_SECRET: "a-32-character-or-longer-local-test-secret",
  BETTER_AUTH_URL: "http://localhost:8787",
  TRUSTED_ORIGINS: "http://localhost:3000",
};

describe("API authentication configuration", () => {
  it("reports missing auth secrets as unconfigured", () => {
    expect(isAuthConfigured({ DATABASE_URL: validAuthEnvironment.DATABASE_URL })).toBe(false);
  });

  it("requires a high-entropy secret of at least 32 characters", () => {
    expect(() => createAuth({ ...validAuthEnvironment, BETTER_AUTH_SECRET: "too-short" })).toThrow(
      "BETTER_AUTH_SECRET must contain at least 32 characters.",
    );
  });

  it("reports invalid trusted origins as unconfigured", () => {
    expect(
      isAuthConfigured({
        ...validAuthEnvironment,
        TRUSTED_ORIGINS: "https://portfolio.example/admin",
      }),
    ).toBe(false);
  });

  it("rejects trusted origins that include paths", () => {
    expect(() =>
      createAuth({ ...validAuthEnvironment, TRUSTED_ORIGINS: "http://localhost:3000/admin" }),
    ).toThrow("TRUSTED_ORIGINS must contain comma-separated HTTP(S) origins without paths.");
  });
});
