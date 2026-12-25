import type { MetadataRoute } from "next";
import { rooms } from "@/data/rooms";
import { site } from "@/data/site";

const paths = ["", "/story", "/amenities", "/rooms", "/booking", "/experiences", "/packages", "/surf-and-stay", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...paths, ...rooms.map((room) => `/rooms/${room.slug}`)].map((path) => ({ url: `${site.url}${path}` }));
}
