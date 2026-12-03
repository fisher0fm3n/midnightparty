import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { DetailsForm } from "@/components/DetailsForm";
import { KingsChatButton, KingsChatSignup } from "@/components/KingsChat";
import { PassIssuer } from "@/components/PassIssuer";
import { event } from "@/lib/event";
import { getGuest, guestName, type Guest } from "@/lib/server/guests";
import { sessionToken } from "@/lib/server/session";
import { ApiError } from "@/lib/server/api";

export const metadata: Metadata = { title: "Your pass", robots: { index: false } };

const ERRORS: Record<string, string> = {
  missing_code: "KingsChat didn't send a sign-in code. Please try again.",
  exchange_failed: "We couldn't confirm your KingsChat sign-in. Please try again.",
  profile_failed: "We couldn't read your KingsChat profile. Please try again.",
  unavailable: "Invitations can't be accepted just now. Please try again shortly.",
  pass_unavailable: "We couldn't load your pass just now. Please try again in a moment.",
  expired: "Your sign-in has expired. Accept with KingsChat again to see your pass.",
  signin_failed: "Something went wrong while signing you in. Please try again.",
};

function SignIn({ error }: { error?: string }) {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-4rem)] items-center justify-center overflow-hidden px-4 py-16 sm:px-6">
      <Image src="/images/new-jerusalem.jpg" alt="" fill priority sizes="100vw" className="-z-10 object-cover" />
      <div className="w-full max-w-lg rounded-[2rem] bg-white px-6 py-10 text-center shadow-[0_30px_80px_-30px_rgba(60,40,0,0.55)] sm:px-10">
        <p className="text-[12px] font-medium text-ink/70 caps">{event.title}</p>
        <h1 className="mt-3 font-serif text-5xl font-semibold text-gold-ink">Your pass</h1>
        <p className="mt-4 leading-7 text-ink/75">Accept your invitation with KingsChat, give the name for your pass, and it&apos;s issued on KingsPass straight away.</p>
        {error && (
          <p role="alert" className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800">
            {ERRORS[error] || "KingsChat sign-in didn't finish. Please try again."}
          </p>
        )}
        <div className="mt-8 flex flex-col items-center gap-3">
          <KingsChatButton />
          <KingsChatSignup className="text-ink/70" />
        </div>
      </div>
    </section>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 py-3">
      <dt className="text-[11px] font-semibold text-white/55 caps">{label}</dt>
      <dd className="text-right text-[15px] text-white">{children}</dd>
    </div>
  );
}

/** The top of the pass: the Pearl Gate, "Admit one" and the event's name. */
function TicketTop() {
  return (
    <div className="relative h-40">
      <Image src="/images/pearl-gate.jpg" alt="" fill loading="eager" sizes="448px" className="object-cover" />
      <div className="absolute inset-0 bg-night-2/55" />
      <div className="absolute inset-x-0 bottom-0 px-7 pb-5">
        <p className="text-[11px] font-semibold text-gold-light caps">Admit one · {event.shortDate}</p>
        <p className="mt-1 font-serif text-4xl leading-none font-semibold text-white">{event.name}</p>
      </div>
    </div>
  );
}

const CARD = "relative w-full max-w-md overflow-hidden rounded-[2rem] bg-night-2 text-white shadow-[0_40px_90px_-30px_rgba(0,0,0,0.8)] ring-1 ring-gold/60";

/** Before the pass: the name it's issued in, as the LoveWorld Expo asks for it. */
function DetailsCard({ g }: { g: Guest }) {
  return (
    <article className={CARD}>
      <TicketTop />
      <div className="px-7 pt-6 pb-7">
        <h2 className="font-serif text-3xl leading-tight font-semibold">Your name on the pass</h2>
        <p className="mt-2 mb-6 text-sm leading-6 text-white/70">
          Give your title and your name as they should appear on your pass. We&apos;ve started with your KingsChat name.
        </p>
        <DetailsForm title={g.title} firstName={g.firstName} lastName={g.lastName} />
      </div>
    </article>
  );
}

