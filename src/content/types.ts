export type Img = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Block =
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "image"; image: Img; caption?: string }
  | { type: "imagePair"; images: [Img, Img]; caption?: string }
  | { type: "stats"; items: { label: string; value: string; note?: string }[] }
  | {
      type: "cards";
      columns?: 2 | 3 | 4;
      items: { eyebrow?: string; title: string; body?: string; points?: string[] }[];
    };

export type Section = { title: string; blocks: Block[] };

export type Project = {
  slug: string;
  company: string;
  year: string;
  category: string;
  title: string;
  /** One sentence for the home page card. */
  summary: string;
  /** The opening paragraph of the case study. */
  intro: string;
  facts: { label: string; value: string }[];
  cover: Img;
  hero: Img;
  sections: Section[];
  /** "featured" shows as a large card, "selected" as a regular card, "earlier" as a row. */
  tier: "featured" | "selected" | "earlier";
};
