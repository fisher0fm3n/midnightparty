import Link from "next/link";
import { sessionToken } from "@/lib/server/session";
import { kingsChatLoginUrl } from "./KingsChat";
import { event } from "@/lib/event";

export async function Header() {
  const signedIn = !!(await sessionToken());
  return (
    <header className="sticky top-0 z-40 border-b border-gold/40 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex min-w-0 items-baseline gap-3">
          <span className="truncate font-serif text-xl font-semibold whitespace-nowrap text-gold-ink sm:text-2xl">{event.name}</span>
          <span className="hidden text-[11px] font-medium whitespace-nowrap text-ink/70 caps md:inline">{event.passName}</span>
        </Link>
        {signedIn ? (
          <Link href="/pass" className="shrink-0 rounded-full bg-night px-4 py-2.5 text-[11px] font-semibold whitespace-nowrap text-gold-light caps transition hover:bg-night-3 sm:px-5 sm:text-[12px]">
            Your pass
          </Link>
        ) : (
          <a href={kingsChatLoginUrl} className="shrink-0 rounded-full bg-gold px-4 py-2.5 text-[11px] font-semibold whitespace-nowrap text-ink caps transition hover:bg-gold-light sm:px-5 sm:text-[12px]">
            Accept<span className="hidden sm:inline"> invitation</span>
          </a>
        )}
      </div>
    </header>
  );
}
