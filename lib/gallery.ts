import type { GalleryShot } from "@/components/sections/gallery";
import type { Copy } from "@/lib/copy/en";

type ShotFile = keyof Copy["shots"];

export const INTERIORS: readonly ShotFile[] = ["living", "penthouse-evening", "bedroom", "bathroom", "wardrobe"];

/** From the bottom of the building to the top. */
export const AMENITIES: readonly ShotFile[] = ["spa", "gym", "pool-sunset", "restaurant", "roof-lounge"];

/** The pictures with their words, from `shots` in `lib/copy`. */
export const shotsOf = (files: readonly ShotFile[], words: Copy["shots"]): GalleryShot[] =>
  files.map((file) => ({ file, ...words[file] }));
