import { faithfulness } from "@/content/sections";
import { ArchFrame } from "@/components/ui/ArchFrame";
import { BandCorner } from "@/components/ui/Ornaments";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";

export function Faithfulness() {
  return (
    <section
      id="faithfulness"
      className="relative overflow-hidden bg-primary px-gutter-lg py-section-sm text-center text-on-primary md:py-section-lg"
    >
      <BandCorner className="absolute top-6 left-6 hidden md:block" />
      <BandCorner flip className="absolute right-6 bottom-6 hidden md:block" />
      <Reveal className="mx-auto flex max-w-2xl flex-col items-center gap-6">
        <ArchFrame tone="wine" pad="md" className="mb-4 w-44 sm:w-52 md:w-56">
          <Photo {...faithfulness.photo} sizes="224px" />
        </ArchFrame>
        <span className="font-label text-label-md uppercase tracking-widest text-secondary">{faithfulness.kicker}</span>
        <h2 className="font-display text-display-md-mobile text-balance md:text-display-md">{faithfulness.title}</h2>
        <p className="font-body text-body-lg text-pretty text-on-primary/90">{faithfulness.body}</p>
      </Reveal>
    </section>
  );
}
