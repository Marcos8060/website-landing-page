import { theDay } from "@/content/sections";
import { PinIcon } from "@/components/ui/Ornaments";
import { Reveal } from "@/components/ui/Reveal";
import { Kicker, SectionHeading } from "@/components/ui/SectionHeading";

export function TheDay() {
  const { reception } = theDay;

  return (
    <section id="the-day" className="bg-surface px-gutter-lg py-section-sm md:py-section-lg">
      <Reveal className="mx-auto max-w-xl">
        <SectionHeading kicker={theDay.kicker} title={theDay.title} className="mb-10 gap-2" />

        <article className="flex flex-col gap-6 rounded-md border border-outline-variant bg-surface-container-low p-6 sm:p-8 md:p-10">
          <EventHeader label={theDay.eventLabel} venue={theDay.venue} where={theDay.where} />

          <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {theDay.details.map((d) => (
              <div key={d.label}>
                <dt className="mb-1 block font-label text-label-md uppercase text-on-surface-variant">{d.label}</dt>
                <dd className="font-body text-body-md tabular-nums text-on-surface">{d.value}</dd>
              </div>
            ))}
          </dl>

          <div className="pt-2">
            <MapLink href={theDay.mapUrl} label={theDay.mapLabel} place={theDay.venue} />
          </div>

          <div className="mt-4 flex flex-col gap-6 border-t border-outline-variant/40 pt-8">
            <EventHeader label={reception.eventLabel} venue={reception.venue} where={reception.where} bordered={false} />
            <div>
              <MapLink href={reception.mapUrl} label={reception.mapLabel} place={reception.venue} />
            </div>
          </div>
        </article>
      </Reveal>
    </section>
  );
}

function EventHeader({ label, venue, where, bordered = true }: { label: string; venue: string; where: string; bordered?: boolean }) {
  return (
    <header className={`flex flex-col gap-2 ${bordered ? "border-b border-outline-variant/40 pb-5" : ""}`}>
      <Kicker>{label}</Kicker>
      <h3 className="font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">{venue}</h3>
      <p className="font-body text-body-md text-on-surface-variant">{where}</p>
    </header>
  );
}

function MapLink({ href, label, place }: { href: string; label: string; place: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex w-full items-center justify-center gap-2.5 rounded-sm bg-primary px-7 py-3.5 font-label text-label-lg uppercase tracking-wider text-on-primary transition-colors duration-200 ease-out hover:bg-on-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary sm:w-auto"
    >
      <PinIcon className="h-[18px] w-[18px]" />
      {label}
      <span className="sr-only"> to {place} (opens Google Maps in a new tab)</span>
    </a>
  );
}
