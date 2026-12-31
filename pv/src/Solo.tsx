import { Easing, useCurrentFrame, useVideoConfig } from "remotion";
import {
  sheet,
  cyan,
  navy,
  white,
  Strings,
  Piano,
  Percussion,
  times,
  Beat,
} from "./Playing";
import { star } from "./Tianyi";
import { meter } from "./meter";
const { sin, cos, min, max, abs, PI } = Math;
const power = Easing.bezier(0.12, 0.83, 0.22, 1),
  swing = Easing.bezier(0.64, 0.01, 0.26, 1);
const takes: Record<
  string,
  [string, number, number, number, number, number, number, number]
> = {
  // Sheet, cell, in/out magnifications, optical centre, roll, horizontal travel
  eye: ["concert", 0, 1.06, 1.56, 0.56, 0.584, -3, 0.119],
  player: ["guitar", 0, 1.48, 1.05, 0.556, 0.56, 4, 0.12],
  wide: ["guitar", 1, 1.4, 1.06, 0.51, 0.576, -3, -0.152],
  hero: ["guitar", 3, 1.31, 1.055, 0.497, 0.587, 4, 0.129],
  drums: ["concert", 2, 1.06, 1.287, 0.475, 0.477, -4, -0.12],
  top: ["rhythm", 1, 1.18, 1.68, 0.55, 0.54, 11, 0.2],
  bass: ["concert", 3, 1.47, 1.095, 0.493, 0.54, -5, 0.083],
  keys: ["concert", 1, 1.096, 1.395, 0.5, 0.618, 4, -0.155],
  fret: ["guitar", 2, 1.08, 1.39, 0.534, 0.47, -5, 0.258],
  keyhand: ["detail", 3, 1.52, 1.18, 0.63, 0.65, -4, 0.51],
  strings: ["", 0, 1.67, 1.18, 0.48, 0.55, 5, 0.4],
  pick: ["", 0, 1.19, 1.55, 0.5, 0.64, 6, 0.13],
  pluck: ["", 0, 1.56, 1.14, 0.47, 0.61, -7, 0.2],
  piano: ["", 0, 1.14, 1.39, 0.55, 0.6, -6, 0.27],
  snare: ["", 0, 1.43, 1.12, 0.5, 0.56, -5, -0.16],
  crash: ["", 0, 1.13, 1.39, 0.42, 0.49, 9, 0.16],
};
function Art({ kind, v }: { kind: string; v: Beat }) {
  const [src, n] = takes[kind];
  if (src) return sheet(src, n);
  if (kind === "piano") return <Piano v={v} />;
  if (kind === "snare" || kind === "crash")
    return <Percussion v={v} metal={kind === "crash"} />;
  return <Strings v={v} mode={kind} />;
}
const idx = (b: number) =>
  b >= 610 ? 1 : b >= 576 ? 0.84 : b >= 546 ? 0.58 : b >= 514 ? 0.41 : 0.18;
