import { site } from "@/data/site";

/** Keyless Google Maps embed. The iframe only loads when it nears the viewport. */
export default function MapEmbed({ title, zoom = 15 }: { title: string; zoom?: number }) {
  return (
    <iframe
      title={title}
      src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&z=${zoom}&output=embed`}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      style={{ display: "block", width: "100%", height: "100%", border: 0, background: "#e5e3df" }}
    />
  );
}
