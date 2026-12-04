import { site } from "@/content/site";
import { Photo } from "@/components/ui/Photo";
import { ArrowDownIcon, HeroCorner } from "@/components/ui/Ornaments";
import { Countdown } from "./Countdown";

export function Hero() {
  const { couple, hero } = site;
  return (
    <header className="relative flex min-h-svh w-full flex-col justify-between overflow-hidden bg-charcoal text-on-primary">
      <Photo
        name={hero.photo.name}
        alt={hero.photo.alt}
        position={hero.photo.position}
        sizes="100vw"
        preload
      />
      {/* Warm editorial gradient for text contrast */}
      <div className="absolute inset-0 bg-linear-to-b from-charcoal/85 via-deep-wine/75 to-charcoal/95" aria-hidden="true" />

      <HeroCorner className="absolute top-6 left-6 hidden sm:block" />
      <HeroCorner flip className="absolute top-6 right-6 hidden sm:block" />

      {/* Masthead */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-gutter-lg pt-8">
        <span className="font-label text-label-sm uppercase tracking-widest sm:text-label-md">{site.location}</span>
        <span className="font-script text-script-md" aria-hidden="true">
          {couple.monogram}
        </span>
        <span className="font-label text-label-sm uppercase tabular-nums tracking-widest sm:text-label-md">{site.dateShort}</span>
      </div>

      {/* Title + countdown */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-5xl flex-col items-center gap-6 px-gutter-lg py-12 text-center">
        <p className="font-label text-label-md uppercase tracking-widest">{hero.kicker}</p>
        <h1 className="font-display text-display-xl-mobile leading-none text-balance sm:text-display-lg md:text-display-xl">
          {couple.bride}{" "}
          <span className="px-1 font-script text-script-lg-mobile font-normal text-secondary-container md:text-script-lg">&amp;</span>{" "}
          {couple.groom}
        </h1>
        <p className="max-w-xl font-display text-headline-sm italic text-pretty">{hero.tagline}</p>
        <Countdown dateISO={site.weddingDateISO} label="Countdown to 20 December 2026" />
      </div>

      {/* Scroll cue */}
      <div className="relative z-10 flex flex-col items-center gap-3 pb-8">
        <a
          href="#scripture"
          aria-label="Scroll to the story"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-secondary/60 transition-colors duration-200 ease-out hover:bg-secondary/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
        >
          <ArrowDownIcon className="h-5 w-5" />
        </a>
        <span className="font-label text-label-sm uppercase tracking-widest text-on-primary/80">{hero.scrollCue}</span>
      </div>
    </header>
  );
}
