import type { PhotoName } from "@/lib/photos.generated";

type Photo = { name: PhotoName; alt: string; position?: string; zoom?: number };

export const proposal = {
  kicker: "The Proposal",
  titleLead: "She said yes",
  titleAccent: "(obviously).",
  body: "An ordinary dinner after work, a table booked a week in advance, a violinist mid-song, a “random” photographer, and a cake carried out by cheering staff. Then her Luo man went down on one knee, and the question took zero seconds to answer.",
  photos: {
    arch: {
      name: "proposal-02",
      alt: "Rozzy laughing as she holds up her ring hand and a bouquet of roses while a friend films on a phone",
      position: "62% 40%",
      zoom: 1.4,
    },
    wide: {
      name: "proposal-01",
      alt: "Marcos on one knee holding out the ring as Rozzy covers her surprise in the restaurant",
      position: "50% 72%",
    },
    square: {
      name: "proposal-03",
      alt: "Rozzy’s ring hand resting on Marcos’s cheek as she smiles behind him",
      position: "45% 45%",
    },
  } satisfies Record<string, Photo>,
};

export const faithfulness = {
  kicker: "Our Testimony",
  title: "He Has Been Faithful",
  body: "From a quiet glance across a church, to a missed chance in town, to a phone call that was returned, every step was in God’s hands long before it was in ours. We committed our plans to Him, and He established them. Proverbs 16:3 isn’t just our verse. It’s our story.",
};

export const theDay = {
  kicker: "Join Us",
  title: "The Wedding Day",
  eventLabel: "The Ceremony",
  venue: "Mwangaza SDA Church",
  where: "Komarock, Nairobi · Sunday, 20 December 2026",
  details: [
    { label: "Time", value: "10:00 AM EAT" }, // TODO: confirm (also update site.weddingDateISO)
    { label: "Dress Code", value: "Formal · Deep Wine, Gold & Earth Tones" }, // TODO: confirm
  ],
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Mwangaza+SDA+Church+Komarock+Nairobi",
  mapLabel: "Open Venue Map",
};

export const galleryIntro = {
  kicker: "Frames of Us",
  title: "The Gallery",
};

// `aspect` sets each tile's crop (gallery-01 is landscape) to give the masonry grid a varied rhythm. The lightbox always shows the full, uncropped photo.
export const gallery: (Photo & { aspect: string })[] = [
  { name: "gallery-01", aspect: "4/3", position: "50% 50%", alt: "Rozzy and Marcos taking a selfie on a road between green tea fields" },
  { name: "gallery-05", aspect: "3/4", position: "50% 50%", alt: "Rozzy gazing up at Marcos, her hand on his arm, on a garden lawn" },
  { name: "gallery-03", aspect: "1/1", position: "50% 30%", alt: "Black and white portrait of Rozzy resting her head on Marcos’s shoulder, eyes closed and smiling" },
  { name: "gallery-02", aspect: "2/3", position: "50% 50%", alt: "Rozzy under a row of garden pergolas as Marcos walks toward her" },
  { name: "gallery-06", aspect: "4/5", position: "50% 40%", alt: "Rozzy and Marcos embracing in traditional outfits, smiling at the camera" },
  { name: "gallery-04", aspect: "3/4", position: "50% 40%", alt: "Marcos leaning on a railing in a wine blazer while Rozzy smiles behind him" },
  { name: "gallery-07", aspect: "4/5", position: "50% 40%", alt: "Rozzy holding Marcos’s arm from behind, both smiling in a flower garden" },
  { name: "gallery-08", aspect: "2/3", position: "50% 50%", alt: "Close-up of Rozzy and Marcos holding hands, her engagement ring on the hand resting on his arm" },
];
