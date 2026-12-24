/** One wavelength of the site's wave edge: 76 x 13px, filled below the curve. */
const tile = (width: number, height: number) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height + 1}" viewBox="0 0 ${width} ${height + 1}"><path d="M0 0C${width / 4} 0 ${width / 4} ${height} ${width / 2} ${height}S${(width * 3) / 4} 0 ${width} 0V${height + 1}H0z"/></svg>`,
  )}")`;

export const WAVE = { width: 76, height: 12 };

/** Just the wavy strip, for a divider placed on the edge of a section. */
const strip = (width: number, height: number) => ({ maskImage: tile(width, height), maskRepeat: "repeat-x", maskPosition: "50% 0", maskSize: `${width}px ${height + 1}px` });

export const waveStripMask = strip(WAVE.width, WAVE.height);
export const rippleStripMask = strip(15, 4);

/** A whole block whose top edge is a wave. */
export const waveTopMask = {
  maskImage: `${tile(WAVE.width, WAVE.height)}, linear-gradient(#000 0 0)`,
  maskRepeat: "repeat-x, no-repeat",
  maskPosition: `50% 0, 0 ${WAVE.height}px`,
  maskSize: `${WAVE.width}px ${WAVE.height + 1}px, 100% 100%`,
} as const;
