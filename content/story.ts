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
    body: "Fresh out of campus and crashing at a friend’s place in Kayole, Marcos chose Mwangaza SDA for the most spiritual of reasons: it was the closest church. Then, among the Ambassadors club, he noticed her. Calm. Graceful. Quietly decent in a way that made him sit up straight. But she was still young, and he was still jobless, so he made the wisest decision of his life: wait. Step one, get the job, Marcos. Step two, the girl.",
    photo: {
      name: "story-01",
      alt: "Rozzy smiling in her Master Guide uniform, yellow scarf and campaign hat, at a church youth camp",
      position: "50% 40%",
    },
  },
  {
    title: "The Archives Encounter",
    side: "right",
    body: "Two years later. A Monday, 7:30 a.m., near Archives, with Nairobi in full rush-hour mode. And there she was, hurrying to work. He knew her instantly. She had absolutely no idea who he was. He weighed his options: walk up to a total stranger before 8 a.m. on a Monday with “Hi, you don’t know me, but…”? That’s how you end up reported. So, with heroic restraint, he let her walk by. Again.",
    photo: {
      name: "story-02",
      alt: "Rozzy in a fitted white dress, hand on her hip, smiling on a paved street in town",
      position: "50% 45%",
    },
  },
  {
    title: "The Call That Changed Everything",
    side: "left",
    body: "Another year slipped by. He moved to Ngong, and the Sabbath sightings dropped to a grand total of zero. Enough was enough. Armed with fresh courage and her number from a mutual friend, he dialled. It rang… and rang… nothing. (Painful.) Then his phone lit up: she was calling back. To this day, it ranks among the best moments of his life. And true to form, Marcos skipped the small talk and went straight to the point: would she go out with him?",
    photo: {
      name: "story-03",
      alt: "Rozzy in a blue print dress and Marcos in a striped shirt standing together in a warmly lit restaurant",
      position: "50% 55%",
    },
  },
  {
    title: "BigSquare, CBD",
    side: "right",
    body: "Their first date, at BigSquare in the heart of the CBD. Good food, easy laughter, and the beginning of something neither of them could quite put into words. Now, for the record, Rozzy needed a lot of convincing. But Marcos is a fast-talking Luo man, and that evening, somewhere, his ancestors were very proud.",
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
    body: "As the feelings grew, Marcos wanted to do this the right way. Before things went any further, he asked Rozzy to tell her mum about them. Mum agreed to meet him, and he walked out with her blessing. Next came the bigger mission: Dad. Backed by two loyal friends (every great mission needs a squad), he went to meet him. It went beautifully. And just like that, two families became one big circle of support.",
    photo: {
      name: "story-05",
      alt: "Rozzy in a floral dress and Marcos in a checked shirt smiling together at an outdoor gathering on a sunny afternoon",
      position: "60% 40%",
    },
  },
  {
    title: "The Proposal",
    side: "right",
    body: "One evening after work, Rozzy walked into what she believed was an ordinary dinner. It was not. The table had been booked a week earlier. A violinist was mid-song. A “random” photographer just happened to be there. Then the staff marched out cheering with a cake, and her Luo man went down on one knee. Shocked, confused and completely surprised, she said yes. Naturally. As Marcos loves to tell his friends: “Why court a lady who’ll say no when you propose?”",
    photo: {
      name: "story-06",
      alt: "Marcos in a leather jacket holding Rozzy in a long embrace on the night of the proposal, her ring visible on her hand",
      position: "50% 40%",
    },
  },
  {
    title: "Nyombo & Forever",
    side: "left",
    body: "Then came the nyombo, and our friends and family didn’t just show up; they showed up in the most spectacular way. Now the story comes full circle. On 20 December 2026, back at Mwangaza, the very church where one quiet glance started it all, we say forever.",
    photo: {
      name: "story-07",
      alt: "Rozzy and Marcos walking hand in hand down a stepping-stone path in matching Luo-print outfits",
      position: "50% 50%",
    },
  },
];
