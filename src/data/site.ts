import type { ISODate } from "@/lib/dates";

const listing = "https://www.booking.com/hotel/lk/high-tides-guesthouse-weligama.en-gb.html";

export const site = {
  name: "High Tides Guesthouse",
  title: "High Tides Guesthouse Weligama - Your home by the ocean",
  tagline: "Your home by the ocean.",
  description: "Coastal rooms for surfers and beach lovers, just 50 m from Weligama Beach in Sri Lanka.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  contact: {
    phone: "+971 55 779 7868",
    /** No email is published for the guesthouse yet. Once set, the contact form sends to it instead of Instagram. */
    email: "",
    instagram: "@hightides.weligama",
    address: "18 Samaraweera Place, Weligama",
    addressLines: ["18 Samaraweera Place,", "81700 Weligama, Sri Lanka"],
  },
  /** Coordinates of the Google Maps listing. */
  mapQuery: "5.972958,80.4298478",
  mapUrl: "https://maps.app.goo.gl/FwZk2aCaLdTn7kQv6",
  links: {
    instagram: "https://www.instagram.com/hightides.weligama/",
    instagramChat: "https://ig.me/m/hightides.weligama",
    airbnb: "https://www.airbnb.ae/h/hightidesdeka",
    booking: listing,
    agoda: "https://www.agoda.com/high-tides-guesthouse-weligama/hotel/weligama-lk.html",
  },
} as const;

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

type StayRequest = { checkIn: ISODate; checkOut: ISODate; adults: number; rooms: number; roomId?: string };

/** The guesthouse's Booking.com page with the stay filled in, scrolled to the chosen room. */
export const bookingUrl = ({ checkIn, checkOut, adults, rooms, roomId }: StayRequest) => {
  const query = new URLSearchParams({ checkin: checkIn, checkout: checkOut, group_adults: String(adults), group_children: "0", no_rooms: String(rooms) });
  return `${listing}?${query}${roomId ? `#RD${roomId}` : ""}`;
};

export type NavItem = { label: string; href: string; match: string[]; children?: { label: string; href: string }[] };

export const navigation: NavItem[] = [
  { label: "Home", href: "/", match: ["/"] },
  { label: "Story", href: "/story", match: ["/story"] },
  { label: "Amenities", href: "/amenities", match: ["/amenities"] },
  {
    label: "Stay", href: "/rooms", match: ["/rooms"],
    children: [
      { label: "Rooms", href: "/rooms" },
      { label: "Accommodation", href: "/rooms#accommodation" },
      { label: "Deluxe King Room", href: "/rooms/deluxe-king-room" },
      { label: "Superior Double Room", href: "/rooms/superior-double-room" },
      { label: "Standard Queen Room", href: "/rooms/standard-queen-room" },
      { label: "Deluxe Twin Room", href: "/rooms/deluxe-twin-room" },
      { label: "Check Availability", href: "/booking" },
    ],
  },
  {
    label: "Weligama", href: "/experiences", match: ["/experiences", "/packages", "/surf-and-stay"],
    children: [
      { label: "Experiences", href: "/experiences" },
      { label: "The House", href: "/amenities#house" },
      { label: "Surf & Stay", href: "/surf-and-stay" },
      { label: "Packages", href: "/packages" },
    ],
  },
  { label: "Contact", href: "/contact", match: ["/contact"] },
];

export const footerLinks = [
  { label: "About us", href: "/story" },
  { label: "Contact", href: "/contact" },
  { label: "Surf & Stay", href: "/surf-and-stay" },
  { label: "Our Rooms", href: "/rooms" },
  { label: "Services", href: "/amenities" },
];
