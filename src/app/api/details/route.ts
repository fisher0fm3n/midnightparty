import { NextResponse, type NextRequest } from "next/server";
import { ApiError } from "@/lib/server/api";
import { saveDetails } from "@/lib/server/guests";
import { clearSession, sessionToken } from "@/lib/server/session";
import { isTitle } from "@/lib/titles";

// The name the signed-in guest's pass is issued in, as the LoveWorld Expo's profile asks for it:
// their title (from the Expo's list), first name and last name. The service saves it and issues the
// pass; the pass page then shows it.
//   POST { title, firstName, lastName } (JSON) → { ok: true } | { ok: false, error }

const NO_STORE = { "Cache-Control": "no-store" };
const fail = (status: number, error: string) => NextResponse.json({ ok: false, error }, { status, headers: NO_STORE });
const text = (v: unknown) => (typeof v === "string" ? v.trim().replace(/\s+/g, " ") : "");

export async function POST(req: NextRequest) {
  if (!req.headers.get("content-type")?.startsWith("application/json")) return fail(415, "Send the form as JSON.");
  const token = await sessionToken();
  if (!token) return fail(401, "Please sign in with KingsChat.");
  const b = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  const title = text(b?.title);
  const firstName = text(b?.firstName);
  const lastName = text(b?.lastName);
  if (!isTitle(title)) return fail(400, "Pick your title from the list.");
  if (!firstName || !lastName) return fail(400, "Give your first name and your last name.");
  if (firstName.length > 80 || lastName.length > 80) return fail(400, "A name can be up to 80 characters.");
  try {
    await saveDetails(token, { title, firstName, lastName });
    return NextResponse.json({ ok: true }, { headers: NO_STORE });
  } catch (err) {
    if (err instanceof ApiError && err.status === 401) {
      const res = fail(401, "Please sign in with KingsChat again.");
      clearSession(res);
      return res;
    }
    // Issued already (from another tab): the pass page shows it.
    if (err instanceof ApiError && err.code === "pass_issued") return NextResponse.json({ ok: true }, { headers: NO_STORE });
    if (err instanceof ApiError && err.status === 400) return fail(400, err.message);
    console.error("[api/details]", err instanceof ApiError ? `${err.status} ${err.code}: ${err.message}` : err);
    return fail(502, "We couldn't save your name just now. Please try again.");
  }
}
