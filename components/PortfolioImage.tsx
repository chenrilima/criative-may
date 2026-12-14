import type { Photo } from "@/data/portfolio";

export function PortfolioImage({ photo, sizes, priority = false }: {
  photo: Photo;
  sizes: string;
  priority?: boolean;
}) {
  // Prebuilt variants are served directly from the CDN, with no runtime image transformation.
  /* eslint-disable @next/next/no-img-element */
  return <img
    src={photo.variants[0].url}
    srcSet={photo.variants.map(({ url, width }) => `${url} ${width}w`).join(", ")}
    sizes={sizes}
    width={photo.width}
    height={photo.height}
    alt={photo.alt}
    loading={priority ? "eager" : "lazy"}
    fetchPriority={priority ? "high" : undefined}
    decoding={priority ? undefined : "async"}
  />;
}
