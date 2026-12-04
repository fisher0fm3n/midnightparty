import type { Metadata } from "next";
import { cookies } from "next/headers";
import Image from "next/image";
import Link from "next/link";
import { DetailsForm } from "@/components/DetailsForm";
import { Uniform } from "@/components/Dress";
import { KingsChatButton, KingsChatSignup } from "@/components/KingsChat";
import { PassIssuer } from "@/components/PassIssuer";
import { event, pearlGate } from "@/lib/event";
import { LINK_COOKIE, type SignupLink } from "@/lib/links";
import { getGuest, guestName, setSignupLink, type Guest } from "@/lib/server/guests";
import { sessionToken } from "@/lib/server/session";
import { ApiError } from "@/lib/server/api";

// Signing in and the pass, on one page: signed out it's the sign-in page, signed in it's the pass
// (or, before that, the name it's issued in).

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await sessionToken()) ? "Your pass" : "Sign in", robots: { index: false } };
}

const ERRORS: Record<string, string> = {
  missing_code: "KingsChat didn't send a sign-in code. Please try again.",
  exchange_failed: "We couldn't confirm your KingsChat sign-in. Please try again.",
  profile_failed: "We couldn't read your KingsChat profile. Please try again.",
  unavailable: "Invitations can't be accepted just now. Please try again shortly.",
  pass_unavailable: "We couldn't load your pass just now. Please try again in a moment.",
  expired: "Your sign-in has expired. Sign in with KingsChat again to see your pass.",
  signin_failed: "Something went wrong while signing you in. Please try again.",
};

const SHADOW = "shadow-[0_30px_80px_-30px_rgba(60,40,0,0.55)]";

/** The city in the morning light, as on the invitation, with the page's card on it. */
function Backdrop({ children }: { children: React.ReactNode }) {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-4rem)] items-center justify-center overflow-hidden px-4 py-12 sm:px-6 sm:py-16">
      <Image src="/images/new-jerusalem.jpg" alt="" fill priority sizes="100vw" className="-z-10 object-cover" />
      <div className="absolute inset-0 -z-10 bg-black/10" />
      <div className="w-full">{children}</div>
    </section>
  );
}

const pillLink = "rounded-full bg-white/90 px-5 py-2.5 text-[12px] font-semibold whitespace-nowrap text-ink caps shadow-[0_8px_20px_-12px_rgba(0,0,0,0.6)] transition hover:bg-white";

/** Under the card: what to wear (further down), back to the invitation, and signing out. */
function Links({ signOut = false, uniform = false }: { signOut?: boolean; uniform?: boolean }) {
  return (
    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
      {uniform && (
        <a href="#what-to-wear" className={pillLink}>
          What to wear
        </a>
      )}
      <Link href="/" className={pillLink}>
        See the invitation
      </Link>
      {signOut && (
        <form action="/api/auth/logout" method="post">
          <button type="submit" className="rounded-full px-4 py-2.5 text-[12px] font-semibold text-white caps underline-offset-4 [text-shadow:0_1px_12px_rgba(0,0,0,0.55)] hover:underline">
            Sign out
          </button>
        </form>
      )}
    </div>
  );
}

const STEPS = ["Sign in with KingsChat", "Give the name for your pass", "It's issued on KingsPass"];

function SignIn({ error }: { error?: string }) {
  return (
    <Backdrop>
      <div className={`mx-auto max-w-xl rounded-[2rem] bg-white px-6 py-10 text-center sm:px-12 sm:py-12 ${SHADOW}`}>
        <p className="text-[12px] font-medium text-ink/70 caps">{event.name}</p>
        <h1 className="mt-3 font-serif text-5xl leading-none font-semibold text-gold-ink sm:text-6xl">Sign in</h1>
        <p className="mt-5 leading-7 text-ink/75">
          Sign in with KingsChat to accept your invitation to the {event.title} on {event.dateLabel}, or to see your pass if you already have.
        </p>
        {error && (
          <p role="alert" className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800">
            {ERRORS[error] || "KingsChat sign-in didn't finish. Please try again."}
          </p>
        )}
        <div className="mt-8 flex flex-col items-center gap-3">
          <KingsChatButton label="Sign in with KingsChat" />
          <KingsChatSignup className="text-ink/70" then="sign in" />
        </div>
        <ol className="mt-9 grid gap-3 border-t border-gold/30 pt-7 text-left sm:grid-cols-3 sm:gap-4 sm:text-center">
          {STEPS.map((s, i) => (
            <li key={s} className="flex items-center gap-3 sm:flex-col sm:gap-2">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-gold text-[13px] font-bold text-ink" aria-hidden>
                {i + 1}
              </span>
              <span className="text-[14px] leading-5 text-ink/75">{s}</span>
            </li>
          ))}
        </ol>
      </div>
      <Links />
    </Backdrop>
  );
}

