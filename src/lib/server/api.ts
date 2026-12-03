import "server-only";
import { env } from "./env";

// The Midnight Party service in NMT-API (routes/midnight_party.js, documented in its
// MIDNIGHTPARTY_API.md), called only from this site's server. It keeps the guests in the
// midnightparty database and issues their KingsPass passes.

export class ApiError extends Error {
  constructor(message: string, public status: number, public code = "") {
    super(message);
  }
}

/** Why a call got no answer: "timed out", or the network's reason (ECONNREFUSED, ENOTFOUND, …). */
function networkReason(err: unknown) {
  const e = err as (Error & { cause?: { code?: string; message?: string } }) | undefined;
  if (e?.name === "TimeoutError") return { timedOut: true, reason: "timed out" };
  return { timedOut: false, reason: e?.cause?.code || e?.cause?.message || e?.message || "unknown" };
}

/**
 * A call to the service. A read whose connection was refused or dropped is tried once more (never
 * one that timed out, nor a POST: sign-in codes work once).
 */
export async function api<T>(path: string, { method = "GET", body, token, timeoutMs = 15_000 }: { method?: string; body?: unknown; token?: string | null; timeoutMs?: number } = {}): Promise<T> {
  const retries = method === "GET" ? 1 : 0;
  let res: Response;
  for (let attempt = 0; ; attempt++) {
    try {
      res = await fetch(`${env.apiUrl()}${path}`, {
        method,
        headers: {
          accept: "application/json",
          ...(body !== undefined ? { "content-type": "application/json" } : {}),
          ...(env.apiKey() ? { "x-api-key": env.apiKey() } : {}),
          ...(token ? { authorization: `Bearer ${token}` } : {}),
        },
        body: body !== undefined ? JSON.stringify(body) : undefined,
        cache: "no-store",
        signal: AbortSignal.timeout(timeoutMs),
      });
      break;
    } catch (err) {
      const why = networkReason(err);
      const again = !why.timedOut && attempt < retries;
      console.error(`[api] ${method} ${path}: no answer from the Midnight Party service (${why.reason})${again ? "; trying again" : ""}`);
      if (!again) throw new ApiError(`The invitation service could not be reached (${why.reason}).`, 502, "unreachable");
      await new Promise((r) => setTimeout(r, 400));
    }
  }
  const data = (await res.json().catch(() => ({}))) as { status?: boolean; error?: string; message?: string };
  if (!res.ok || data.status === false) {
    if (res.status >= 500 || res.status === 401) console.error(`[api] ${method} ${path}: ${res.status} ${data.error || ""} ${data.message || ""}`.trim());
    throw new ApiError(data.message || data.error || `${res.status} ${res.statusText}`, res.status || 502, data.error || "");
  }
  return data as T;
}
