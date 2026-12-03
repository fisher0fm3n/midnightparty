import type { Scripture as S } from "@/lib/event";

/** A verse as the deck sets it: italic, its key phrase in bold, the reference after. */
export function Scripture({ s, tone = "light", className = "" }: { s: S; tone?: "light" | "dark"; className?: string }) {
  const [before, after] = s.strong ? s.text.split(s.strong) : [s.text, undefined];
  const box = tone === "dark" ? "border-gold/50 bg-white/5 text-white/85" : "border-gold bg-[#f6efda] text-ink/85";
  return (
    <figure className={`rounded-2xl border-l-4 px-5 py-4 ${box} ${className}`}>
      <blockquote className="text-[15px] leading-7 italic">
        “{before}
        {s.strong && after !== undefined && <strong className="font-semibold not-italic">{s.strong}</strong>}
        {after}”
      </blockquote>
      <figcaption className={`mt-2 text-[11px] font-semibold caps ${tone === "dark" ? "text-gold-light" : "text-gold-ink"}`}>{s.ref}</figcaption>
    </figure>
  );
}