function Camera({
  kind,
  v,
  p,
  f,
  variant = 0,
}: {
  kind: string;
  v: Beat;
  p: number;
  f: number;
  variant?: number;
}) {
  const [, , z0, z1, a, h, r, pan] = takes[kind];
  const { b, g, hit, high, low } = v;
  const strength = idx(b);
  const rev =
    [490, 530, 540, 557, 568, 598, 616, 624, 637].includes(b) || variant === 2;
  const sign = rev ? -1 : 1;
  const d = rev ? 1 - p : p;
  const whip =
    b >= 546 ? power(d) * 0.65 + 0.35 * swing(d) : swing(d) * 0.56 + 0.44 * d;
  const snap = Math.exp(-f * 0.42) * strength;
  const spin = (b === 578 || b === 632 ? 18 : r) * sign;
  const angle =
    spin * (0.9 - 1.32 * whip) +
    (0.32 + strength * 0.6) * sin(0.34 * g) +
    1.5 * snap +
    hit * strength * sin(1.3 * g);
  const rot = (abs(angle) * PI) / 180;
  const zoom =
    max(
      1.046 + 0.53 * rot,
      z0 +
        (z1 - z0) * whip +
        0.13 * snap +
        strength * (hit * 0.028 + low * 0.018),
    ) + (variant ? 0.105 : 0);
  const s = (1280 / 887) * zoom;
  const ax = 443.5 - (640 * cos(rot) + 268 * sin(rot)) / s - 6,
    ay = 221.75 - (268 * cos(rot) + 640 * sin(rot)) / s - 6;
  const x =
    443.5 +
    max(
      -ax,
      min(
        ax,
        (a - 0.5 + pan * (whip - 0.5)) * 887 +
          sign * 51 * snap +
          hit * 5 * sin(g),
      ),
    );
  const y =
    221.75 +
    max(
      -ay,
      min(
        ay,
        (h - 0.5 - 0.055 * sin(PI * p)) * 443 +
          11 * low * strength * cos(2.4 * g) +
          10 * snap,
      ),
    );
  const mark: Record<string, number[][]> = {
    fret: [
      [237, 238],
      [73, 303],
    ],
    drums: [
      [111, 191],
      [789, 294],
    ],
    top: [
      [131, 50],
      [769, 76],
    ],
    keys: [
      [570, 424],
      [766, 398],
    ],
    keyhand: [
      [449, 419],
      [738, 305],
    ],
    wide: [[367, 377]],
    bass: [[495, 355]],
    player: [[629, 367]],
    hero: [[600, 414]],
  };
  const points = mark[kind];
  const pt = points?.[Math.floor(g / 4) % points.length];
  return (
    <g
      transform={`translate(640 268) rotate(${angle}) scale(${s}) translate(${-x} ${-y})`}
    >
      <Art kind={kind} v={v} />
      {pt && (
        <g transform={`translate(${pt[0]} ${pt[1]})`}>
          {times(2, (i) => (
            <ellipse
              rx={12 + (g % 5) * 17 + i * 18}
              ry={6 + (g % 5) * 10 + i * 8}
              stroke={cyan}
              fill="none"
              strokeWidth="2.3"
              transform="rotate(-24)"
              opacity={high * 0.72 * (1 - (g % 5) / 5)}
            />
          ))}
          {star(0, 0, 8 + hit * 31, cyan)}
          {star(0, 0, hit * 19, white)}
        </g>
      )}
      {kind === "fret" &&
        times(4, (i) => (
          <path
            d={`M-100 ${442 + i * 35} Q180 ${274 + i * 32 + hit * 16 * sin(g)} 303 ${238 + i * 36}`}
            stroke={cyan}
            strokeWidth="2.4"
            opacity={0.42 + hit * 0.48}
            fill="none"
          />
        ))}
    </g>
  );
}
function Stage({ k, v, p, f }: { k: string; v: Beat; p: number; f: number }) {
  const pair: Record<string, string[]> = {
    duo: ["player", "bass"],
    duokey: ["keyhand", "fret"],
    duodrum: ["top", "hero"],
    trio: ["keys", "wide", "drums"],
  };
  const panels = pair[k];
  if (!panels) return <Camera kind={k} v={v} f={f} p={p} />;
  const t = power(p),
    horizontal = k === "duokey",
    triple = k === "trio",
    split = k === "duodrum" ? 462 + 116 * t : 510 + 245 * t;
  return (
    <>
      {panels.map((kind, i) => {
        const id = "screen" + v.b + "x" + i;
        const l = i === 0 ? -300 : triple ? i * 425 - 20 + 60 * t : split,
          r =
            i === panels.length - 1
              ? 1610
              : triple
                ? (i + 1) * 425 - 20 + 60 * t
                : split;
        const y = 219 + 101 * t;
        const d = horizontal
          ? i === 0
            ? `M0 0H1280V${y - 55}L0 ${y + 55}Z`
            : `M0 ${y + 55}L1280 ${y - 55}V536H0Z`
          : `M${l + 98} 0H${r + 98}L${r - 98} 536H${l - 98}Z`;
        return (
          <g key={kind}>
            <defs>
              <clipPath id={id}>
                <path d={d} />
              </clipPath>
            </defs>
            <g clipPath={`url(#${id})`}>
              <g
                transform={
                  horizontal
                    ? `translate(0 ${i === 0 ? -99 : 106})`
                    : `translate(${(i - (panels.length - 1) / 2) * (triple ? 378 : 529) + 36 * (1 - t) + (i === 1 && !triple ? 82 : 0)} 0)`
                }
              >
                {" "}
                <Camera kind={kind} v={v} p={p} f={f} variant={i + 1} />
              </g>
            </g>
            <path d={d} fill="none" stroke={cyan} strokeWidth="9" />
          </g>
        );
      })}
    </>
  );
}
export const Solo = ({ b, k }: { b: number; k: string }) => {
  const f = useCurrentFrame(),
    p = f / (useVideoConfig().durationInFrames - 1),
    g = (b - 460) * 8 + f;
  const pulse = (band: number) =>
    max(
      0,
      ...[0, 1, 2, 3, 4].map(
        (i) => (meter[g - i]?.[band] || 0) * Math.exp(-i * 0.48),
      ),
    );
  const low = pulse(0),
    high = pulse(2),
    hit = max(0.75 * low, pulse(1), high, 0.56 * Math.exp(-(g % 8) * 0.5));
  const v = { b, g, hit, low, high },
    intensity = idx(b),
    recoil = Math.exp(-f * 0.48);
  const accel = power(p);
  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 1280 720"
      style={{ background: "#090a0e" }}
    >
      <svg
        y="92"
        width="1280"
        height="536"
        viewBox="0 0 1280 536"
        overflow="hidden"
      >
        <rect width="1280" height="536" fill={navy} />
        <Stage k={k} v={v} p={p} f={f} />
        <defs>
          <radialGradient id={"edge" + b} r=".7">
            <stop offset=".42" stopColor={navy} stopOpacity="0" />
            <stop offset="1" stopColor={navy} stopOpacity=".46" />
          </radialGradient>
        </defs>
        <rect width="1280" height="536" fill={`url(#edge${b})`} />
        {times(39, (i) => {
          const a = (i * 137.508 * PI) / 180,
            dist = (i * 47 + g * (3 + intensity * 9)) % 200,
            outer = 1.22 + dist * 0.002;
          const inner =
            outer -
            0.23 -
            (i % 8) * 0.026 -
            0.27 * intensity * (recoil + 0.51 * hit);
          const point = (m: number, dx = 0) =>
            `${640 + 784 * cos(a + dx) * m},${259 + 341 * sin(a + dx) * m}`;
          return (
            <path
              d={`M${point(inner)}L${point(outer, 0.014)}L${point(outer, -0.018)}Z`}
              fill={i % 3 === 0 ? cyan : i % 2 ? white : navy}
              opacity={intensity * (0.24 + 0.48 * hit + 0.2 * recoil)}
            />
          );
        })}
        {(k === "crash" || k === "snare" || k === "strings") &&
          times(18, (i) => (
            <path
              transform={`translate(${((i * 415 + g * (5 + (i % 6))) % 1490) - 100} ${536 - ((i * 93 + g * (3 + (i % 5))) % 575)}) rotate(${i * 53 + g * 2})`}
              d="M0 -11L4 0L-3 8Z"
              fill={i % 3 ? cyan : white}
              opacity={0.24 + 0.53 * intensity}
            />
          ))}
        {b >= 514 &&
          !["piano", "keyhand", "pluck", "pick", "fret", "duokey"].includes(
            k,
          ) && (
            <path
              transform={`translate(${-440 + 2580 * accel} 0)`}
              d="M0 0H51L-240 536H-350ZM105 0H115L-195 536H-212Z"
              fill={cyan}
              opacity={0.49 * recoil}
            />
          )}
        {b === 640 && (
          <g opacity={swing(p)}>
            {star(640, 456 - 196 * p ** 4, 36 + 1170 * p ** 5, cyan)}
            {star(640, 456 - 196 * p ** 4, 7 + 1300 * p ** 6, white)}
          </g>
        )}
      </svg>
    </svg>
  );
};
