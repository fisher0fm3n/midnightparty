"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

// On the pass page while the pass isn't out yet: asks the site to issue it on KingsPass
// (the sign-in may already be doing so; the request then waits for it), then shows the pass.

type Outcome = { issued: true } | { issued: false; message: string };

// One request at a time, shared by every caller (React runs effects twice in development).
let inflight: Promise<Outcome> | null = null;
function requestPass() {
  inflight ??= askForPass().finally(() => {
    inflight = null;
  });
  return inflight;
}

async function askForPass(): Promise<Outcome> {
  try {
    const res = await fetch("/api/pass", { method: "POST", cache: "no-store" });
    const json = await res.json().catch(() => null);
    if (res.ok && json?.passStatus === "issued") return { issued: true };
    return { issued: false, message: json?.error || "KingsPass hasn't issued your pass yet. Please try again in a moment." };
  } catch {
    return { issued: false, message: "We couldn't reach the site. Check your connection and try again." };
  }
}

export function PassIssuer({ status }: { status: "pending" | "failed" }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [working, setWorking] = useState(true);

  const settle = useCallback(
    (o: Outcome) => {
      if (o.issued) return router.refresh();
      setWorking(false);
      setError(o.message);
    },
    [router],
  );

  useEffect(() => {
    let alive = true;
    requestPass().then((o) => alive && settle(o));
    return () => {
      alive = false;
    };
  }, [settle]);

  if (working) {
    return (
      <p role="status" className="flex items-center gap-3 rounded-2xl bg-ivory px-4 py-3 text-sm text-ink/80 ring-1 ring-gold/25">
        <span className="size-4 animate-spin rounded-full border-2 border-gold-ink border-t-transparent" aria-hidden />
        {status === "failed" ? "Trying KingsPass again…" : "Issuing your pass on KingsPass…"}
      </p>
    );
  }
  return (
    <div className="rounded-2xl bg-ivory px-4 py-3 text-sm text-ink/80 ring-1 ring-gold/25">
      <p role="alert">{error}</p>
      <button
        type="button"
        onClick={() => {
          setWorking(true);
          void requestPass().then(settle);
        }}
        className="mt-3 rounded-full bg-night px-5 py-2.5 text-[12px] font-semibold text-gold-light caps hover:bg-night-3"
      >
        Try again
      </button>
    </div>
  );
}
