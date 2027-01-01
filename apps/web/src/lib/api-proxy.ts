export async function proxyApiRequest(
  request: Request,
  sendRequest: (request: Request) => Promise<Response> = fetch,
): Promise<Response> {
  const configuredApiUrl =
    process.env.NEXT_PUBLIC_API_URL ??
    (process.env.NODE_ENV === "development"
      ? "http://localhost:8787"
      : "https://king-virtuous-api.kingvirtuous.workers.dev");
  if (!configuredApiUrl) {
    return Response.json({ error: "API service is not configured." }, { status: 503 });
  }

  let apiOrigin: URL;
  try {
    apiOrigin = new URL(configuredApiUrl);
  } catch {
    return Response.json({ error: "API service is not configured." }, { status: 503 });
  }

  if (
    apiOrigin.origin !== configuredApiUrl ||
    (apiOrigin.protocol !== "http:" && apiOrigin.protocol !== "https:")
  ) {
    return Response.json({ error: "API service is not configured." }, { status: 503 });
  }

  const target = new URL(request.url);
  target.protocol = apiOrigin.protocol;
  target.host = apiOrigin.host;

  const headers = new Headers(request.headers);
  headers.delete("host");
  headers.set("Cache-Control", "no-store");
  const init: RequestInit & { duplex?: "half" } = {
    method: request.method,
    headers,
    redirect: "manual",
  };
  if (request.method !== "GET" && request.method !== "HEAD") {
    init.body = request.body;
    init.duplex = "half";
  }

  return sendRequest(new Request(target, init));
}
