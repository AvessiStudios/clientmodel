export type ModelCategory =
  | "editorial"
  | "runway"
  | "commercial"
  | "beauty"
  | "lifestyle";

export type ModelImage = {
  id: string;
  src: string;
  alt: string;
  category: ModelCategory;
  orientation?: "portrait" | "landscape" | "square";
};

export type LatestProjectMedia = {
  type: "image" | "video";
  src: string;
  alt?: string;
  caption?: string;
};

export type LatestProject = {
  title: string;
  client?: string;
  date?: string;
  description: string;
  category: ModelCategory;
  media: LatestProjectMedia[];
};

export type CompCardData = {
  /** Preview image shown on the page */
  previewImage: { src: string; alt: string };
  /** URL to the file to download (e.g. PDF or image) */
  downloadUrl: string;
  /** Optional filename for the download (e.g. "Hajara-Eliyas-Comp-Card.pdf") */
  downloadFilename?: string;
};

export const model = {
  name: "Hajara Eliyas",
  role: "Fashion & Editorial Model",
  tagline: "Cinematic presence for modern fashion stories.",
  location: "Paris · London · Worldwide",
  quote:
    "A great image is a conversation between light, fabric, and movement.",
  bioShort:
    "Hajara Eliyas is a Paris-based model blending sharp editorial lines with fluid runway movement for fashion houses and forward-thinking brands.",
  bioLong: [
    "From intimate studio portraits to massive runway productions, Hajara moves seamlessly between worlds while keeping the focus on narrative and detail.",
    "With a background in contemporary dance and a strong editorial portfolio across Europe, Hajara understands how to translate direction, mood, and choreography into still and moving visuals.",
  ],
  stats: {
    height: "181 cm",
    chest: "92 cm",
    waist: "72 cm",
    hips: "90 cm",
    shoe: "43 EU",
    hair: "Dark Brown",
    eyes: "Hazel",
    age: "26",
    location: "Melbourne",
  },
  socials: {
    instagram: "https://instagram.com",
    tiktok: "https://tiktok.com",
    agency: "#",
  },
  images: [
    {
      id: "editorial-1",
      src: "/images/editorial-01.jpg",
      alt: "Moody editorial portrait with directional light",
      category: "editorial",
      orientation: "portrait",
    },
    {
      id: "editorial-2",
      src: "/images/editorial-02.jpg",
      alt: "High contrast studio editorial with sharp tailoring",
      category: "editorial",
      orientation: "portrait",
    },
    {
      id: "runway-1",
      src: "/images/runway-01.jpg",
      alt: "Runway walk during a night show",
      category: "runway",
      orientation: "landscape",
    },
    {
      id: "beauty-1",
      src: "/images/beauty-01.jpg",
      alt: "Close-up beauty shot with cinematic lighting",
      category: "beauty",
      orientation: "square",
    },
    {
      id: "lifestyle-1",
      src: "/images/lifestyle-01.jpg",
      alt: "Lifestyle image in city environment",
      category: "lifestyle",
      orientation: "landscape",
    },
    {
      id: "commercial-1",
      src: "/images/commercial-01.jpg",
      alt: "Commercial fashion campaign still",
      category: "commercial",
      orientation: "portrait",
    },
  ] as ModelImage[],
  latestProject: {
    title: "Editorial — Vogue Italia",
    client: "Vogue Italia",
    date: "2024",
    description:
      "A cinematic editorial exploring light and movement. Shot on location with a focus on sharp tailoring and fluid poses, blending high fashion with intimate portraiture.",
    category: "editorial",
    media: [
      { type: "image", src: "/images/TestnoBg4.png", alt: "Editorial portrait" },
      { type: "image", src: "/images/Testnobg3.png", alt: "Editorial detail" },
      { type: "image", src: "/images/Testnobg2.png", alt: "Editorial full look" },
      { type: "image", src: "/images/testnobg.png", alt: "Editorial close-up" },
    ],
  } as LatestProject,
  compCard: {
    previewImage: {
      src: "/images/TestnoBg4.png",
      alt: "Hajara Eliyas comp card",
    },
    downloadUrl: "/comp-card.pdf",
    downloadFilename: "Hajara-Eliyas-Comp-Card.pdf",
  } as CompCardData,
};

