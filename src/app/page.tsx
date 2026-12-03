import Image from "next/image";
import Link from "next/link";
import { DressCode } from "@/components/DressCode";
import { KingsChatButton, KingsChatSignup } from "@/components/KingsChat";
import { Scripture } from "@/components/Scripture";
import { event, foundations, nooks, pearlGate, zones } from "@/lib/event";
import { sessionToken } from "@/lib/server/session";

// The sections below the Pearl Gate are hidden until they're ready to show again.
const SHOW_CITY_SECTIONS = false;

function Accept({ signedIn, dark = false }: { signedIn: boolean; dark?: boolean }) {
  if (signedIn) {
    return (
      <Link href="/pass" className="inline-flex items-center justify-center rounded-full bg-night px-7 py-4 text-[13px] font-semibold text-gold-light caps transition hover:-translate-y-0.5 hover:bg-night-3">
        View your pass
      </Link>
    );
  }
  return (
    <div className="flex flex-col items-center gap-3">
      <KingsChatButton />
      <KingsChatSignup className={dark ? "text-white/70" : "text-ink/70"} />
    </div>
  );
}

export default async function Home() {
  const signedIn = !!(await sessionToken());
  return (
    <>
      {/* The invitation: the city in the morning light, on the deck's cover card. */}
      <section className="relative isolate flex min-h-[calc(100svh-4rem)] items-center justify-center overflow-hidden px-4 py-16 sm:px-6">
        <Image src="/images/new-jerusalem.jpg" alt="" fill priority sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-black/10" />
        <div className="w-full max-w-4xl">
          <div className="rounded-[2rem] bg-white px-6 py-10 text-center shadow-[0_30px_80px_-30px_rgba(60,40,0,0.55)] sm:px-12 sm:py-14">
            <p className="text-[12px] font-medium text-ink/70 caps">You are invited to</p>
            <h1 className="mt-3 font-serif text-[3.4rem] leading-[0.95] font-semibold text-gold-ink sm:text-[5.5rem] md:text-[6.5rem]">{event.name}</h1>
            <p className="mt-5 text-[15px] font-semibold tracking-[0.18em] text-ink uppercase sm:text-lg">{event.title}</p>
            <p className="mt-2 text-[15px] text-ink/70">{event.dateLabel}</p>
            <div className="mt-8">
              <Accept signedIn={signedIn} />
            </div>
          </div>
          <p className="mt-6 text-center text-[13px] font-semibold text-white caps [text-shadow:0_1px_12px_rgba(0,0,0,0.45)]">Your pass is issued on KingsPass the moment you accept</p>
        </div>
      </section>

      {/* The theme, as the deck opens it. */}
      <section className="bg-white px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-serif text-4xl leading-tight font-semibold text-ink sm:text-5xl">
            From the Heavenly Pantheon to <span className="block text-gold-ink">the New Jerusalem…</span>
          </h2>
          <p className="mt-8 text-lg leading-8 text-ink/80">
            The New Jerusalem described in Revelation 21–22 represents God dwelling with His people: a city filled with light, beauty, holiness and royal splendour. On the
            night of the celebration the park becomes that city, with fountains, water, gates and trees that point to the symbols of the scripture.
          </p>
        </div>
      </section>

      {/* The entrance. */}
      <section id="pearl-gate" className="bg-night px-4 py-20 text-white sm:px-6">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="relative aspect-[1383/721] overflow-hidden rounded-3xl ring-1 ring-gold/40">
            <Image src={pearlGate.image} alt="The golden gate with a pearl at its centre, lit at night" fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
          </div>
          <div>
            <p className="text-[12px] font-semibold text-gold-light caps">Your entrance</p>
            <h2 className="mt-3 font-serif text-5xl font-semibold text-white">{pearlGate.name}</h2>
            <p className="mt-4 text-lg leading-8 text-white/75">{pearlGate.blurb} Show your KingsPass here.</p>
            {pearlGate.scripture && <Scripture s={pearlGate.scripture} tone="dark" className="mt-8" />}
          </div>
        </div>
      </section>

      {/* What to wear, from the outfits and costumes decks. */}
      <section id="dress-code" className="scroll-mt-16 bg-ivory px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[12px] font-semibold text-gold-ink caps">Dress for the city</p>
            <h2 className="mt-3 font-serif text-5xl font-semibold text-ink">What to wear</h2>
            <p className="mt-4 text-lg leading-8 text-ink/75">
              Dress in Kingdom elegance and royal decorum for the New Jerusalem celebration: white, gold, champagne and silver. Choose your group to see the looks.
            </p>
          </div>
          <DressCode />
        </div>
      </section>

      {/* Hidden for now: everything from "Inside the city" down. Flip SHOW_CITY_SECTIONS to bring it back. */}
      {SHOW_CITY_SECTIONS && (
        <>
          {/* Inside the city. */}
          <section className="bg-ivory px-4 py-20 sm:px-6">
            <div className="mx-auto max-w-6xl">
              <div className="mx-auto max-w-2xl text-center">
                <p className="text-[12px] font-semibold text-gold-ink caps">Inside the city</p>
                <h2 className="mt-3 font-serif text-5xl font-semibold text-ink">A night lit in gold</h2>
                <p className="mt-4 text-lg leading-8 text-ink/75">From the gate to the banquet, every part of the park is dressed for the celebration.</p>
              </div>
              <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {zones.map((z) => (
                  <article key={z.id} className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-[0_20px_50px_-30px_rgba(20,20,20,0.45)]">
                    <div className="relative aspect-[16/10]">
                      <Image src={z.image} alt={`${z.name}, as it will be dressed for the night`} fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover" />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="text-[15px] font-bold text-ink caps">{z.name}</h3>
                      <p className="mt-3 leading-7 text-ink/75">{z.blurb}</p>
                      {z.scripture && <Scripture s={z.scripture} className="mt-5" />}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* The twelve foundations along the Street of Gold. */}
          <section id="foundations" className="bg-night-2 px-4 py-20 text-white sm:px-6">
            <div className="mx-auto max-w-6xl">
              <div className="grid items-end gap-8 lg:grid-cols-[1fr_1fr]">
                <div>
                  <p className="text-[12px] font-semibold text-gold-light caps">Along the Street of Gold</p>
                  <h2 className="mt-3 font-serif text-5xl font-semibold">The Twelve Foundations</h2>
                  <p className="mt-4 text-lg leading-8 text-white/75">Twelve stones line the procession, each bearing the name of an apostle of the Lamb.</p>
                </div>
                <Scripture
                  tone="dark"
                  s={{
                    text: "And the wall of the city had twelve foundations, and in them the names of the twelve apostles of the Lamb… And the foundations of the wall of the city were garnished with all manner of precious stones.",
                    strong: "twelve foundations",
                    ref: "Revelation 21:14, 19 (KJV)",
                  }}
                />
              </div>
              <div className="relative mt-10 aspect-[1173/641] overflow-hidden rounded-3xl ring-1 ring-gold/40">
                <Image src="/images/twelve-foundations.jpg" alt="Twelve glowing gemstones under golden arches along the procession" fill sizes="(min-width: 1152px) 1152px, 100vw" className="object-cover" />
              </div>
              <ol className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {foundations.map((f) => (
                  <li key={f.n} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">
                    <span className="relative grid size-11 shrink-0 place-items-center rounded-full text-sm font-bold text-white ring-2 ring-white/25" style={{ backgroundColor: f.color }} aria-hidden>
                      {f.n}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-serif text-xl leading-tight font-semibold text-white">
                        {f.apostle}
                        {f.note && <span className="sr-only"> ({f.note})</span>}
                      </span>
                      <span className="block text-[11px] font-semibold text-gold-light caps">{f.stone}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* Quiet corners. */}
          <section className="bg-white px-4 py-20 sm:px-6">
            <div className="mx-auto max-w-6xl">
              <div className="max-w-2xl">
                <p className="text-[12px] font-semibold text-gold-ink caps">In the garden</p>
                <h2 className="mt-3 font-serif text-5xl font-semibold text-ink">Quiet corners</h2>
              </div>
              <div className="mt-10 grid gap-6 sm:grid-cols-3">
                {nooks.map((n) => (
                  <figure key={n.id}>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
                      <Image src={n.image} alt={n.blurb} fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover" />
                    </div>
                    <figcaption className="mt-4">
                      <span className="block text-[14px] font-bold text-ink caps">{n.name}</span>
                      <span className="mt-1 block text-ink/70">{n.blurb}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>

          {/* The deck's gold band with its white card. */}
          <section className="bg-gold px-4 py-20 sm:px-6">
            <div className="mx-auto max-w-4xl rounded-[2rem] bg-white px-6 py-12 text-center sm:px-12 sm:py-16">
              <p className="text-[12px] font-semibold text-ink/70 caps">{event.title}</p>
              <h2 className="mt-3 font-serif text-5xl font-semibold text-ink sm:text-6xl">The gates are open</h2>
              <p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-ink/75">
                Accept with KingsChat, give the name for your pass, and it&apos;s issued on KingsPass straight away.
              </p>
              <div className="mt-8">
                <Accept signedIn={signedIn} />
              </div>
            </div>
          </section>
        </>
      )}
    </>
  );
}
