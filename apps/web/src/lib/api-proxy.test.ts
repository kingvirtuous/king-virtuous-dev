import { afterEach, describe, expect, it, vi } from "vitest";
import { proxyApiRequest } from "./api-proxy.js";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("same-origin API proxy", () => {
  it("forwards the request to the configured API while preserving its browser origin", async () => {
    vi.stubEnv("NEXT_PUBLIC_API_URL", "https://api.example");
    const fetchMock = vi.fn().mockResolvedValue(new Response("ok"));
    vi.stubGlobal("fetch", fetchMock);

    const request = new Request("https://site.example/api/auth/sign-in/email?source=admin", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Origin: "https://site.example",
      },
      body: JSON.stringify({ email: "owner@example.com" }),
    });

    const response = await proxyApiRequest(request);
    const forwardedRequest = fetchMock.mock.calls[0]?.[0] as Request;

    expect(response.status).toBe(200);
    expect(forwardedRequest.url).toBe("https://api.example/api/auth/sign-in/email?source=admin");
    expect(forwardedRequest.method).toBe("POST");
    expect(forwardedRequest.headers.get("origin")).toBe("https://site.example");
    await expect(forwardedRequest.json()).resolves.toEqual({ email: "owner@example.com" });
  });

  it("rejects API settings that contain a path", async () => {
    vi.stubEnv("NEXT_PUBLIC_API_URL", "https://api.example/unexpected-path");
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    const response = await proxyApiRequest(new Request("https://site.example/api/admin/session"));

    expect(response.status).toBe(503);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("sends requests through the supplied Worker service binding", async () => {
    vi.stubEnv("NEXT_PUBLIC_API_URL", "https://api.example");
    const sendRequest = vi.fn().mockResolvedValue(new Response("ok"));
    const request = new Request("https://site.example/api/auth/get-session", {
      headers: { Origin: "https://site.example" },
    });

    const response = await proxyApiRequest(request, sendRequest);
    const forwardedRequest = sendRequest.mock.calls[0]?.[0];

    expect(response.status).toBe(200);
    expect(sendRequest).toHaveBeenCalledOnce();
    expect(forwardedRequest.url).toBe("https://api.example/api/auth/get-session");
    expect(forwardedRequest.headers.get("origin")).toBe("https://site.example");
  });
});
