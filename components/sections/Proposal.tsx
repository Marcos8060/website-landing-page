import { proposal } from "@/content/sections";
import { ArchFrame } from "@/components/ui/ArchFrame";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { Kicker } from "@/components/ui/SectionHeading";

export function Proposal() {
  const { arch, wide, square } = proposal.photos;
  return (
    <section id="proposal" className="bg-surface px-gutter-lg py-section-sm md:py-section-lg">
      <Reveal className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <div className="flex flex-col gap-5 lg:col-span-5">
          <Kicker>{proposal.kicker}</Kicker>
          <h2 className="font-display text-display-lg-mobile text-balance text-on-surface md:text-display-lg">
            {proposal.titleLead} <span className="text-primary italic">{proposal.titleAccent}</span>
          </h2>
          <p className="font-body text-body-md text-pretty text-on-surface-variant">{proposal.body}</p>
        </div>

        {/* Asymmetric collage: arch + wide + small square */}
        <div className="grid grid-cols-12 items-end gap-3 sm:gap-4 lg:col-span-7">
          <ArchFrame className="col-span-5" pad="sm" tone="low">
            <Photo {...arch} sizes="(min-width: 1024px) 260px, 40vw" />
          </ArchFrame>
          <div className="col-span-7 flex flex-col gap-3 sm:gap-4">
            <ArchFrame shape="rect" aspect="4/3" pad="sm" tone="low">
              <Photo {...wide} sizes="(min-width: 1024px) 380px, 58vw" />
            </ArchFrame>
            <ArchFrame shape="rect" aspect="1/1" pad="sm" tone="low" className="ml-auto w-2/3">
              <Photo {...square} sizes="(min-width: 1024px) 260px, 40vw" />
            </ArchFrame>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
