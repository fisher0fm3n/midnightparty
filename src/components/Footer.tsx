import { event } from "@/lib/event";

export function Footer() {
  return (
    <footer className="bg-night text-white/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-12 sm:px-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-serif text-3xl font-semibold text-gold-light">{event.name}</p>
          <p className="mt-2 text-[12px] caps">{event.title}</p>
          <p className="mt-1 text-sm">{event.dateLabel} · Hosted by {event.organiser}</p>
        </div>
        <p className="text-sm md:text-right">
          Sign-in by KingsChat · Passes by KingsPass
          <br />
          <span className="text-white/50">“And the city had no need of the sun… for the glory of God did lighten it.” Revelation 21:23</span>
        </p>
      </div>
    </footer>
  );
}