// The first name the guest gave for their pass. Not their KingsChat name's first word: that may be a title.
const firstName = (g: Guest) => g.firstName || "Esteemed guest";

/**
 * Before the pass: the name it's issued in, as the LoveWorld Expo asks for it. It doesn't greet the
 * guest by name yet: their KingsChat name may start with a title, or not be the one they give.
 */
function DetailsCard({ g }: { g: Guest }) {
  return (
    <div className={`mx-auto max-w-xl rounded-[2rem] bg-white px-6 py-10 sm:px-12 sm:py-12 ${SHADOW}`}>
      <div className="text-center">
        <p className="text-[12px] font-medium text-ink/70 caps">Welcome to the city</p>
        <h1 className="mt-3 font-serif text-4xl leading-tight font-semibold text-gold-ink sm:text-5xl">One last step</h1>
        <p className="mt-4 leading-7 text-ink/75">
          Give your title and your name as they should appear on your pass, and it&apos;s issued on KingsPass straight away. We&apos;ve started with your KingsChat name.
        </p>
      </div>
      <div className="mt-8 border-t border-gold/30 pt-7">
        <DetailsForm title={g.title} firstName={g.firstName} lastName={g.lastName} />
      </div>
    </div>
  );
}

function Detail({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`min-w-0 ${className}`}>
      <dt className="text-[11px] font-semibold text-ink/55 caps">{label}</dt>
      <dd className="mt-1 text-[15px] leading-6 text-ink">{children}</dd>
    </div>
  );
}

