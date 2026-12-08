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
  photo: {
    name: "faithfulness",
    alt: "Black and white close-up of Rozzy’s hand, engagement ring on her finger, resting over Marcos’s heart as they both smile",
    position: "45% 45%",
  } satisfies Photo,
};

export const theDay = {
  kicker: "Join Us",
  title: "The Wedding Day",
  date: "Sunday · 20 December 2026",
  dressCode: { label: "Dress Code:", value: "Formal · Navy Blue, Beige & Burgundy" },
  mapLabel: "Get Directions",
  venues: [
    {
      label: "The Ceremony",
      venue: "Mwangaza SDA Church",
      where: "Komarock, Nairobi",
      note: "10:00 AM EAT", // TODO: confirm (also update site.weddingDateISO)
      mapUrl: "https://www.google.com/maps/dir/?api=1&destination=Seventh+Day+Adventist+Mwangaza&destination_place_id=ChIJ6xNvcngVLxgR7ogRPEksV00",
    },
    {
      label: "The Reception",
      venue: "SOS Technical Training Institute",
      where: "Buruburu, Nairobi",
      note: "Follows Ceremony",
      mapUrl: "https://www.google.com/maps/dir/?api=1&destination=SOS+Technical+Training+Institute&destination_place_id=ChIJraP_QfATLxgRGOy1pdcs3uQ",
    },
  ],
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
  { name: "gallery-09", aspect: "3/4", position: "50% 30%", alt: "Marcos seated on a garden ledge with Rozzy standing beside him, her arm around his shoulders" },
  { name: "gallery-10", aspect: "4/5", position: "50% 45%", alt: "Marcos in a striped sweater and Rozzy in a pink gown standing arm in arm in front of a hedge outside a family home" },
  { name: "gallery-27", aspect: "3/4", position: "50% 35%", alt: "Rozzy in a plum dress and Marcos in a grey suit with a matching plum tie, smiling arm in arm on a sunny lawn" },
  { name: "gallery-14", aspect: "3/4", position: "50% 45%", alt: "Rozzy holding her bouquet beside Marcos on a sofa by a window over the city lights, on the night of the proposal" },
  { name: "gallery-12", aspect: "4/3", position: "50% 50%", alt: "Rozzy and Marcos taking a selfie in front of the Camellia Gardens sign" },
  { name: "gallery-26", aspect: "4/3", position: "50% 50%", alt: "Rozzy and Marcos smiling in a selfie outside a shopping mall on a bright day" },
  { name: "gallery-13", aspect: "4/5", position: "50% 40%", alt: "Rozzy hugging a bouquet of pink roses as Marcos stands close beside her in the restaurant" },
  { name: "gallery-16", aspect: "3/4", position: "50% 55%", alt: "Rozzy posing with her hands on her hips at the roadside, green tea fields stretching behind her" },
  { name: "gallery-28", aspect: "4/5", position: "50% 55%", alt: "Rozzy seated on a wooden chair in a white floral dress with Marcos standing behind her on a lawn at dusk" },
  { name: "gallery-18", aspect: "2/3", position: "50% 60%", alt: "Rozzy in a burgundy ruffled gown standing on a sunny lawn in front of a brick building" },
  { name: "gallery-19", aspect: "4/3", position: "50% 50%", alt: "Rozzy and Marcos smiling in a selfie, Marcos in a pink shirt and tie" },
  { name: "gallery-17", aspect: "3/4", position: "50% 40%", alt: "Rozzy in a red dress with sheer sleeves, hand on her hip, smiling on a garden lawn" },
  { name: "gallery-20", aspect: "4/5", position: "50% 45%", alt: "Marcos and Rozzy standing arm in arm on a wide green lawn at golden hour" },
  { name: "gallery-24", aspect: "3/4", position: "50% 45%", alt: "Rozzy in her Master Guide uniform, posing with a playful smile in the afternoon sun" },
  { name: "gallery-22", aspect: "4/3", position: "28% 50%", alt: "Rozzy and Marcos smiling at a café table by a window overlooking a busy city street" },
  { name: "gallery-25", aspect: "4/5", position: "50% 35%", alt: "Rozzy in a white top, hand on her hip, smiling on a sunny lawn" },
  { name: "gallery-21", aspect: "2/3", position: "50% 50%", alt: "Rozzy in a red dress smiling in the foreground while Marcos watches from further down the garden path" },
  { name: "gallery-23", aspect: "4/5", position: "50% 30%", alt: "Close-up selfie of Rozzy beaming in her Master Guide uniform and yellow scarf" },
];
