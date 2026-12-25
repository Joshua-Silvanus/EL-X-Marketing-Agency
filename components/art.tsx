import { useId } from "react";
import type { ArtVariant } from "@/content/projects";

// Brand artwork: bundles of fine gold lines, drawn in code so there is nothing to download.
// The "cross" variant is the X in EL-X and appears in the hero, favicon and logo.
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

export function Art({ variant = "cross", draw = false }: { variant?: ArtVariant; draw?: boolean }) {
  const id = `g${useId().replace(/\W/g, "")}`;
  const stroke = `url(#${id})`;
  return (
    <svg className={draw ? "art draw" : "art"} viewBox="0 0 800 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="800" y2="700">
          <stop offset="0" stopColor="#7a5a1c" />
          <stop offset="0.3" stopColor="#ecd08a" />
          <stop offset="0.5" stopColor="#a57d30" />
          <stop offset="0.72" stopColor="#f6e6b8" />
          <stop offset="1" stopColor="#8a6726" />
        </linearGradient>
      </defs>
      <g stroke={stroke}>{shapes[variant]()}</g>
    </svg>
  );
}

const shapes: Record<ArtVariant, () => React.ReactNode> = {
  cross: () => {
    const lines = (from: number, to: number) =>
      range(30).map((i) => (
        <line key={i} pathLength={1} style={{ "--i": i } as React.CSSProperties} x1={from + i * 7} y1={40} x2={to + i * 7} y2={760} />
      ));
    return (
      <>
        <g className="drift-a">{lines(60, 530)}</g>
        <g className="drift-b">{lines(530, 60)}</g>
      </>
    );
  },
  rings: () => range(26).map((i) => <circle key={i} cx={400 + (i % 2 ? 90 : -90)} cy={400} r={40 + i * 12} />),
  columns: () => range(46).map((i) => <line key={i} x1={60 + i * 15} x2={60 + i * 15} y1={400 - 40 - ((i * 53) % 23) * 13} y2={400 + 40 + ((i * 31) % 19) * 13} />),
  waves: () => range(34).map((i) => <path key={i} d={`M-20 ${150 + i * 15} C 200 ${20 + i * 22}, 420 ${380 + i * 6}, 560 ${230 + i * 12} S 760 ${80 + i * 20}, 840 ${200 + i * 14}`} />),
  fan: () => range(44).map((i) => <line key={i} x1={60} y1={700} x2={60 + Math.round(780 * Math.cos((i * Math.PI) / 88))} y2={700 - Math.round(780 * Math.sin((i * Math.PI) / 88))} />),
  steps: () => range(30).map((i) => <path key={i} d={`M${20 + i * 6} ${760 - i * 4} V${600 - i * 4} H${220 + i * 6} V${430 - i * 4} H${420 + i * 6} V${260 - i * 4} H${620 + i * 6} V${140 - i * 4}`} />),
};
