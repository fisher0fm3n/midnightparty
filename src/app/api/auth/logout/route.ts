import { NextResponse } from "next/server";
import { LINK_COOKIE } from "@/lib/links";
import { clearSession } from "@/lib/server/session";

// Signs the guest out on this device and goes home. Their pass stays on KingsPass. It also forgets
// the invitation link this browser came by, so the next person to sign in here doesn't inherit it.
export async function POST() {
  const res = new NextResponse(null, { status: 303, headers: { Location: "/", "Cache-Control": "no-store" } });
  clearSession(res);
  res.cookies.set(LINK_COOKIE, "", { httpOnly: true, sameSite: "lax", path: "/", maxAge: 0 });
  return res;
}
