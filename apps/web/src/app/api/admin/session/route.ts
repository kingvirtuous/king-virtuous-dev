import { env } from "cloudflare:workers";
import { proxyApiRequest } from "@/lib/api-proxy";

export const dynamic = "force-dynamic";

export function GET(request: Request) {
  if (process.env.NODE_ENV === "development") {
    return proxyApiRequest(request);
  }

  return proxyApiRequest(request, (apiRequest) => env.API.fetch(apiRequest));
}
