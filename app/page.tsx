import { Hero } from "@/components/sections/Hero";
import { Scripture } from "@/components/sections/Scripture";
import { Story } from "@/components/sections/Story";
import { Couple } from "@/components/sections/Couple";
import { Moments } from "@/components/sections/Moments";
import { Proposal } from "@/components/sections/Proposal";
import { Faithfulness } from "@/components/sections/Faithfulness";
import { TheDay } from "@/components/sections/TheDay";
import { GiftWishes } from "@/components/sections/GiftWishes";
import { Gallery } from "@/components/sections/Gallery";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <main>
        <Scripture />
        <Story />
        <Couple />
        <Moments />
        <Proposal />
        <Faithfulness />
        <TheDay />
        <GiftWishes />
        <Gallery />
      </main>
      <Footer />
    </>
  );
}
