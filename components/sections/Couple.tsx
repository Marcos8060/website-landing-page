import { couple, coupleIntro, type Person } from "@/content/couple";
import { ArchFrame } from "@/components/ui/ArchFrame";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { Kicker, SectionHeading } from "@/components/ui/SectionHeading";

export function Couple() {
  return (
    <section id="couple" className="bg-surface px-gutter-lg py-section-sm md:py-section-lg">
      <Reveal className="mx-auto max-w-5xl">
        <SectionHeading {...coupleIntro} className="mb-16 max-w-xl" />
        <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-2 md:gap-16">
          <PersonCard person={couple[0]} />
          <PersonCard person={couple[1]} className="md:mt-12" />
        </div>
      </Reveal>
    </section>
  );
}

function PersonCard({ person, className = "" }: { person: Person; className?: string }) {
  return (
    <article className={`flex flex-col items-center gap-5 text-center ${className}`}>
      <ArchFrame className="w-full max-w-sm" pad="lg" tone="low">
        <Photo
          name={person.photo.name}
          alt={person.photo.alt}
          position={person.photo.position}
          zoom={person.photo.zoom}
          sizes="(min-width: 768px) 640px, 100vw"
        />
      </ArchFrame>
      <div className="mt-1 flex flex-col items-center gap-1.5">
        <h3 className="font-display text-headline-lg-mobile text-on-surface md:text-headline-lg">
          {person.name}
          {person.nickname && (
            <>
              {" "}
              <span className="font-script text-script-md font-normal text-tertiary">&ldquo;{person.nickname}&rdquo;</span>
            </>
          )}
        </h3>
        <Kicker>{person.occupation}</Kicker>
      </div>
      <p className="max-w-xs font-body text-body-md text-pretty text-on-surface-variant">{person.bio}</p>
    </article>
  );
}
