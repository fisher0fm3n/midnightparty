import Link from "next/link";
import { sessionToken } from "@/lib/server/session";
import { event } from "@/lib/event";
import { Nav } from "./Nav";

export async function Header() {
  const signedIn = !!(await sessionToken());
  return (
    <header className="sticky top-0 z-40 border-b border-gold/40 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:gap-4 sm:px-6">
        <Link href="/" className="flex min-w-0 items-baseline gap-3">
          <span className="truncate font-serif text-lg font-semibold whitespace-nowrap text-gold-ink max-[359px]:text-base sm:text-2xl">{event.name}</span>
          <span className="hidden text-[11px] font-medium whitespace-nowrap text-ink/70 caps lg:inline">{event.passName}</span>
        </Link>
        <Nav signedIn={signedIn} />
      </div>
    </header>
  );
}
