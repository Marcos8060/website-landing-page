import type { PhotoName } from "@/lib/photos.generated";

export type Chapter = {
  title: string;
  body: string;
  /** Which side of the timeline the text sits on (desktop). */
  side: "left" | "right";
  /** Arched photo, shown on the opposite side. */
  photo?: { name: PhotoName; alt: string; position?: string; zoom?: number };
  // TODO: add chapter years if wanted (e.g. year: "2019") — the design shows "Chapter 0X" only.
};

export const storyIntro = {
  kicker: "How It Unfolded",
  title: "Our Story, in Seven Chapters",
  subtitle: "Seven small miracles, a few questionable detours, and one undeniable thread of grace.",
};

export const chapters: Chapter[] = [
  {
    title: "The First Glance",
    side: "left",
    body: "Fresh out of campus and crashing at a friend's place in Kayole, Marcos walked into Mwangaza SDA simply because it was the closest church. There he noticed a calm, graceful young lady in the Ambassadors club. He was drawn to her calmness and decency, but she was still young and he was still jobless, so he made the wisest decision of his life: wait. Get the job first, Marcos. Then the girl.",
    photo: {
      name: "story-01",
      alt: "Rozzy in a red dress smiling in the foreground while Marcos watches from further down the garden path",
      position: "50% 35%",
    },
  },
  {
    title: "The Archives Encounter",
    side: "right",
    body: "Two years later, on an ordinary Monday morning near Archives in town, there she was, rushing to work. He knew her. She had no idea who he was. Stopping a stranger at 7:30 a.m. on a Monday to say “Hi, you don't know me but…” seemed like a great way to get reported. So he let her walk by. Again.",
    photo: {
      name: "story-02",
      alt: "Rozzy and Marcos smiling at a café table by a window overlooking a busy city street",
      position: "28% 50%",
    },
  },
  {
    title: "The Call That Changed Everything",
    side: "left",
    body: "Another year, a move to Ngong and zero sabbath sightings later, he finally found his courage and got her number from a mutual friend. He called. She didn't pick. (Painful.) Then she called back, and that moment still ranks as one of the best of his life. True to form, he went straight to the point and asked her out.",
    photo: {
      name: "story-03",
      alt: "Rozzy in a blue print dress and Marcos in a striped shirt standing together in a warmly lit restaurant",
      position: "50% 55%",
    },
  },
  {
    title: "BigSquare, CBD",
    side: "right",
    body: "Their first date. Good food, easy laughter and the start of something neither could quite explain. For the record, Rozzy needed a lot of convincing. But as a fast-talking Luo man, Marcos did not disappoint his ancestors.",
    photo: {
      name: "story-04",
      alt: "Rozzy smiling across a restaurant table on an evening out",
      position: "50% 36%",
      zoom: 1.45,
    },
  },
  {
    title: "Doing It Right",
    side: "left",
    body: "As their feelings grew, Marcos asked Rozzy to tell her mum about them before things went any further. Mum agreed to meet him, and he left with her blessing. Then, backed by two loyal friends, he went to meet Dad. Everything went well, and the families became one big circle of support.",
    photo: {
      name: "story-05",
      alt: "Rozzy in a floral dress and Marcos in a checked shirt smiling together at an outdoor gathering on a sunny afternoon",
      position: "60% 40%",
    },
  },
  {
    title: "The Proposal",
    side: "right",
    body: "One evening after work, Rozzy walked into what she thought was an ordinary dinner. Reservations had been made a week earlier. A violinist was playing. A “random” photographer was waiting. Then the staff marched out cheering with a cake, and her Luo man went down on one knee. She was shocked, confused and completely surprised. And yes, she said yes. As Marcos tells his friends: “Why court a lady who'll say no when you propose?”",
    photo: {
      name: "story-06",
      alt: "Marcos in a leather jacket holding Rozzy in a long embrace on the night of the proposal, her ring visible on her hand",
      position: "50% 40%",
    },
  },
  {
    title: "Nyombo & Forever",
    side: "left",
    body: "Soon after came the nyombo, and our friends and family showed up in a very big way. Now, on 20 December 2026, back where it all began at Mwangaza, we say forever.",
    photo: {
      name: "story-07",
      alt: "Rozzy and Marcos walking hand in hand down a stepping-stone path in matching Luo-print outfits",
      position: "50% 50%",
    },
  },
];
