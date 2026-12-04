import { site } from "@/content/site";
import { DiamondDivider } from "@/components/ui/Ornaments";
import { Reveal } from "@/components/ui/Reveal";

export function Scripture() {
  return (
    <section id="scripture" className="scroll-mt-0 bg-surface px-gutter-lg py-section-sm text-center md:py-section-lg">
      <Reveal className="mx-auto flex max-w-3xl flex-col items-center gap-8">
        <DiamondDivider />
        <blockquote className="flex flex-col items-center gap-4">
          <p className="font-display text-display-md-mobile leading-snug italic text-balance text-on-surface md:text-display-md">
            &ldquo;{site.scripture.text}&rdquo;
          </p>
          <footer className="font-label text-label-md uppercase tracking-widest text-gold-text">
            <cite className="not-italic">{site.scripture.reference}</cite>
          </footer>
        </blockquote>
        <DiamondDivider />
      </Reveal>
    </section>
  );
}
