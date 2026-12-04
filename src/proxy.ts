import { NextResponse, type NextRequest } from "next/server";
import { LINK_COOKIE } from "@/lib/links";
import { isSecureRequest } from "@/lib/server/env";

// Opening the GEC & LEC invitation link (/gec-lec) is remembered in this browser for 30 days. When
// the guest opens their pass, it's recorded that they came by it, and they're shown the GEC & LEC
// uniform (src/app/pass/page.tsx).
export function proxy(req: NextRequest) {
  const res = NextResponse.next();
  res.cookies.set(LINK_COOKIE, "gec-lec", { httpOnly: true, secure: isSecureRequest(req), sameSite: "lax", path: "/", maxAge: 30 * 86400 });
  return res;
}

export const config = { matcher: "/gec-lec" };
