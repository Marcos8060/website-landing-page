import { theDay } from "@/content/sections";
import { PinIcon } from "@/components/ui/Ornaments";
import { Reveal } from "@/components/ui/Reveal";
import { Kicker, SectionHeading } from "@/components/ui/SectionHeading";

export function TheDay() {
  return (
    <section id="the-day" className="bg-surface px-gutter-lg py-section-sm md:py-section-lg">
      <Reveal className="mx-auto max-w-xl">
        <SectionHeading kicker={theDay.kicker} title={theDay.title} className="mb-10 gap-2" />

        <article className="flex flex-col gap-6 rounded-md border border-outline-variant bg-surface-container-low p-6 sm:p-8 md:p-10">
          <header className="flex flex-col gap-2 border-b border-outline-variant/40 pb-5">
            <Kicker>{theDay.eventLabel}</Kicker>
            <h3 className="font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">{theDay.venue}</h3>
            <p className="font-body text-body-md text-on-surface-variant">{theDay.where}</p>
          </header>

          <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {theDay.details.map((d) => (
              <div key={d.label}>
                <dt className="mb-1 block font-label text-label-md uppercase text-on-surface-variant">{d.label}</dt>
                <dd className="font-body text-body-md tabular-nums text-on-surface">{d.value}</dd>
              </div>
            ))}
          </dl>

          <div className="pt-2">
            <a
              href={theDay.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-sm bg-primary px-7 py-3.5 font-label text-label-lg uppercase tracking-wider text-on-primary transition-colors duration-200 ease-out hover:bg-on-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary sm:w-auto"
            >
              <PinIcon className="h-[18px] w-[18px]" />
              {theDay.mapLabel}
              <span className="sr-only"> (opens Google Maps in a new tab)</span>
            </a>
          </div>
        </article>
      </Reveal>
    </section>
  );
}
