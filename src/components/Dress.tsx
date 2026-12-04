import Image from "next/image";
import { gecLec, staff, type Look, type Piece } from "@/lib/dress";
import type { SignupLink } from "@/lib/links";

function Label({ children }: { children: React.ReactNode }) {
  return <h3 className="text-[12px] font-semibold text-gold-ink caps">{children}</h3>;
}

/** A named look: picture, name and what it is. */
function LookCard({ look }: { look: Look }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-[0_20px_50px_-30px_rgba(20,20,20,0.45)]">
      <div className="relative aspect-[3/4]">
        <Image src={look.image} alt={look.name ?? look.blurb} fill sizes="(min-width: 1024px) 280px, 48vw" className="object-cover object-top" />
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h4 className="font-serif text-xl leading-tight font-semibold text-ink sm:text-2xl">{look.name}</h4>
        <p className="mt-2 text-[13px] leading-5 text-ink/75 sm:text-[15px] sm:leading-6">{look.blurb}</p>
      </div>
    </article>
  );
}

/** A plainer look: a tall picture with a one-line caption. */
function LookFigure({ look }: { look: Look }) {
  return (
    <figure>
      <div className="relative aspect-[1/2] overflow-hidden rounded-2xl bg-white">
        <Image src={look.image} alt={look.blurb} fill sizes="(min-width: 1024px) 180px, 30vw" className="object-cover object-top" />
      </div>
      <figcaption className="mt-3 text-[13px] leading-5 text-ink/75 sm:text-[14px]">{look.blurb}</figcaption>
    </figure>
  );
}

function Pieces({ items, cols }: { items: Piece[]; cols: string }) {
  return (
    <ul className={`mt-5 grid gap-4 ${cols}`}>
      {items.map((p) => (
        <li key={p.id}>
          <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-night-3">
            <Image src={p.image} alt="" fill sizes="(min-width: 1024px) 190px, 45vw" className="object-cover" />
          </div>
          <p className="mt-2 text-[11px] font-semibold text-ink caps">{p.name}</p>
        </li>
      ))}
    </ul>
  );
}

/** The GEC and LEC looks: four for women, three for men, and the accessories. */
function GecLecLooks() {
  return (
    <>
      <Label>Women · Four ways to arrive in the city</Label>
      <div className="mt-5 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {gecLec.women.map((l) => (
          <LookCard key={l.id} look={l} />
        ))}
      </div>

      <div className="mt-14">
        <Label>Men · How to arrive</Label>
        <div className="mt-5 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {gecLec.men.map((l) => (
            <LookCard key={l.id} look={l} />
          ))}
        </div>
      </div>

      <div className="mt-14">
        <Label>Finish the look · Accessories</Label>
        <Pieces items={gecLec.accessories} cols="grid-cols-2 sm:grid-cols-4 lg:grid-cols-6" />
      </div>
    </>
  );
}

/** The staff costume, which Regional and Zonal Pastors wear too: what it should be, the looks, and the headpieces. */
function StaffLooks() {
  return (
    <>
      <div className="text-center">
        <p className="font-serif text-2xl font-semibold text-ink">{staff.tagline}</p>
        <ul className="mt-5 flex flex-wrap justify-center gap-2">
          {staff.checks.map((c) => (
            <li key={c} className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[13px] font-medium text-ink ring-1 ring-gold/40">
              <svg viewBox="0 0 16 16" className="size-4 text-gold-ink" aria-hidden>
                <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {c}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-10">
        {(
          [
            ["Women", staff.women],
            ["Men", staff.men],
          ] as const
        ).map(([who, looks]) => (
          <div key={who}>
            <Label>{who}</Label>
            <div className="mt-5 grid grid-cols-3 gap-4">
              {looks.map((l) => (
                <LookFigure key={l.id} look={l} />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-14">
        <Label>Headpieces</Label>
        <Pieces items={staff.headpieces} cols="grid-cols-2 sm:grid-cols-3 lg:grid-cols-6" />
      </div>
    </>
  );
}

// The uniform for each invitation link: /gec-lec's for GEC and LEC, the main one's for Regional and
// Zonal Pastors and staff members.
const UNIFORMS = {
  "gec-lec": { who: "GEC & LEC", Looks: GecLecLooks },
  main: { who: "Regional & Zonal Pastors and staff", Looks: StaffLooks },
} satisfies Record<SignupLink, { who: string; Looks: () => React.ReactNode }>;

/** What to wear, on the guest's pass page: the uniform for the invitation link they came by. */
export function Uniform({ link }: { link: SignupLink }) {
  const { who, Looks } = UNIFORMS[link];
  return (
    <section id="what-to-wear" className="scroll-mt-16 bg-ivory px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[12px] font-semibold text-gold-ink caps">Your uniform · {who}</p>
          <h2 className="mt-3 font-serif text-5xl leading-tight font-semibold text-ink sm:text-6xl">What to wear</h2>
          <p className="mt-4 text-lg leading-8 text-ink/75">
            Dress in Kingdom elegance and royal decorum for the New Jerusalem celebration: white, gold, champagne and silver.
          </p>
        </div>
        <div className="mt-12 sm:mt-14">
          <Looks />
        </div>
      </div>
    </section>
  );
}
