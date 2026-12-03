"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { TITLES, isTitle } from "@/lib/titles";

// On the pass page until the guest has given the name their pass is issued in, as the LoveWorld
// Expo's profile asks for it: a title from the Expo's list, and their first and last name (started
// from KingsChat's). Once it's saved the page shows the pass, which is then issued on KingsPass.

type Values = { title: string; firstName: string; lastName: string };

// A KingsChat name can start with a title ("Pastor Star Vosper"), which isn't a first name. The form
// starts from the name without it, and leaves the title for the guest to choose.
const bare = (w: string) => w.replace(/\.$/, "").toLowerCase();
const TITLE_WORDS = new Set([...TITLES, "Pst"].map(bare));
function startingName(first: string | null, last: string | null) {
  const words = [first, last].filter(Boolean).join(" ").split(/\s+/).filter(Boolean);
  if (!words.length || !TITLE_WORDS.has(bare(words[0]))) return { firstName: first || "", lastName: last || "" };
  while (words.length && TITLE_WORDS.has(bare(words[0]))) words.shift();
  return { firstName: words[0] || "", lastName: words.slice(1).join(" ") };
}

const label = "block text-[11px] font-semibold text-ink/60 caps";
// Without a text colour: the inputs are ink, the title list is dimmer until a title is picked.
// 16px text, so phones don't zoom in on a field when it's tapped.
const field =
  "mt-2 block w-full rounded-xl border-0 bg-ivory px-4 py-3 text-base ring-1 ring-gold/40 placeholder:text-ink/35 focus:bg-white focus:ring-2 focus:ring-gold focus:outline-none disabled:opacity-60";

export function DetailsForm({ title, firstName, lastName }: { title: string | null; firstName: string | null; lastName: string | null }) {
  const router = useRouter();
  const [values, setValues] = useState<Values>(() => ({ title: isTitle(title) ? title : "", ...startingName(firstName, lastName) }));
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setValues((v) => ({ ...v, [k]: e.target.value }));

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/details", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(values),
        cache: "no-store",
      });
      const json = await res.json().catch(() => null);
      // Saved (or the sign-in ran out): the page shows what's next. The form stays busy until then.
      if ((res.ok && json?.ok) || res.status === 401) return router.refresh();
      setError(json?.error || "We couldn't save your name just now. Please try again.");
    } catch {
      setError("We couldn't reach the site. Check your connection and try again.");
    }
    setSaving(false);
  }

  return (
    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <label htmlFor="d-title" className={label}>
          Title
        </label>
        <div className="relative sm:max-w-[13rem]">
          <select id="d-title" value={values.title} onChange={set("title")} required disabled={saving} className={`${field} appearance-none pr-10 ${values.title ? "text-ink" : "text-ink/45"}`}>
            <option value="" disabled className="bg-white text-ink">
              Choose your title
            </option>
            {TITLES.map((t) => (
              <option key={t} value={t} className="bg-white text-ink">
                {t}
              </option>
            ))}
          </select>
          <svg className="pointer-events-none absolute top-1/2 right-4 mt-1 size-4 -translate-y-1/2 text-gold-ink" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
            <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.17l3.71-3.94a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z" clipRule="evenodd" />
          </svg>
        </div>
      </div>
      <div>
        <label htmlFor="d-first" className={label}>
          First name
        </label>
        <input id="d-first" value={values.firstName} onChange={set("firstName")} required maxLength={80} autoComplete="given-name" disabled={saving} className={`${field} text-ink`} />
      </div>
      <div>
        <label htmlFor="d-last" className={label}>
          Last name
        </label>
        <input id="d-last" value={values.lastName} onChange={set("lastName")} required maxLength={80} autoComplete="family-name" disabled={saving} className={`${field} text-ink`} />
      </div>
      {error && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800 sm:col-span-2">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={saving}
        className="mt-2 flex items-center justify-center gap-3 rounded-full bg-night px-6 py-4 text-[12px] font-semibold text-gold-light caps transition hover:bg-night-3 disabled:opacity-70 sm:col-span-2"
      >
        {saving && <span className="size-4 animate-spin rounded-full border-2 border-gold-light border-t-transparent" aria-hidden />}
        {saving ? "Saving…" : "Issue my pass"}
      </button>
    </form>
  );
}
