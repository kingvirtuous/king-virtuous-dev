import { z } from "zod";

/**
 * Schema for the API health check response.
 */
export const healthResponseSchema = z.object({
  status: z.enum(["ok", "degraded"]),
  service: z.string(),
  timestamp: z.string(),
  database: z.enum(["connected", "not_configured", "error"]),
});

export type HealthResponse = z.infer<typeof healthResponseSchema>;
