import type { ReactNode } from "react";

/** Line drawings use a 100-unit grid; interface glyphs use a 24-unit grid. */
const drawings = {
  cocktail: (
    <>
      <path d="M24 20h62L57 57q-3 3-6 0L22 20m9 11q8 5 14 1t13 0 14-1M54 60v31M35 95q19-11 38 0-19 7-38 0z" />
      <circle cx="21" cy="20" r="16" />
      <path d="M21 9v22M10 20h22M13 12l16 16M29 12 13 28M88 5 53 42" />
    </>
  ),
  beach: (
    <>
      <path d="M5 40Q15 8 40 6 68 4 86 23 74 23 66 32 53 28 42 34q-13-3-22 3-8-1-15 3zM40 6Q22 18 20 37M40 6q4 13 2 28M40 6q20 7 26 26M37 3l3 3" />
      <path d="M48 34l8 34M72 42h22L77 86Q50 80 32 66q18 4 26 2zM58 68q8 12 19 18M38 78l30 15 26-51M34 86l8-14M84 68l4 24" />
    </>
  ),
  mask: (
    <>
      <path d="M10 44Q8 12 40 6q8-1 14 9 4 6 14 8 14 4 15 21" />
      <path d="M12 46q0-14 34-14t36 14q3 22-18 23-7 0-10-7-7-9-14 0-4 7-11 7-18 0-17-23z" />
      <path d="M20 47q0-7 26-7t28 7q1 14-11 14-3 0-5-5-10-11-20 0-2 5-6 5-12 0-12-14zM33 45l-4 8m18-8-4 8m18-8-4 8" />
      <path d="M88 26v36q0 28-30 28h-8m46-64v36q0 36-38 36h-8M85 60h14v7H85zM88 26q4-4 8 0" />
      <circle cx="46" cy="94" r="6" /><circle cx="86" cy="15" r="5" /><circle cx="71" cy="6" r="2.5" />
    </>
  ),
  sail: (
    <>
      <path d="M57 7 20 53q18 1 37 6zM57 7l25 49-25-4zM49 17l8 2M34 36l23 2M27 45l30 4M57 5v68" />
      <circle cx="57" cy="4" r="2.5" fill="currentColor" />
      <path d="M4 66q42-7 92 11-46 9-92-11zM4 66q4 18 22 24 30 10 66 8 6-9 4-21M30 63l-8 9M75 70l-10 9" />
    </>
  ),
  compass: (
    <>
      <circle cx="50" cy="55" r="43" /><circle cx="50" cy="55" r="34" />
      <path d="M42 12V7q0-3 8-3t8 3v5M50 25v7M50 78v7M20 55h7M73 55h7M69 37 55 59 33 75l13-22z" />
    </>
  ),
  tent: (
    <>
      <path d="M4 47Q22 10 45 6 65 0 92 58 52 63 14 72zM4 47l10 25M14 72Q20 28 34 9M34 9q12 8 26 0" />
      <path d="M32 58Q32 24 50 24 66 26 77 54 54 55 32 58zM32 42l28-3 17 15M60 28v11M68 8l1-5m5 7 3-5m2 10 4-3" />
    </>
  ),
  pocketCompass: (
    <>
      <ellipse cx="60" cy="45" rx="37" ry="23" />
      <path d="M23 45v9q4 24 37 25t37-24V45" /><path d="M27 66q30 26 68 0" strokeWidth="6" />
      <circle cx="19" cy="18" r="13" /><path d="M31 26q-4-6 4-8 8-1 6 7M46 34l31 21M60 23v5M60 63v5M24 46l6-1M89 45h6M34 31l5 3M80 60l4 3M85 28l-5 3M69 11l1-5m6 7 3-6m3 9 5-3" />
      <circle cx="61" cy="45" r="3" fill="currentColor" />
    </>
  ),
} satisfies Record<string, ReactNode>;

