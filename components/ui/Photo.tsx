import Image from "next/image";
import { photoMeta, type PhotoName } from "@/lib/photos.generated";

type Props = {
  name: PhotoName;
  alt: string;
  /** Responsive `sizes` hint; required so the browser picks the right variant. */
  sizes: string;
  className?: string;
  /** CSS object-position, e.g. "50% 30%". */
  position?: string;
  /** Preload in <head>: only for the above-the-fold hero. */
  preload?: boolean;
  /** Crop tighter than object-cover alone (e.g. 1.4), zooming around `position`. */
  zoom?: number;
};

/**
 * Fills its (positioned, sized) parent. Width/height of the box come from the parent,
 * typically via an aspect-ratio class, so there is no layout shift.
 */
export function Photo({ name, alt, sizes, className = "", position, preload, zoom }: Props) {
  const meta = photoMeta[name];
  return (
    <Image
      src={meta.src}
      alt={alt}
      fill
      sizes={sizes}
      placeholder="blur"
      blurDataURL={meta.blurDataURL}
      preload={preload}
      loading={preload ? "eager" : "lazy"}
      className={`object-cover ${className}`}
      style={{
        objectPosition: position,
        ...(zoom && { transform: `scale(${zoom})`, transformOrigin: position ?? "50% 50%" }),
      }}
    />
  );
}
