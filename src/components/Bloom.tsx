import { useId, type CSSProperties } from "react";

type Shape = { n: number; len: number; wid: number; layers?: number; tip?: "p" | "r"; center?: number; twist?: number };

const SHAPES: Record<string, Shape> = {
  daisy: { n: 14, len: 44, wid: 7, tip: "r", center: 9 },
  rose: { n: 5, len: 30, wid: 16, tip: "r", layers: 4, twist: 28, center: 3 },
  lily: { n: 6, len: 46, wid: 11, tip: "p", layers: 2, twist: 30, center: 3 },
  poppy: { n: 4, len: 38, wid: 26, tip: "r", layers: 2, twist: 45, center: 7 },
  iris: { n: 6, len: 42, wid: 16, tip: "r", layers: 2, twist: 60, center: 3 },
  sunflower: { n: 22, len: 44, wid: 7, tip: "p", layers: 2, twist: 8, center: 15 },
  fmn: { n: 5, len: 28, wid: 16, tip: "r", center: 5 },
  marigold: { n: 16, len: 38, wid: 11, tip: "r", layers: 3, twist: 11, center: 4 },
  laurel: { n: 8, len: 46, wid: 9, tip: "p", center: 2 },
  thistle: { n: 26, len: 40, wid: 3, tip: "p", layers: 2, twist: 7, center: 10 },
  hyacinth: { n: 6, len: 30, wid: 10, tip: "p", layers: 3, twist: 20, center: 2 },
  windflower: { n: 6, len: 42, wid: 19, tip: "r", center: 6 },
  orchid: { n: 5, len: 42, wid: 17, tip: "r", layers: 2, twist: 36, center: 4 },
  periwinkle: { n: 5, len: 40, wid: 15, tip: "p", layers: 2, twist: 36, center: 4 },
  cactus: { n: 18, len: 40, wid: 6, tip: "p", layers: 2, twist: 10, center: 8 },
};

function petal(L: number, W: number, tip: "p" | "r") {
  if (tip === "p")
    return `M0 0 C ${-W} ${-L * 0.35} ${-W * 0.7} ${-L * 0.8} 0 ${-L} C ${W * 0.7} ${-L * 0.8} ${W} ${-L * 0.35} 0 0Z`;
  return `M0 0 C ${-W * 1.1} ${-L * 0.15} ${-W * 1.25} ${-L * 0.95} 0 ${-L} C ${W * 1.25} ${-L * 0.95} ${W * 1.1} ${-L * 0.15} 0 0Z`;
}

type Props = { kind?: string; color?: string; size?: number | string; className?: string; style?: CSSProperties; float?: boolean; strength?: number };

/** Soft glowing, semi-transparent flower of light. Pure SVG, no residue. */
export function Bloom({ kind = "lily", color = "#c9a8ff", size = 120, className = "", style, float = false, strength = 1 }: Props) {
  const id = useId().replace(/:/g, "");
  const s = SHAPES[kind] ?? SHAPES.lily;
  const layers = s.layers ?? 1;
  const d = petal(s.len, s.wid, s.tip ?? "p");
  const petals = [];
  for (let l = 0; l < layers; l++) {
    const sc = 1 - l * 0.2;
    for (let i = 0; i < s.n; i++) {
      petals.push(
        <path key={`${l}-${i}`} d={d} transform={`rotate(${(i * 360) / s.n + l * (s.twist ?? 0)}) scale(${sc})`} fill={`url(#g${id})`} stroke={color} strokeOpacity={0.7 * strength} strokeWidth={0.5} />
      );
    }
  }
  return (
    <svg viewBox="-60 -60 120 120" width={size} height={size} className={(float ? "bloom-float " : "") + className} style={{ mixBlendMode: "screen", overflow: "visible", ...style }} aria-hidden>
      <defs>
        <radialGradient id={`g${id}`} cx="0" cy="0" r="50" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={color} stopOpacity={0.04 * strength} />
          <stop offset="1" stopColor={color} stopOpacity={0.42 * strength} />
        </radialGradient>
        <filter id={`f${id}`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1.6" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g filter={`url(#f${id})`}>
        {petals}
        <circle r={(s.center ?? 4) + 6} fill={color} opacity={0.12 * strength} />
        <circle r={s.center ?? 4} fill={color} opacity={0.55 * strength} />
        <circle r={Math.max(1.5, (s.center ?? 4) / 3)} fill="#fff" opacity={0.9 * strength} />
      </g>
    </svg>
  );
}
