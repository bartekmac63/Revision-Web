import { type NextRequest, NextResponse } from "next/server";
import { requireApiAuth } from "@/lib/auth";
import { listTextbooks } from "@/lib/textbook-library";

const headers = { "Cache-Control": "private, no-store" };

export async function GET(request: NextRequest) {
  const denied = requireApiAuth(request);
  if (denied) {
    denied.headers.set("Cache-Control", headers["Cache-Control"]);
    return denied;
  }

  try {
    const textbooks = await listTextbooks();
    return NextResponse.json({ textbooks }, { headers });
  } catch {
    return NextResponse.json({ error: "Could not read the textbook directory" }, { status: 503, headers });
  }
}
