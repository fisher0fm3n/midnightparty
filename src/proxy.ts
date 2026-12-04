import { NextResponse, type NextRequest } from "next/server";
import { LINK_COOKIE } from "@/lib/links";
import { isSecureRequest } from "@/lib/server/env";

// Which invitation link this browser came by. Opening the GEC & LEC link (/gec-lec) is remembered
// for 30 days: when a guest who just registered opens their pass, it's recorded that they came by
// it, and they're shown the GEC & LEC uniform for good (src/app/pass/page.tsx). Opening the main
// link (the site's own address) from outside the site forgets it, so whoever registers next in this
// browser is taken to have come by the main link. Signing out forgets it too
// (src/app/api/auth/logout/route.ts).
export function proxy(req: NextRequest) {
  const res = NextResponse.next();
  if (req.nextUrl.pathname === "/gec-lec") {
    res.cookies.set(LINK_COOKIE, "gec-lec", { httpOnly: true, secure: isSecureRequest(req), sameSite: "lax", path: "/", maxAge: 30 * 86400 });
  } else if (req.cookies.has(LINK_COOKIE) && openedFromOutside(req)) {
    res.cookies.delete(LINK_COOKIE);
  }
  return res;
}

/**
 * A page opened from outside the site: a link in a message, the address typed in, a bookmark.
 * Not the site's own links back to its home page (the name in the header, "See the invitation"),
 * nor Next.js fetching or prefetching a page for them, so a guest who came by /gec-lec and looks
 * around before signing in keeps it.
 */
function openedFromOutside(req: NextRequest) {
  const h = req.headers;
  if (h.has("rsc") || h.has("next-router-prefetch")) return false;
  const dest = h.get("sec-fetch-dest");
  if (dest && dest !== "document") return false;
  const site = h.get("sec-fetch-site");
  return site !== "same-origin" && site !== "same-site";
}

export const config = { matcher: ["/", "/gec-lec"] };
