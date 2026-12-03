/**
 * Photos used on the site. Every photo must be one Premier Oracle owns or is licensed to use,
 * with its credit and licence recorded here. `src: null` renders a branded placeholder instead.
 * For licensed third-party photos (for example CC BY-SA from Wikimedia Commons), fill in
 * credit, license and sourceUrl so the credit shows on the photo.
 * Never use watermarked stock previews: assets/unlicensed/ holds one that must not be published.
 */
export type Photo = {
  src: string | null;
  alt: string;
  width: number;
  height: number;
  credit?: string;
  license?: string;
  sourceUrl?: string;
};

export const PHOTOS = {
  // Both photos supplied by the client (2026-12-03). Low resolution: replace with larger originals when available.
  heroPort: {
    src: "/photos/container-ship-at-sea.jpg",
    alt: "Container ship loaded with colourful containers sailing on open sea",
    width: 738,
    height: 402,
  },
  truckCorridor: {
    src: "/photos/container-ship-overhead.jpg",
    alt: "Container ship seen from above on open sea",
    width: 393,
    height: 508,
  },
} satisfies Record<string, Photo>;