/** The pass: a ticket in white and gold, its stub (the reference) torn off at the notches. */
function Ticket({ g }: { g: Guest }) {
  const name = guestName(g);
  // Initials from the name itself, not the title.
  const initials = ((g.firstName && g.lastName ? `${g.firstName} ${g.lastName}` : name).replace(/^@/, "").split(/\s+/).map((w) => w[0]).slice(0, 2).join("")).toUpperCase();
  const issued = g.passStatus === "issued";
  return (
    <article className="mx-auto max-w-4xl drop-shadow-[0_28px_36px_rgba(60,40,0,0.35)]">
      <div className="ticket-cut grid grid-cols-[minmax(0,1fr)] overflow-hidden rounded-[2rem] lg:grid-cols-[minmax(0,1fr)_15rem]">
        <div className="bg-white px-6 py-9 sm:px-10 sm:py-10">
          <p className="text-[12px] font-medium text-ink/70 caps">Welcome to the city</p>
          <h1 className="mt-3 font-serif text-4xl leading-tight font-semibold text-gold-ink sm:text-5xl">{firstName(g)}, you&apos;re on the list</h1>
          <p className="mt-2 text-[15px] text-ink/70">
            {event.name} · {event.title}
          </p>

          <div className="mt-7 flex items-center gap-4 border-y border-gold/30 py-5">
            {g.avatar ? (
              <Image src={g.avatar} alt="" width={64} height={64} className="size-14 shrink-0 rounded-full object-cover ring-2 ring-gold ring-offset-2 sm:size-16" />
            ) : (
              <span className="grid size-14 shrink-0 place-items-center rounded-full bg-gold font-serif text-2xl font-semibold text-ink sm:size-16" aria-hidden>
                {initials || "★"}
              </span>
            )}
            <div className="min-w-0">
              <p className="text-[11px] font-semibold text-ink/55 caps">Admit</p>
              <p className="truncate font-serif text-2xl leading-tight font-semibold text-ink sm:text-3xl">{name}</p>
              {g.username && <p className="truncate text-sm text-ink/60">@{g.username}</p>}
            </div>
          </div>

          <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3">
            <Detail label="Date">{event.dateLabel}</Detail>
            <Detail label="Entrance">{pearlGate.name}</Detail>
            <Detail label="Pass" className="col-span-2 sm:col-span-1">
              {issued ? (
                <span className="font-semibold text-emerald-700">Issued on KingsPass ✓</span>
              ) : (
                <span className="text-ink/75">{g.passStatus === "failed" ? "Not issued yet" : "Being issued…"}</span>
              )}
            </Detail>
            {g.passCode && <Detail label="KingsPass code">{g.passCode}</Detail>}
          </dl>

          <div className="mt-6">
            {issued ? (
              <p className="rounded-2xl bg-ivory px-4 py-3 text-sm leading-6 text-ink/75 ring-1 ring-gold/25">
                Your pass is on KingsPass, linked to your KingsChat account{g.username ? ` (@${g.username})` : ""}. Show it at the Pearl Gate.
                {g.messageStatus === "sent" && " We've sent you a copy on KingsChat."}
              </p>
            ) : (
              <PassIssuer status={g.passStatus === "failed" ? "failed" : "pending"} />
            )}
          </div>
        </div>

        {/* The stub. */}
        <div className="flex h-44 flex-col items-center justify-center border-t-2 border-dashed border-white/80 bg-[linear-gradient(160deg,var(--color-gold-light),var(--color-gold)_55%,#b8931f)] px-6 text-center text-ink lg:h-auto lg:border-t-0 lg:border-l-2 lg:py-10">
          <span className="pearl size-10 rounded-full lg:size-16" aria-hidden />
          <p className="mt-3 text-[11px] font-semibold text-ink/75 caps lg:mt-5">Admit one · {event.shortDate}</p>
          <p className="mt-1.5 font-serif text-3xl leading-none font-bold tracking-[0.08em] text-ink lg:text-[2rem]">{g.reference}</p>
          <p className="mt-2 text-[11px] font-semibold text-ink/75 caps">Your reference</p>
        </div>
      </div>
    </article>
  );
}

/**
 * The signed-in guest. The first time they open their pass, right after they register, the service
 * records the invitation link they came by: GEC & LEC if this browser opened /gec-lec, else the
 * main link. It never changes after that, whichever link they sign in by later.
 */
async function loadGuest(token: string) {
  const guest = await getGuest(token);
  if (guest.signupLinkRecorded) return guest;
  const link: SignupLink = (await cookies()).get(LINK_COOKIE)?.value === "gec-lec" ? "gec-lec" : "main";
  // A service from before links were recorded once (no signupLinkRecorded) would move a GEC & LEC
  // guest back to the main link: it's only told about GEC & LEC.
  if (guest.signupLinkRecorded === undefined && link === "main") return guest;
  try {
    return await setSignupLink(token, link);
  } catch (err) {
    // A service that can't record it yet (404): the guest as they are.
    if (err instanceof ApiError && err.status === 404) return guest;
    throw err;
  }
}

export default async function PassPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const token = await sessionToken();
  if (!token) return <SignIn error={error} />;
  let guest: Guest;
  try {
    guest = await loadGuest(token);
  } catch (err) {
    // A token that has run out (or a guest the service no longer has): sign in again.
    if (err instanceof ApiError && err.status === 401) return <SignIn error="expired" />;
    console.error("[pass page]", err instanceof ApiError ? `${err.status} ${err.code}: ${err.message}` : err);
    return <SignIn error="pass_unavailable" />;
  }

  return (
    <>
      <Backdrop>
        {guest.detailsNeeded ? <DetailsCard g={guest} /> : <Ticket g={guest} />}
        <Links signOut uniform />
      </Backdrop>
      {/* The uniform for the invitation link they came by. */}
      <Uniform link={guest.signupLink === "gec-lec" ? "gec-lec" : "main"} />
    </>
  );
}
