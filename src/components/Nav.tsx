"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { KingsChatIcon } from "./KingsChat";

/** A ticket, for "Your pass". */
function TicketIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="currentColor" aria-hidden>
      <path d="M2 6.5A1.5 1.5 0 0 1 3.5 5h13A1.5 1.5 0 0 1 18 6.5v1.75a1.75 1.75 0 0 0 0 3.5v1.75a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 2 13.5v-1.75a1.75 1.75 0 0 0 0-3.5V6.5Zm10 .25a.75.75 0 0 0-1.5 0v.5a.75.75 0 0 0 1.5 0v-.5Zm0 3a.75.75 0 0 0-1.5 0v.5a.75.75 0 0 0 1.5 0v-.5Zm0 3a.75.75 0 0 0-1.5 0v.5a.75.75 0 0 0 1.5 0v-.5Z" />
    </svg>
  );
}

const pill =
  "group inline-flex shrink-0 items-center gap-2 rounded-full bg-night py-1.5 pr-3.5 pl-1.5 text-[13px] font-semibold whitespace-nowrap text-gold-light shadow-[0_10px_24px_-14px_rgba(11,10,36,0.9)] ring-1 ring-gold/50 transition hover:-translate-y-px hover:bg-night-3 hover:ring-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold max-[359px]:py-2 max-[359px]:pl-3.5 sm:gap-2.5 sm:pr-4 sm:text-[14px]";
// The smallest phones keep the label and lose the badge, so the site's name fits beside it.
const badge = "grid size-6 place-items-center rounded-full bg-gold text-night transition group-hover:bg-gold-light max-[359px]:hidden sm:size-7";

/** The header's links: what to wear, and signing in (or the pass, once signed in). */
export function Nav({ signedIn }: { signedIn: boolean }) {
  // The pass page is where signing in happens, and where the pass is: no button for it there.
  const onPass = usePathname() === "/pass";
  return (
    <nav aria-label="Main" className="flex shrink-0 items-center gap-3 max-[359px]:gap-2.5 sm:gap-6">
      <Link href="/#dress-code" className="text-[13px] font-semibold whitespace-nowrap text-ink/75 underline-offset-[6px] transition hover:text-gold-ink hover:underline sm:text-[14px]">
        What to wear
      </Link>
      {!onPass &&
        (signedIn ? (
          <Link href="/pass" className={pill}>
            <span className={badge}>
              <TicketIcon className="size-3.5 sm:size-4" />
            </span>
            Your pass
          </Link>
        ) : (
          <Link href="/pass" className={pill}>
            <span className={badge}>
              <KingsChatIcon className="h-3 w-auto sm:h-3.5" />
            </span>
            Sign in
          </Link>
        ))}
    </nav>
  );
}
