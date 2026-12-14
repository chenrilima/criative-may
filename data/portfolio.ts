import generatedPhotos from "./portfolio.generated.json";

export const categories = ["Cenários", "Lembrancinhas", "Personalizados", "Toppers", "Amigurumis"] as const;

export type Photo = Omit<(typeof generatedPhotos)[number], "type"> & { type: "photo" };
const photos: Photo[] = generatedPhotos.map((photo) => ({ ...photo, type: "photo" }));
export type Video = {
  id: string;
  type: "video";
  src: string;
  poster: string;
  captions?: string;
  width: number;
  height: number;
  alt: string;
  category: (typeof categories)[number];
  work: string | null;
  order: number | null;
};

export type PortfolioItem = Photo | Video;
const videos: Video[] = [];
const media: PortfolioItem[] = [...photos, ...videos];
const featured = media.filter((item) => item.order !== null)
  .sort((a, b) => Number(a.order) - Number(b.order));
const remaining = media.filter((item) => item.order === null);
const queues = categories.map((category) => remaining.filter((item) => item.category === category));

export const portfolioItems: PortfolioItem[] = [
  ...featured,
  ...Array.from({ length: Math.max(...queues.map((queue) => queue.length)) }, (_, index) =>
    queues.flatMap((queue) => queue[index] ? [queue[index]] : []),
  ).flat(),
];

export const heroPhotos = featured.filter((item) => item.type === "photo").slice(0, 3);
