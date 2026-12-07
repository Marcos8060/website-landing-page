import { theDay } from "@/content/sections";
import { PinIcon } from "@/components/ui/Ornaments";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

type Venue = (typeof theDay.venues)[number];

/** Double-framed invitation card: shared date + dress code, then ceremony and reception side by side. */
export function TheDay() {
  return (
    <section id="the-day" className="bg-surface px-gutter-lg py-section-sm md:py-section-lg">
      <Reveal className="mx-auto max-w-4xl">
        <SectionHeading kicker={theDay.kicker} title={theDay.title} className="mb-12 gap-2" />

        <article className="relative rounded-md border border-outline-variant bg-surface-container-low p-3 md:p-4">
          <div className="relative flex flex-col gap-10 rounded-sm border border-outline-variant/45 p-6 sm:p-10 md:p-12">
            <InvitationCorner className="top-3 left-3" corner="tl" />
            <InvitationCorner className="top-3 right-3" corner="tr" />
            <InvitationCorner className="bottom-3 left-3" corner="bl" />
            <InvitationCorner className="right-3 bottom-3" corner="br" />

            <header className="flex flex-col items-center gap-3 border-b border-outline-variant/35 pb-8 text-center">
              <span className="font-label text-label-md uppercase tracking-widest tabular-nums text-gold-text">{theDay.date}</span>
              <p className="font-body text-body-md text-on-surface-variant">
                {theDay.dressCode.label} <span className="font-medium text-on-surface">{theDay.dressCode.value}</span>
              </p>
            </header>

            <div className="grid grid-cols-1 items-stretch gap-10 md:grid-cols-2 md:gap-0">
              {theDay.venues.map((venue, i) => (
                <VenueColumn key={venue.label} venue={venue} index={i} />
              ))}
            </div>
          </div>
        </article>
      </Reveal>
    </section>
  );
}

function VenueColumn({ venue, index }: { venue: Venue; index: number }) {
  const first = index === 0;
  return (
    <div
      className={`flex flex-col items-center gap-4 text-center ${
        first
          ? "md:border-r md:border-outline-variant/35 md:pr-10"
          : "border-t border-outline-variant/35 pt-8 md:border-t-0 md:pt-0 md:pl-10"
      }`}
    >
      <span className="font-label text-label-md uppercase tracking-widest text-gold-text">
        {String(index + 1).padStart(2, "0")} · {venue.label}
      </span>
      <h3 className="font-headline text-headline-lg-mobile text-balance text-on-surface md:text-headline-lg">{venue.venue}</h3>
      <div className="flex flex-col gap-1 text-on-surface-variant">
        <p className="font-body text-body-md">{venue.where}</p>
        <p className="font-label text-label-md uppercase tracking-widest tabular-nums text-primary">{venue.note}</p>
      </div>
      <div className="mt-auto w-full pt-4 sm:w-auto">
        <a
          href={venue.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2.5 rounded-sm bg-primary px-7 py-3.5 font-label text-label-lg uppercase tracking-wider text-on-primary transition-colors duration-200 ease-out hover:bg-on-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary sm:w-auto"
        >
          <PinIcon className="h-4.5 w-4.5" />
          {theDay.mapLabel}
          <span className="sr-only"> to {venue.venue} (opens Google Maps in a new tab)</span>
        </a>
      </div>
    </div>
  );
}

/** Thin gold corner bracket with a small diamond, as in the design. */
const corners = {
  tl: { path: "M2 22V2H22", diamond: "10,7 13,10 10,13 7,10" },
  tr: { path: "M30 22V2H10", diamond: "22,7 25,10 22,13 19,10" },
  bl: { path: "M2 10V30H22", diamond: "10,19 13,22 10,25 7,22" },
  br: { path: "M30 10V30H10", diamond: "22,19 25,22 22,25 19,22" },
};

function InvitationCorner({ corner, className }: { corner: keyof typeof corners; className: string }) {
  const { path, diamond } = corners[corner];
  return (
    <svg
      className={`pointer-events-none absolute h-7 w-7 text-secondary ${className}`}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      <path d={path} stroke="currentColor" strokeWidth="1" />
      <polygon points={diamond} stroke="currentColor" strokeWidth="0.75" />
    </svg>
  );
}
