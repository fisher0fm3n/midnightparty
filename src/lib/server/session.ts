import "server-only";
import { cookies } from "next/headers";
import type { NextResponse } from "next/server";
import { isSecureRequest } from "./env";

// The guest's session: the Midnight Party service's access token, in an HttpOnly cookie that
// lasts as long as the token (30 days). Page scripts never see it; the site's server sends it to
// the service.

export const SESSION_COOKIE = "mp_token";

export function setSession(res: NextResponse, req: Request, token: string, expiresIn: number) {
  res.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: isSecureRequest(req),
    sameSite: "lax",
    path: "/",
    maxAge: Math.max(60, Math.floor(expiresIn) - 60),
  });
}

export function clearSession(res: NextResponse) {
  res.cookies.set(SESSION_COOKIE, "", { httpOnly: true, sameSite: "lax", path: "/", maxAge: 0 });
}

/** The signed-in guest's access token, or null (Server Components and Route Handlers). */
export async function sessionToken() {
  return (await cookies()).get(SESSION_COOKIE)?.value || null;
}
