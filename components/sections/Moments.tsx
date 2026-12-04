import { moments, momentsIntro } from "@/content/moments";
import { Reveal } from "@/components/ui/Reveal";
import { Kicker, SectionHeading } from "@/components/ui/SectionHeading";

export function Moments() {
  return (
    <section
      id="moments"
      className="border-y border-outline-variant/25 bg-surface-container-low/60 px-gutter-lg py-section-sm md:py-section-lg"
    >
      <Reveal className="mx-auto max-w-6xl">
        <SectionHeading {...momentsIntro} className="mb-14 max-w-xl" />
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
          {moments.map((column) => (
            <div key={column.heading} className="flex flex-col gap-6">
              <h3 className="border-b border-outline-variant/40 pb-3 font-display text-headline-md italic text-primary">
                {column.heading}
              </h3>
              {column.items.map((text, i) => (
                <article
                  key={i}
                  className="flex flex-col gap-4 rounded-md border border-outline-variant/50 bg-surface-container-low p-6 sm:p-8"
                >
                  <header className="flex items-center justify-between gap-4">
                    <span className="font-display text-display-lg leading-none text-gold-text" aria-hidden="true">
                      &ldquo;
                    </span>
                    <Kicker>{`Moment ${String(i + 1).padStart(2, "0")}`}</Kicker>
                  </header>
                  <blockquote className="font-body text-body-md text-pretty text-on-surface">{text}</blockquote>
                </article>
              ))}
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