function PassCard({ g }: { g: Guest }) {
  const name = guestName(g);
  // Initials from the name itself, not the title.
  const initials = ((g.firstName && g.lastName ? `${g.firstName} ${g.lastName}` : name).replace(/^@/, "").split(/\s+/).map((w) => w[0]).slice(0, 2).join("")).toUpperCase();
  const issued = g.passStatus === "issued";
  return (
    <article className={CARD}>
      <TicketTop />
      <div className="px-7 pt-5 pb-6">
        <p className="text-[12px] font-semibold tracking-[0.16em] text-white/80 uppercase">{event.title}</p>
        <div className="mt-6 flex items-center gap-4">
          {g.avatar ? (
            <Image src={g.avatar} alt="" width={56} height={56} className="size-14 rounded-full object-cover ring-2 ring-gold" />
          ) : (
            <span className="grid size-14 place-items-center rounded-full bg-gold font-serif text-2xl font-semibold text-ink" aria-hidden>
              {initials || "★"}
            </span>
          )}
          <div className="min-w-0">
            <p className="truncate font-serif text-3xl leading-tight font-semibold">{name}</p>
            {g.username && <p className="text-sm text-white/60">@{g.username}</p>}
          </div>
        </div>
      </div>
      <div className="relative text-white/20" aria-hidden>
        <div className="perforation mx-6" />
        <span className="absolute top-1/2 -left-4 size-8 -translate-y-1/2 rounded-full bg-night" />
        <span className="absolute top-1/2 -right-4 size-8 -translate-y-1/2 rounded-full bg-night" />
      </div>
      <dl className="divide-y divide-white/10 px-7 pt-3 pb-2">
        <Row label="Reference">
          <span className="font-semibold tracking-[0.2em] text-gold-light">{g.reference}</span>
        </Row>
        <Row label="Pass">{issued ? <span className="font-semibold text-emerald-300">Issued on KingsPass ✓</span> : <span className="text-white/80">{g.passStatus === "failed" ? "Not issued yet" : "Being issued…"}</span>}</Row>
        <Row label="Date">{event.dateLabel}</Row>
        {g.passCode && <Row label="KingsPass code">{g.passCode}</Row>}
      </dl>
      <div className="px-7 pt-2 pb-7">
        {issued ? (
          <p className="rounded-2xl bg-white/[0.06] px-4 py-3 text-sm leading-6 text-white/80">
            Your pass is on KingsPass, linked to your KingsChat account{g.username ? ` (@${g.username})` : ""}. Show it at the Pearl Gate.
            {g.messageStatus === "sent" && " We've sent you a copy on KingsChat."}
          </p>
        ) : (
          <PassIssuer status={g.passStatus === "failed" ? "failed" : "pending"} />
        )}
      </div>
    </article>
  );
}

export default async function PassPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const token = await sessionToken();
  if (!token) return <SignIn error={error} />;
  let guest: Guest;
  try {
    guest = await getGuest(token);
  } catch (err) {
    // A token that has run out (or a guest the service no longer has): sign in again.
    if (err instanceof ApiError && err.status === 401) return <SignIn error="expired" />;
    console.error("[pass page]", err instanceof ApiError ? `${err.status} ${err.code}: ${err.message}` : err);
    return <SignIn error="pass_unavailable" />;
  }

  return (
    <section className="relative isolate overflow-hidden bg-night px-4 py-14 sm:px-6 sm:py-20">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-md text-center text-white lg:text-left">
          <p className="text-[12px] font-semibold text-gold-light caps">Welcome to the city</p>
          <h1 className="mt-3 font-serif text-5xl leading-tight font-semibold sm:text-6xl">
            {guest.firstName || guest.name?.split(/\s+/)[0] || "Esteemed guest"}, {guest.detailsNeeded ? "one last step" : <>you&apos;re on the list</>}
          </h1>
          <p className="mt-5 text-lg leading-8 text-white/75">
            {guest.detailsNeeded
              ? "Tell us the name for your pass, and it's issued on KingsPass straight away."
              : `${event.name}: ${event.title}, ${event.dateLabel}.`}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <Link href="/" className="rounded-full border border-gold/60 px-6 py-3 text-[12px] font-semibold text-gold-light caps transition hover:bg-gold hover:text-ink">
              See the invitation
            </Link>
            <form action="/api/auth/logout" method="post">
              <button type="submit" className="px-2 py-3 text-[12px] font-semibold text-white/60 caps underline-offset-4 hover:text-white hover:underline">
                Sign out
              </button>
            </form>
          </div>
        </div>
        {guest.detailsNeeded ? <DetailsCard g={guest} /> : <PassCard g={guest} />}
      </div>
    </section>
  );
}
