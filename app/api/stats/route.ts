export const runtime = "nodejs";

import { NextResponse } from "next/server";

export async function GET() {
  const pythonApiUrl = process.env.PYTHON_API_URL ?? "http://localhost:8001";

  try {
    const res = await fetch(`${pythonApiUrl}/stats`);
    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch {
    return NextResponse.json({ error: "API unavailable" }, { status: 503 });
  }
}
