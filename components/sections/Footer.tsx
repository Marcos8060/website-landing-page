import { site } from "@/content/site";
import { MonogramDiamond } from "@/components/ui/Ornaments";

export function Footer() {
  return (
    <footer className="border-t border-outline-variant/30 bg-surface px-gutter-lg py-section-sm text-center md:py-section-lg">
      <div className="mx-auto flex max-w-xl flex-col items-center gap-6">
        <p className="font-display text-headline-md italic text-balance text-on-surface md:text-headline-lg">
          {site.footer.thanks}
        </p>
        <div className="relative inline-flex h-28 w-28 items-center justify-center" role="img" aria-label="Roselyda and Marcos monogram">
          <MonogramDiamond />
          <span className="font-script text-script-md text-primary" aria-hidden="true">
            {site.couple.monogram}
          </span>
        </div>
        <span className="font-label text-label-md uppercase tracking-widest text-gold-text">{site.footer.hashtag}</span>
      </div>
    </footer>
  );
}
