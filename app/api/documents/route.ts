export const runtime = "nodejs";

import { NextRequest, NextResponse } from "next/server";

const API = () => process.env.PYTHON_API_URL ?? "http://localhost:8001";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const params = new URLSearchParams(searchParams.toString());

  try {
    const res = await fetch(`${API()}/documents?${params}`);
    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch {
    return NextResponse.json({ error: "API unavailable" }, { status: 503 });
  }
}

export async function DELETE(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  const collection = searchParams.get("collection");

  if (!id || !collection) {
    return NextResponse.json(
      { error: "id and collection are required" },
      { status: 400 }
    );
  }

  try {
    const res = await fetch(
      `${API()}/documents/${id}?collection=${collection}`,
      { method: "DELETE" }
    );
    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch {
    return NextResponse.json({ error: "API unavailable" }, { status: 503 });
  }
}
