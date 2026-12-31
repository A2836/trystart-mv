import { Easing } from "remotion";
import { girl, portrait, front, palm, star, blue, ink, paper } from "./Tianyi";
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const { sin, cos, floor } = Math;
const hash = (n: number) => {
  const v = sin(n * 13.2341) * 14457.912;
  return v - floor(v);
};
const ease = Easing.bezier(0.6, 0, 0.19, 1);
function Cell({ index, b }: { index: number; b: number }) {
  const n = (index + 240) % 12,
    negative = n < 3 || n === 7 || n === 8;
  const bg = negative
    ? "#3a485a"
    : b === 411
      ? "#c1e4f6"
      : b === 755
        ? "#daecf9"
        : "#e8e6da";
  const fg = negative ? paper : ink;
  return (
    <svg width={602} height={337} y={65} overflow="hidden">
      <rect width="602" height="337" fill={bg} />
      <circle
        cx={n % 2 ? 370 : 248}
        cy="148"
        r={115 + n * 5}
        fill={negative ? "#97b5e1" : "white"}
        opacity=".46"
      />
      <path
        d="M0 270L185 229L218 240L380 176L430 206L522 186L602 157V337H0Z"
        fill={fg}
        opacity=".11"
      />
      {[1, 4, 9].includes(n) ? (
        <g
          transform={
            n === 9
              ? "translate(-178 -103) scale(1.26)"
              : "translate(42 -26) scale(.86)"
          }
        >
          {portrait(243, 0.55, false)}
        </g>
      ) : n === 11 ? (
        <g transform="translate(-115 -5) scale(.66)">{front(1)}</g>
      ) : n === 6 ? (
        <g transform="translate(-60 -20) scale(.69)">{palm(negative)}</g>
      ) : n === 3 && b === 755 ? null : (
        <>
          <path d="M0 295H602" stroke={fg} />
          {girl(
            257 + 32 * sin(n),
            292,
            0.79,
            n * 0.38,
            fg,
            bg,
            n === 8 ? "run" : n % 3 === 0 ? "still" : "fly",
          )}
        </>
      )}
      {star(
        n === 6 ? 395 : 484,
        n === 6 ? 105 : 112 + 30 * cos(n),
        17,
        b === 195 || b === 481 ? fg : blue,
      )}
      <rect width="602" height="337" fill={`url(#fall${b})`} />
    </svg>
  );
}
export function Projector({ f, b, p }: { f: number; b: number; p: number }) {
  const reverse = b === 481 || b === 411;
  const cadence = b === 481 ? 8 : 6;
  const n = floor(f / cadence),
    phase = (f % cadence) / cadence;
  // Film advances under a closed shutter, with a two-frame pull-down and a held exposure.
  const roll = ease(Math.min(1, phase * 1.95)),
    travel = (reverse ? -1 : 1) * (n + roll);
  const centre = Math.round(travel),
    offset = (centre - travel) * 624;
  const jitter = hash(f + 3) * 2 - 1;
  return (
    <g>
      <defs>
        <radialGradient id={"fall" + b}>
          <stop offset=".38" stopColor={ink} stopOpacity="0" />
          <stop offset="1" stopColor="#090a0e" stopOpacity=".48" />
        </radialGradient>
        <linearGradient id={"spill" + b}>
          <stop stopColor="#090b10" stopOpacity=".8" />
          <stop offset=".3" stopColor="#090b10" stopOpacity="0" />
          <stop offset=".7" stopColor="#090b10" stopOpacity="0" />
          <stop offset="1" stopColor="#090b10" stopOpacity=".82" />
        </linearGradient>
        <pattern
          id={"holes" + b}
          patternUnits="userSpaceOnUse"
          width="39"
          height="24"
          x={offset}
        >
          <rect x="3" y="2" width="23" height="18" rx="3.2" fill="#e0e0d7" />
        </pattern>
        <filter id={"dust" + b} colorInterpolationFilters="sRGB">
          <feTurbulence
            type="fractalNoise"
            baseFrequency=".52"
            numOctaves="1"
            seed="13"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <pattern
          id={"grain" + b}
          width="164"
          height="164"
          patternUnits="userSpaceOnUse"
          x={hash(f) * 160}
          y={hash(17 + f) * 160}
        >
          <rect width="164" height="164" filter={`url(#dust${b})`} />
        </pattern>
      </defs>
      <rect width="1280" height="536" fill="#0b0c12" />
      <g
        transform={`translate(${1.3 * jitter} ${1.55 * sin(f * 2.14)}) rotate(${0.13 * sin(f * 1.6) + 0.51 * cos(p * 5)} 640 231)`}
      >
        {[24, 412].map((y) => (
          <rect
            key={y}
            x="-10"
            width="1300"
            height="24"
            y={y}
            fill={`url(#holes${b})`}
          />
        ))}
        {[-1, 0, 1].map((i) => (
          <g key={i} transform={`translate(${339 + offset + 624 * i} 0)`}>
            <Cell index={centre + i} b={b} />
            <text
              x="5"
              y="60"
              fontSize="11"
              letterSpacing="2.5"
              fill="#b9aaa0"
              fontFamily="monospace"
            >
              {"▷　TS　／　"}{String(48 + centre + i).padStart(3, "0")}{"　　 35 mm"}
            </text>
          </g>
        ))}
      </g>
      <rect width="1280" height="445" fill={`url(#spill${b})`} />
      <rect
        width="1280"
        height="445"
        fill={`url(#grain${b})`}
        opacity=".22"
        style={{ mixBlendMode: "screen" }}
      />
      {range(5).map((i) => (
        <path
          key={i}
          stroke={i % 2 ? "#ffffff" : ink}
          strokeWidth={i % 2 ? 1 : 1.8}
          opacity={0.08 + 0.19 * hash(i + f)}
          d={`M${hash(i + floor(f / 13)) * 1280 + 2 * jitter} 0l${sin(i) * 2} 440`}
        />
      ))}
      {range(36).map((i) => (
        <circle
          key={i}
          cx={1280 * hash(i + f * 41)}
          cy={440 * hash(i + f * 43)}
          r={hash(f - i) * 2}
          fill={i % 2 ? paper : ink}
          opacity=".5"
        />
      ))}
      <rect
        width="1280"
        height="446"
        fill="#000"
        opacity={0.025 + 0.095 * sin(roll * Math.PI) + 0.022 * jitter}
      />
      {b === 481 && (
        <path d={`M0 482H${1280 * p}`} stroke={blue} strokeWidth="1.5" />
      )}
      {b === 481 && star(1280 * p, 482, 13)}
    </g>
  );
}
