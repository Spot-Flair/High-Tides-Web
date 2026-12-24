export const site = {
  name: "Paradise Hotel",
  title: "Paradise Hotel - Seaside serenity, island beauty",
  description: "Our exquisite hotel invites you to experience the perfect blend of relaxation and adventure in a breathtaking beauty.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  contact: { phone: "+ (123) 567 8901", email: "info@liquid.com", address: "24, Santorini, Greece" },
  footer: { address: "14th St, Santorini, Greece - Show on Google Maps", email: "hotel@liquid.com", phone: "+15 986 87 89" },
  dialog: { phone: "+1 22 236 7890", address: ["290 Maryam Springs 260,", "Courbevoie, Paris, France"] },
  mapQuery: "40.6163,-74.0385",
  social: {
    pinterest: "https://www.pinterest.com",
    facebook: "https://www.facebook.com",
    instagram: "https://www.instagram.com",
    x: "https://x.com",
    messenger: "https://www.messenger.com",
  },
} as const;

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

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
      { label: "Deluxe Room", href: "/rooms/deluxe-room" },
      { label: "Junior Suite", href: "/rooms/junior-suite" },
      { label: "Classic Room", href: "/rooms/classic-room" },
      { label: "Family Room", href: "/rooms/family-room" },
      { label: "Manage Bookings", href: "/booking" },
    ],
  },
  {
    label: "Our Hotel", href: "/experiences", match: ["/experiences", "/packages", "/event-detail"],
    children: [
      { label: "Experiences", href: "/experiences" },
      { label: "Resort", href: "/amenities#resort" },
      { label: "Event Detail", href: "/event-detail" },
      { label: "Packages", href: "/packages" },
    ],
  },
  { label: "Contact", href: "/contact", match: ["/contact"] },
];

export const footerLinks = [
  { label: "About us", href: "/story" },
  { label: "Contact", href: "/contact" },
  { label: "Press", href: "/story" },
  { label: "Our Rooms", href: "/rooms" },
  { label: "Services", href: "/amenities" },
];
