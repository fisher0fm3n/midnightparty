import "server-only";

// KingsChat sends the guest back to /auth/kingschat/callback with a one-time sign-in code. The
// site passes the code to the Midnight Party service, which swaps it with KingsChat, reads the
// profile and saves the guest (routes/midnight_party.js in NMT-API).

/** The one-time code KingsChat sent, by whichever name it used, from the body (form or JSON) or the address. */
export async function readKingsChatCode(req: Request): Promise<string> {
  const names = ["code", "authCode", "authorizationCode", "authorization_code"];
  const pick = (get: (k: string) => unknown) => {
    for (const k of names) {
      const v = get(k);
      if (typeof v === "string" && v.trim()) return v.trim().slice(0, 4096);
    }
    return "";
  };
  if (req.method === "POST") {
    const type = req.headers.get("content-type") || "";
    if (type.includes("application/json")) {
      const body = await req.json().catch(() => null);
      const found = pick((k) => body?.[k]);
      if (found) return found;
    } else {
      const form = await req.formData().catch(() => null);
      const found = pick((k) => form?.get(k));
      if (found) return found;
    }
  }
  const params = new URL(req.url).searchParams;
  return pick((k) => params.get(k));
}
