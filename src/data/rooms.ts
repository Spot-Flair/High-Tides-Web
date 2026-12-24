import type { StaticImageData } from "next/image";
import { roomClassic, roomClassicWide, roomDeluxe, roomFamily, roomJunior, swing, terrace } from "@/assets/images";

export type Room = {
  slug: string; name: string; price: number; guests: number; beds: number; area: number; areaFt?: number;
  description: string; image: StaticImageData; wideImage?: StaticImageData; gallery: StaticImageData[];
  /** "sidebar": sticky details card. "hero": full-width photo with a booking card. */
  layout: "sidebar" | "hero"; anchor: string;
};

export const rooms: Room[] = [
  { slug: "family-room", name: "Family Room", price: 249, guests: 6, beds: 3, area: 60, layout: "sidebar", anchor: "family", image: roomFamily, gallery: [roomFamily, terrace, roomClassic, roomDeluxe], description: "Designed for families, with ample space and thoughtful features for everyone." },
  { slug: "deluxe-room", name: "Deluxe Room", price: 199, guests: 4, beds: 1, area: 40, layout: "hero", anchor: "deluxe", image: roomDeluxe, gallery: [swing, roomDeluxe, terrace, roomFamily], description: "Spacious and stylish, offering a touch of luxury for a more indulgent stay." },
  { slug: "classic-room", name: "Classic Room", price: 149, guests: 2, beds: 1, area: 25, areaFt: 290, layout: "hero", anchor: "classic", image: roomClassic, wideImage: roomClassicWide, gallery: [terrace, roomClassic, swing, roomFamily], description: "Cozy and comfortable, perfect for solo travelers or couples seeking essentials." },
  { slug: "junior-suite", name: "Junior Suite", price: 299, guests: 8, beds: 2, area: 90, layout: "hero", anchor: "suites", image: roomJunior, gallery: [roomJunior, terrace, roomDeluxe, swing], description: "Luxurious and expansive, ideal for guests who desire extra space and elegance." },
];

export const getRoom = (slug: string) => rooms.find((room) => room.slug === slug);
export const formatPrice = (value: number) => `$${value.toFixed(2)}`;
export const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

const bySlug = (...slugs: string[]) => slugs.map((slug) => rooms.find((room) => room.slug === slug)!);
export const homeRooms = bySlug("junior-suite", "classic-room", "deluxe-room", "family-room");
export const bookingRooms = bySlug("junior-suite", "classic-room", "deluxe-room", "family-room");
