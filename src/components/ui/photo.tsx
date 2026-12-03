import Image from "next/image";
import { ImageIcon } from "lucide-react";
import type { Photo as PhotoData } from "@/data/photos";
import { cn } from "@/lib/cn";

/** A licensed photo with its credit, or a quiet branded placeholder when none is set yet. */
export function Photo({
  photo,
  className,
  priority,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  onDark,
  style,
}: {
  photo: PhotoData;
  style?: React.CSSProperties;
  className?: string;
  priority?: boolean;
  sizes?: string;
  onDark?: boolean;
}) {
  if (!photo.src) {
    return (
      <div
        role="img"
        aria-label={`Photo placeholder: ${photo.alt}`}
        style={style}
        className={cn(
          "grid place-items-center rounded-panel border border-dashed",
          onDark ? "border-white/25 bg-navy-900 text-white/50" : "border-line-strong bg-mist text-muted",
          className,
        )}
      >
        <span className="flex flex-col items-center gap-2 px-6 text-center text-[14px]">
          <ImageIcon aria-hidden className="size-6" />
          {photo.alt}
        </span>
      </div>
    );
  }
  return (
    <figure style={style} className={cn("relative overflow-hidden rounded-panel", className)}>
      <Image
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        priority={priority}
        sizes={sizes}
        quality={90}
        // Small originals are served untouched: re-compressing them only loses detail
        unoptimized={photo.width <= 1200}
        className="h-full w-full object-cover"
      />
      {photo.credit && (
        <figcaption className="absolute bottom-0 right-0 rounded-tl-md bg-black/60 px-2 py-0.5 text-[11px] text-white/90">
          {photo.sourceUrl ? (
            <a href={photo.sourceUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
              Photo: {photo.credit}
              {photo.license ? `, ${photo.license}` : ""}
            </a>
          ) : (
            <>
              Photo: {photo.credit}
              {photo.license ? `, ${photo.license}` : ""}
            </>
          )}
        </figcaption>
      )}
    </figure>
  );
}
