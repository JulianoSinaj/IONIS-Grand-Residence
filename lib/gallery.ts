import type { GalleryShot } from "@/components/sections/gallery";

type Shot = GalleryShot & { file: string };

export const INTERIORS: readonly Shot[] = [
  { file: "living", name: "Living room", place: "Morning", alt: "A cream living room with floor to ceiling glass opening to a terrace and the sea" },
  { file: "penthouse-evening", name: "Evening salon", place: "Dusk", alt: "A lit living room at dusk, its glass wall over the yachts in the marina" },
  { file: "bedroom", name: "Bedroom", place: "Corner aspect", alt: "A bedroom with glass on two sides looking over the city and the shore" },
  { file: "bathroom", name: "Bathroom", place: "Sea side", alt: "A freestanding bath before a wall of glass and the open sea" },
  { file: "wardrobe", name: "Dressing room", place: "Private", alt: "A walnut wardrobe with lit glass doors" },
];

export const AMENITIES: readonly Shot[] = [
  { file: "pool-sunset", name: "Infinity pool", place: "Sunset", alt: "The infinity pool at sunset, its curtained cabanas lit and the sea gone gold" },
  { file: "spa", name: "Spa", place: "Level −4", alt: "The walnut-panelled spa with its indoor pool and steam rooms" },
  { file: "gym", name: "Fitness", place: "Sea view", alt: "Treadmills facing a glass wall over the water" },
  { file: "restaurant", name: "Restaurant", place: "Over the marina", alt: "The dining room with tables along tall windows over the sea" },
  { file: "roof-lounge", name: "Roof lounge", place: "Open air", alt: "Sofas and tables on a planted roof terrace above the city" },
  { file: "lifts", name: "Lift lobby", place: "Residences", alt: "Three brushed steel lift doors set in walnut" },
  { file: "parking", name: "Parking", place: "Levels −1 to −3", alt: "A lit underground garage with marked bays" },
];