const glyphs = {
  chevronDown: <path d="m6 9 6 6 6-6" />,
  chevronRight: <path d="m9 6 6 6-6 6" />,
  chevronLeft: <path d="m15 6-6 6 6 6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  close: <path d="m5 5 14 14M19 5 5 19" />,
  check: <path d="m4 13 5 5L20 6" />,
  calendar: <path d="M4 5h16v16H4zM4 10h16M8 2.5V5M16 2.5V5M8 14h.01M12 14h.01M16 14h.01M8 17.5h.01M12 17.5h.01M16 17.5h.01" />,
  calendarCheck: <path d="M4 5h16v16H4zM4 9h16M8 2.5V5M16 2.5V5m-7 9.5 2.2 2.2 4-4" />,
  person: <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM3.5 20.500v-1.500c0-6 17-6 17 0v1.5z" />,
  guest: <><circle cx="12" cy="12" r="10" /><circle cx="12" cy="9.5" r="3.5" /><path d="M5.5 19c1.5-5 11.5-5 13 0" /></>,
  bed: <path d="M20 14.5A8.5 8.5 0 1 1 10 4a7 7 0 0 0 10 10.500z" />,
  bedFrame: <path d="M3 5h18v14H3zM3 12h18M7 12V9h4v3M13 12V9h4v3" />,
  square: <path d="M4 4h16v16H4z" />,
  area: <g fill="currentColor"><circle cx="12" cy="6" r="2" /><circle cx="5" cy="17" r="2" /><circle cx="19" cy="17" r="2" /></g>,
  bath: <path d="M3 12h18v3a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5zM6 12V6a2.5 2.5 0 0 1 5 0" />,
  dollar: <path d="M16.5 7.500C15 5 8 5 8 8.500s8.5 3 8.5 7S9 19 7.5 16.500M12 3v18" />,
  phone: <path d="M5 3h4l2 5-2.5 2a13 13 0 0 0 5.5 5.500l2-2.5 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z" />,
  phoneChat: <path d="M3 3h3.500l2 5L6 10a15 15 0 0 0 7.5 7.800L16 15.500l5 2V21h-3A15 15 0 0 1 3 6zM13 3h8v6h-5l-2.5 2V9H13z" />,
  mail: <path d="M3 5h18v14H3zm0 1 9 7 9-7" />,
  at: <><circle cx="12" cy="12" r="3.8" /><path d="M15.8 8.2v5.3a2.7 2.7 0 0 0 5.4 0V12a9.2 9.2 0 1 0-3.6 7.3" /></>,
  locate: <><circle cx="12" cy="12" r="10" /><path d="m12 7-3.5 9 3.5-1.5 3.5 1.5z" fill="currentColor" /></>,
  pin: <><path d="M12 21.500S5 15 5 9.5a7 7 0 0 1 14 0c0 5.5-7 12-7 12z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  grid: <path d="M4 4h.01M12 4h.01M20 4h.01M4 12h.01M12 12h.01M20 12h.01M4 20h.01M12 20h.01M20 20h.01" strokeWidth="4" />,
  sort: <path d="M3 6h18M3 12h12M3 18h6" />,
  airbnb: <path d="M12 17.500c-2-2.500-3-4.300-3-5.900a3 3 0 0 1 6 0c0 1.600-1 3.400-3 5.900zm0 0c-1.700 2.200-3.300 3.500-5.200 3.500A4 4 0 0 1 3 15.600C4 13 8.300 4.600 9.300 3.900a4.300 4.300 0 0 1 5.400 0c1 .7 5.300 9.100 6.300 11.700a4 4 0 0 1-3.800 5.400c-1.900 0-3.500-1.300-5.200-3.500z" />,
  booking: <><rect x="1.5" y="1.5" width="21" height="21" rx="4" /><path d="M8 6.500v11h4a3 3 0 0 0 0-6H8h3.500a2.500 2.500 0 0 0 0-5zM17.300 17h.01" strokeWidth="2" /></>,
  agoda: <><circle cx="12" cy="12" r="10.5" /><path d="M9 9.300c1.500-1.700 5.800-1.600 5.800 1.400V16m0-3.300c-3.500-.4-6.300.200-6.300 2.100 0 2.200 4.800 2.100 6.300-.6" /></>,
  instagram: <><rect x="1.5" y="1.5" width="21" height="21" rx="6" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.500h.01" strokeWidth="2" /></>,
} satisfies Record<string, ReactNode>;

const solids = {
  star: <path d="m12 2 3 6.6 7.200.8-5.4 4.8 1.5 7.100L12 17.700l-6.3 3.6 1.5-7.100L1.8 9.4 9 8.600z" />,
  play: <path d="M7 4v16l13-8z" />,
  navigation: <path d="M12 3 5 20l7-3 7 3z" />,
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof drawings | keyof typeof glyphs | keyof typeof solids;

type IconProps = { name: IconName; size?: number; strokeWidth?: number; title?: string };

export default function Icon({ name, size = 24, strokeWidth, title }: IconProps) {
  const isDrawing = name in drawings;
  const isSolid = name in solids;
  const box = isDrawing ? 100 : 24;
  const shape = { ...drawings, ...glyphs, ...solids }[name];
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${box} ${box}`}
      fill={isSolid ? "currentColor" : "none"}
      stroke={isSolid ? "none" : "currentColor"}
      strokeWidth={strokeWidth ?? (isDrawing ? 3 : 1.5)}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      style={{ display: "block", flexShrink: 0 }}
    >
      {shape}
    </svg>
  );
}
