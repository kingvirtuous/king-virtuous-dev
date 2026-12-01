import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    service: "king-virtuous-web",
    runtime: "cloudflare-workers-vinext",
    timestamp: new Date().toISOString(),
  });
}
