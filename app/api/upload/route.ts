export const runtime = "nodejs";

import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const formData = await req.formData();

  const pythonApiUrl = process.env.PYTHON_API_URL ?? "http://localhost:8001";

  let res: Response;
  try {
    res = await fetch(`${pythonApiUrl}/upload`, {
      method: "POST",
      body: formData,
    });
  } catch {
    return NextResponse.json(
      { error: "Upload API unavailable. Is `python main.py api` running?" },
      { status: 503 }
    );
  }

  const data = await res.json();
  return NextResponse.json(data, { status: res.status });
}
