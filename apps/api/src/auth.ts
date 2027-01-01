import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import {
  createDb,
  accounts,
  sessions,
  twoFactors,
  users,
  verifications,
} from "@king-virtuous/database";
import { betterAuth } from "better-auth";
import { twoFactor } from "better-auth/plugins";

export interface AuthEnvironment {
  DATABASE_URL?: string;
  BETTER_AUTH_SECRET?: string;
  BETTER_AUTH_URL?: string;
  TRUSTED_ORIGINS?: string;
}

function parseOrigins(value: string | undefined, variable: string): string[] {
  if (!value) {
    throw new Error(`${variable} must be configured for authentication.`);
  }

  const origins = value
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

  if (
    origins.length === 0 ||
    origins.some((origin) => {
      try {
        const parsed = new URL(origin);
        return (
          parsed.origin !== origin || (parsed.protocol !== "http:" && parsed.protocol !== "https:")
        );
      } catch {
        return true;
      }
    })
  ) {
    throw new Error(`${variable} must contain comma-separated HTTP(S) origins without paths.`);
  }

  return origins;
}

export function createAuth(env: AuthEnvironment) {
  if (!env.DATABASE_URL) {
    throw new Error("DATABASE_URL must be configured for authentication.");
  }

  if (!env.BETTER_AUTH_SECRET || env.BETTER_AUTH_SECRET.length < 32) {
    throw new Error("BETTER_AUTH_SECRET must contain at least 32 characters.");
  }

  const baseUrl = env.BETTER_AUTH_URL;
  let parsedBaseUrl: URL | undefined;
  try {
    parsedBaseUrl = baseUrl ? new URL(baseUrl) : undefined;
  } catch {
    throw new Error("BETTER_AUTH_URL must be an absolute HTTP(S) origin.");
  }
  if (
    !parsedBaseUrl ||
    parsedBaseUrl.origin !== baseUrl ||
    (parsedBaseUrl.protocol !== "http:" && parsedBaseUrl.protocol !== "https:")
  ) {
    throw new Error("BETTER_AUTH_URL must be an absolute HTTP(S) origin.");
  }

  const trustedOrigins = parseOrigins(env.TRUSTED_ORIGINS, "TRUSTED_ORIGINS");
  const database = createDb(env.DATABASE_URL);

  return betterAuth({
    appName: "King Virtuous",
    baseURL: baseUrl,
    secret: env.BETTER_AUTH_SECRET,
    trustedOrigins,
    database: drizzleAdapter(database, {
      provider: "pg",
      schema: {
        user: users,
        session: sessions,
        account: accounts,
        verification: verifications,
        twoFactor: twoFactors,
      },
    }),
    emailAndPassword: {
      enabled: true,
      disableSignUp: true,
      requireEmailVerification: false,
      minPasswordLength: 12,
      maxPasswordLength: 128,
    },
    session: {
      expiresIn: 60 * 60 * 8,
      updateAge: 60 * 60,
      freshAge: 5 * 60,
    },
    plugins: [twoFactor({ issuer: "King Virtuous" })],
    advanced: {
      useSecureCookies: parsedBaseUrl.protocol === "https:",
      ipAddress: {
        ipAddressHeaders: ["cf-connecting-ip"],
      },
    },
  });
}

export function isAuthConfigured(env: AuthEnvironment): boolean {
  if (
    !env.DATABASE_URL ||
    !env.BETTER_AUTH_SECRET ||
    env.BETTER_AUTH_SECRET.length < 32 ||
    !env.BETTER_AUTH_URL ||
    !env.TRUSTED_ORIGINS
  ) {
    return false;
  }

  try {
    const baseUrl = new URL(env.BETTER_AUTH_URL);
    if (
      baseUrl.origin !== env.BETTER_AUTH_URL ||
      (baseUrl.protocol !== "http:" && baseUrl.protocol !== "https:")
    ) {
      return false;
    }
    parseOrigins(env.TRUSTED_ORIGINS, "TRUSTED_ORIGINS");
    return true;
  } catch {
    return false;
  }
}
