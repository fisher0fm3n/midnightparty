import { NextResponse } from "next/server";
import { clearSession } from "@/lib/server/session";

// Signs the guest out on this device and goes home. Their pass stays on KingsPass.
export async function POST() {
  const res = new NextResponse(null, { status: 303, headers: { Location: "/", "Cache-Control": "no-store" } });
  clearSession(res);
  return res;
}
