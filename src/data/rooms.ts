import type { StaticImageData } from "next/image";
import {
  kingBath, kingBed, kingCanopy, kingRoom, queenBath, queenBed, queenMirror, superiorBath, superiorBeds, superiorCorner, twinBath, twinBeds, twinMirror, twinRoom,
} from "@/assets/images";

export type Room = {
  slug: string; name: string; guests: number; beds: number; bedType: string; area: number;
  /** Nightly rate in LKR before taxes, as listed on Booking.com for 7-8 January 2027. */
  price: number;
  /** Room id on Booking.com, used to open the listing at this room. */
  bookingId: string;
  description: string; details: [string, string]; image: StaticImageData; gallery: StaticImageData[];
  /** "sidebar": sticky details card. "hero": full-width photo with a booking card. */
  layout: "sidebar" | "hero"; anchor: string;
};

export const rooms: Room[] = [
  {
    slug: "deluxe-twin-room", name: "Deluxe Twin Room", price: 27660, guests: 2, beds: 2, bedType: "2 single beds", area: 35, bookingId: "1788029403", layout: "sidebar", anchor: "twin",
    image: twinBeds, gallery: [twinBeds, twinRoom, twinMirror, twinBath],
    description: "Two single beds in a bright 35 m² room, a good fit for friends on a surf trip.",
    details: [
      "The Deluxe Twin Room has two single beds, air conditioning and a wardrobe, with rattan furniture and woven rugs throughout. At 35 m² there is space for two travellers and their bags.",
      "The private bathroom has a shower, a toilet and fresh towels. WiFi is free in the room, and the shared terrace and pantry are open to you during your stay.",
    ],
  },
  {
    slug: "deluxe-king-room", name: "Deluxe King Room", price: 24660, guests: 2, beds: 1, bedType: "1 king bed", area: 35, bookingId: "1788029401", layout: "hero", anchor: "king",
    image: kingBed, gallery: [kingRoom, kingCanopy, kingBed, kingBath],
    description: "A king-size four-poster bed, 35 m² of space and your own bathroom.",
    details: [
      "The Deluxe King Room is a 35 m² double with a king-size four-poster bed, air conditioning and a wardrobe. Rattan furniture and woven lamps give it the same coastal style as the rest of the house.",
      "There are two Deluxe King Rooms, so details differ slightly between them. Both have a private bathroom with a shower, a toilet and towels, plus free WiFi.",
    ],
  },
  {
    slug: "standard-queen-room", name: "Standard Queen Room", price: 21661, guests: 2, beds: 1, bedType: "1 queen bed", area: 30, bookingId: "1788029405", layout: "hero", anchor: "standard",
    image: queenBed, gallery: [queenBed, queenMirror, queenBath],
    description: "Our 30 m² double with a queen bed, air conditioning and a private bathroom.",
    details: [
      "The Standard Queen Room is a 30 m² double with one queen bed, air conditioning and a wardrobe. It is the simplest way to stay at High Tides, for one or two people.",
      "It has its own bathroom with a shower, a toilet and towels, plus free WiFi. The shared terrace and pantry are just outside your door.",
    ],
  },
  {
    slug: "superior-double-room", name: "Superior Double Room", price: 24660, guests: 2, beds: 2, bedType: "2 single beds", area: 35, bookingId: "1788029406", layout: "hero", anchor: "superior",
    image: superiorBeds, gallery: [superiorBeds, superiorCorner, superiorBath],
    description: "A 35 m² room with two single beds, air conditioning and a private bathroom.",
    details: [
      "The Superior Double Room measures 35 m² and is set up with two single beds, air conditioning and a wardrobe. A full-length rattan mirror and open shelves leave room to unpack.",
      "Its private bathroom has a shower, a toilet and towels, and WiFi is free in the room.",
    ],
  },
];

export const getRoom = (slug: string) => rooms.find((room) => room.slug === slug);
export const formatPrice = (value: number) => `LKR ${value.toLocaleString("en-US")}`;
export const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

const bySlug = (...slugs: string[]) => slugs.map((slug) => rooms.find((room) => room.slug === slug)!);
export const homeRooms = bySlug("superior-double-room", "standard-queen-room", "deluxe-king-room", "deluxe-twin-room");
export const bookingRooms = homeRooms;
