import { chapters, storyIntro, type Chapter } from "@/content/story";
import { ArchFrame } from "@/components/ui/ArchFrame";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TimelineTrack } from "./TimelineLine";

export function Story() {
  return (
    <section
      id="our-story"
      className="border-y border-outline-variant/25 bg-surface-container-low/60 px-gutter-lg py-section-sm md:py-section-lg"
    >
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <SectionHeading {...storyIntro} className="mb-16" />
        </Reveal>

        <TimelineTrack>
          <ol className="flex flex-col gap-16 md:gap-24">
            {chapters.map((chapter, i) => (
              <li key={chapter.title}>
                <ChapterItem chapter={chapter} index={i} last={i === chapters.length - 1} />
              </li>
            ))}
          </ol>
        </TimelineTrack>
      </div>
    </section>
  );
}

function ChapterItem({ chapter, index, last }: { chapter: Chapter; index: number; last: boolean }) {
  const textLeft = chapter.side === "left";
  const number = String(index + 1).padStart(2, "0");

  return (
    <Reveal as="article" className="relative grid grid-cols-1 items-center gap-8 pl-12 md:grid-cols-12 md:gap-12 md:pl-0">
      {/* Timeline node */}
      <div
        className={`absolute top-2 left-4 z-10 -translate-x-1/2 rounded-full border-2 border-secondary md:top-1/2 md:left-1/2 md:-translate-y-1/2 ${
          last ? "h-3.5 w-3.5 bg-primary" : "h-3 w-3 bg-surface"
        }`}
        aria-hidden="true"
      />

      <div
        className={`flex flex-col gap-3 md:col-span-5 md:row-start-1 ${
          textLeft ? "md:col-start-1 md:text-right" : "md:col-start-8"
        }`}
      >
        <span className={`font-label text-label-md uppercase tracking-widest ${last ? "text-tertiary" : "text-gold-text"}`}>
          Chapter {number}
        </span>
        <h3 className="font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">{chapter.title}</h3>
        <p className="font-body text-body-md text-pretty text-on-surface-variant">{chapter.body}</p>
      </div>

      {chapter.photo && (
        <div className={`md:col-span-5 md:row-start-1 ${textLeft ? "md:col-start-8" : "md:col-start-1"}`}>
          <ArchFrame className={`mx-auto max-w-xs ${textLeft ? "md:mx-0" : "md:mr-0 md:ml-auto"}`}>
            <Photo
              name={chapter.photo.name}
              alt={chapter.photo.alt}
              position={chapter.photo.position}
              zoom={chapter.photo.zoom}
              sizes="(min-width: 768px) 320px, 80vw"
            />
          </ArchFrame>
        </div>
      )}
    </Reveal>
  );
}
