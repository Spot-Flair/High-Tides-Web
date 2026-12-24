import { WORDMARKS } from "./wordmark-paths";

type Props = { variant?: keyof typeof WORDMARKS; color?: string; title?: string; style?: React.CSSProperties };

export default function Wordmark({ variant = "full", color = "currentColor", title, style }: Props) {
  const { width, d } = WORDMARKS[variant];
  return (
    <svg viewBox={`94 0 ${width - 94} 830`} fill={color} stroke={color} strokeWidth={variant === "full" ? 14 : 0} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true} style={{ display: "block", width: "100%", height: "auto", ...style }}>
      <path d={d} />
    </svg>
  );
}
