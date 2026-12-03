import { NextResponse } from "next/server";
import { ApiError } from "@/lib/server/api";
import { ensurePass } from "@/lib/server/guests";
import { clearSession, sessionToken } from "@/lib/server/session";

// The signed-in guest's pass, issued on KingsPass if it isn't out yet (safe to call again).
//   POST → { ok, passStatus, messageStatus } | { ok: false, error }

const NO_STORE = { "Cache-Control": "no-store" };

export async function POST() {
  const token = await sessionToken();
  if (!token) return NextResponse.json({ ok: false, error: "Please sign in with KingsChat." }, { status: 401, headers: NO_STORE });
  try {
    const g = await ensurePass(token);
    // KingsPass's reason stays on the server (guests see "not issued yet" and Try again).
    if (g.passStatus !== "issued") console.warn(`[api/pass] ${g.reference}: pass not issued: ${g.passError || g.passStatus}`);
    return NextResponse.json({ ok: true, passStatus: g.passStatus, messageStatus: g.messageStatus }, { headers: NO_STORE });
  } catch (err) {
    if (err instanceof ApiError && err.status === 401) {
      const res = NextResponse.json({ ok: false, error: "Please sign in with KingsChat again." }, { status: 401, headers: NO_STORE });
      clearSession(res);
      return res;
    }
    console.error("[api/pass]", err instanceof ApiError ? `${err.status} ${err.code}: ${err.message}` : err);
    return NextResponse.json({ ok: false, error: "We couldn't reach KingsPass just now. Please try again." }, { status: 502, headers: NO_STORE });
  }
}
