import { NextResponse, type NextRequest } from "next/server";
import { readKingsChatCode } from "@/lib/server/kingschat";
import { signIn } from "@/lib/server/guests";
import { ApiError } from "@/lib/server/api";
import { setSession } from "@/lib/server/session";

// KingsChat's redirect for this client (register `<site>/auth/kingschat/callback` on it).
// KingsChat POSTs the one-time code here (a GET with it in the address works too). The site hands
// the code to the Midnight Party service, which swaps it with KingsChat, saves the guest and issues
// their KingsPass pass in the background. The guest gets the service's token in an HttpOnly cookie
// and goes to /pass with nothing in the address.

function toPass(error?: string) {
  return new NextResponse(null, {
    status: 303,
    headers: { Location: error ? `/pass?error=${encodeURIComponent(error)}` : "/pass", "Cache-Control": "no-store", "Referrer-Policy": "no-referrer" },
  });
}

/** The service's refusal, as the error the pass page explains. */
function errorFor(err: unknown) {
  if (!(err instanceof ApiError)) return "signin_failed";
  if (err.code === "kc_exchange_failed" || err.code === "missing_code") return "exchange_failed";
  if (err.code === "kc_profile_failed") return "profile_failed";
  // Unreachable, down, without these routes yet (404), or refusing this site's key: nothing the guest can fix.
  if (err.code === "unreachable" || err.code === "unauthorized_api_key" || err.status === 404 || err.status >= 500) return "unavailable";
  return "signin_failed";
}

async function handle(req: NextRequest) {
  const code = await readKingsChatCode(req);
  if (!code) return toPass("missing_code");
  try {
    const { accessToken, expiresIn } = await signIn(code);
    const res = toPass();
    setSession(res, req, accessToken, expiresIn);
    return res;
  } catch (err) {
    console.error("[kingschat callback]", err instanceof ApiError ? `${err.status} ${err.code}: ${err.message}` : err);
    return toPass(errorFor(err));
  }
}

export const POST = handle;
export const GET = handle;
