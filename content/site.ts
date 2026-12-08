// Site-wide facts: names, date, venue, hero and footer copy.

export const site = {
  title: "Roselyda & Marcos — 20 · 12 · 2026",
  description:
    "Join us for the wedding of Roselyda & Marcos. 20 December 2026, Mwangaza SDA Church, Komarock, with the reception at SOS Technical Training Institute, Buruburu. A story only God could write.",

  couple: {
    groom: "Marcos",
    bride: "Roselyda",
    monogram: "R & M",
  },

  // Ceremony start (10:00 AM). The countdown counts down to this moment (Africa/Nairobi, UTC+3).
  weddingDateISO: "2026-12-20T10:00:00+03:00",
  dateShort: "20 · 12 · 2026",
  location: "Nairobi · Kenya",

  hero: {
    kicker: "The Wedding Of",
    tagline: "A story only God could write.",
    scrollCue: "Scroll Slowly",
    photo: {
      name: "hero",
      alt: "Rozy laughing with her arms outstretched as Marcos holds her from behind on a balcony",
      // Faces sit ~30% down the frame; keeps them in view on wide desktop crops.
      position: "50% 30%",
    },
  },

  scripture: {
    text: "Commit to the Lord whatever you do, and He will establish your plans.",
    reference: "Proverbs 16:3",
  },

  footer: {
    thanks: "Thank you for walking this journey with us",
    hashtag: "#RozyAndMarcos2026",
    credit: "Designed and Developed by Marcos",
  },
} as const;
