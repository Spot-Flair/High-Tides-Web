import { WORDMARK } from "./wordmark-path";

/** "HIGH tides." lettering from the logo, set on one line. */
export default function Wordmark({ title }: { title?: string }) {
  return (
    <svg viewBox={`0 0 ${WORDMARK.width} ${WORDMARK.height}`} fill="currentColor" fillRule="evenodd" role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true} style={{ display: "block", width: "100%", height: "auto" }}>
      <path d={WORDMARK.d} />
    </svg>
  );
}
