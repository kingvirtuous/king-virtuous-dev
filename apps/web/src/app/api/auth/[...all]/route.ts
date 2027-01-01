import { env } from "cloudflare:workers";
import { proxyApiRequest } from "@/lib/api-proxy";

export const dynamic = "force-dynamic";

function proxyRequest(request: Request) {
  if (process.env.NODE_ENV === "development") {
    return proxyApiRequest(request);
  }

  return proxyApiRequest(request, (apiRequest) => env.API.fetch(apiRequest));
}

export const GET = proxyRequest;
export const POST = proxyRequest;
export const PUT = proxyRequest;
export const PATCH = proxyRequest;
export const DELETE = proxyRequest;
export const OPTIONS = proxyRequest;
