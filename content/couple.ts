import type { PhotoName } from "@/lib/photos.generated";

export type Person = {
  name: string;
  nickname?: string;
  fullName: string;
  occupation: string;
  bio: string;
  photo: { name: PhotoName; alt: string; position?: string; zoom?: number };
};

export const coupleIntro = {
  kicker: "The Bride & The Groom",
  title: "Meet the Couple",
};

export const couple: [Person, Person] = [
  {
    name: "Roselyda",
    nickname: "Rozzy",
    fullName: "Roselyda “Rozzy” Ayoo",
    occupation: "Procurement Officer",
    bio: "Professional negotiator. Which explains why it took Marcos so many words to close the deal.",
    photo: {
      name: "rozzy-portrait",
      alt: "Roselyda “Rozzy” Ayoo smiling warmly in a black cardigan, sunlit town softly blurred behind her",
      position: "50% 35%",
    },
  },
  {
    name: "Marcos",
    fullName: "Marcos Ochieng Otieno",
    occupation: "Software Engineer",
    bio: "Builds systems for a living. Spent three years building up the courage to say hi.",
    photo: {
      name: "marcos-portrait",
      alt: "Marcos Ochieng Otieno in a wine blazer, standing on a garden walkway",
      position: "50% 30%",
      zoom: 1.15,
    },
  },
];
