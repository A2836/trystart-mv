import { Easing } from "remotion";
import { blue, ink, paper, star } from "./Tianyi";

type Props = {
  b: number;
  k: string;
  f: number;
  p: number;
  children: React.ReactNode;
};
// Position in world pixels of the point under the lens, followed by scale and roll.
type Lens = [number, number, number, number];
const { PI, sin, cos, abs, max, min } = Math;
const bound = (x: number) => min(1, max(0, x));
const linear = (a: number, b: number, t: number) => a + (b - a) * t;
const slow = (t: number) => t * t * (3 - 2 * t);
const go = Easing.bezier(0.16, 0.74, 0.26, 0.99);
const rush = Easing.bezier(0.61, 0.01, 0.27, 0.99);
const frame = (a: Lens, b: Lens, t: number): Lens => [
  linear(a[0], b[0], t),
  linear(a[1], b[1], t),
  linear(a[2], b[2], t),
  linear(a[3], b[3], t),
];
const span = (v: number, a: number, b: number) => bound((v - a) / (b - a));
const cubic = (t: number) => t * t * t;

function route(b: number, f: number, p: number): Lens {
  const drift = 0.32 * p + 0.68 * slow(p);
  switch (b) {
    case 0:
      return [640, 268, 1 + 0.07 * p + 0.44 * cubic(span(f, 25, 31)), 0];
    case 4: {
      // The last count lands on Tianyi's ear. Follow the glint up to her eye.
      const open = go(span(f, 0, 66));
      const pan = slow(span(f, 24, 112));
      const exit = cubic(span(f, 111, 127));
      return [
        321 + 232 * open + 81 * pan + 139 * exit,
        234 - 61 * sin(open * PI) + 31 * open - 71 * exit,
        2.6 - 1.37 * open - 0.18 * pan + 0.88 * exit,
        -3.7 * (1 - open) + 1.2 * exit,
      ];
    }
    case 20: {
      // Pull out of the type, then tilt down along the blue line.
      const settle = go(span(f, 0, 61)),
        tip = cubic(span(f, 106, 127));
      return [
        617 + 23 * settle + 276 * tip,
        252 + 16 * settle + 48 * tip,
        1.45 - 0.4 * settle + 0.86 * tip,
        0,
      ];
    }
    case 36: {
      // Rise from boot level into a side-tracking shot.
      const up = go(span(f, 1, 50));
      const track = 0.62 * p + 0.38 * rush(p);
      const runout = cubic(span(p, 0.85, 1));
      return [
        326 + 162 * up + 161 * track,
        391 - 109 * up - 12 * track + 38 * runout,
        2.62 - 1.21 * up - 0.3 * track + 0.24 * runout,
        -2.8 * (1 - up),
      ];
    }
    case 51:
      return frame(
        [634, 302, 1.33, 0],
        [655, 265, 1.06, 0],
        go(p) * 0.72 + 0.28 * p,
      );
    case 59: {
      const truck = 0.55 * p + 0.45 * rush(p);
      return [
        497 + 169 * truck,
        265 + 32 * sin(PI * p),
        1.39 - 0.18 * truck,
        -2.3 + 2.7 * truck,
      ];
    }
    case 69: {
      const lower = slow(span(f, 0, 69));
      const squeeze = rush(span(f, 41, 111));
      return [
        698 - 73 * lower,
        219 + 62 * lower - 24 * squeeze,
        1.43 - 0.34 * lower + 0.44 * squeeze,
        2.8 * (1 - lower) - 2 * squeeze,
      ];
    }
    case 83:
      return frame([598, 282, 1.18, -0.4], [640, 268, 1.01, 0], go(p));
    case 91:
    case 101: {
      // One uninterrupted 24-beat arc. Never reset a camera ease at the lyric change.
      const t = bound((f + (b === 101 ? 80 : 0)) / 191);
      const dolly = sin(PI * t) ** 2;
      return [
        631 - 69 * dolly + 19 * sin(2 * PI * t),
        268 - 65 * dolly,
        1.055 + 1.02 * dolly,
        -1.35 * dolly + 0.42 * sin(2 * PI * t),
      ];
    }
    case 115: {
      const bars = rush(span(f, 12, 109));
      return [
        640 + 36 * (1 - bars),
        264 + 13 * sin(p * PI),
        1.17 + 0.28 * bars,
        -1.6 * (1 - bars),
      ];
    }
    case 131: {
      // The overhead pool of light shrinks while the lens circles in the opposite direction.
      return [
        640 + 69 * cos(p * PI),
        266 - 53 * sin(p * PI),
        1.26 + 0.41 * drift,
        2.3 - 5.5 * drift,
      ];
    }
    case 147: {
      const lift = go(span(f, 2, 72)),
        hold = slow(span(f, 59, 111));
      return [
        523 + 147 * lift + 26 * hold,
        344 - 100 * lift - 8 * hold,
        1.61 - 0.51 * lift + 0.24 * hold,
        -3.3 * (1 - lift),
      ];
    }
    case 163: {
      const release = go(span(f, 0, 48));
      const rise = slow(span(f, 57, 144));
      return [
        616 + 20 * release + 38 * rise,
        233 + 38 * release - 27 * rise,
        1.8 - 0.73 * release + 0.26 * rise,
        4.6 * (1 - release) - 1.24 * rise,
      ];
    }
    case 182:
      return frame(
        [454, 303, 1.53, -2.2],
        [668, 272, 1.2, 0.6],
        0.7 * p + 0.3 * slow(p),
      );
    case 186: {
      const lead = go(span(f, 0, 43)),
        escape = cubic(span(p, 0.57, 1));
      return [
        521 + 84 * lead + 139 * escape,
        224 + 33 * lead - 89 * escape,
        1.36 - 0.24 * lead + 0.58 * escape,
        1.6 - 1.6 * lead - 3 * escape,
      ];
    }
    case 214: {
      // A brief eye insert rather than another medium profile.
      return frame(
        [522, 200, 2.65, 1.6],
        [567, 181, 3.35, -0.8],
        0.4 * p + 0.6 * go(p),
      );
    }
    case 218: {
      const launch = go(p);
      return [
        619 + 47 * launch,
        357 - 137 * launch,
        1.74 - 0.45 * launch,
        -5.6 + 6.7 * launch,
      ];
    }
    case 227:
      return frame(
        [575, 295, 1.33, 0],
        [640, 268, 1, 0],
        go(p) * 0.74 + 0.26 * p,
      );
    default:
      return [640, 268, 1, 0];
  }
}

// Bound the four corners of the inverse camera transform, including roll.
// The letterbox stays fixed and a moving shot can never uncover an empty edge.
function camera([x, y, zoom, roll]: Lens) {
  const radians = (roll * PI) / 180;
  const w = 640 * abs(cos(radians)) + 268 * abs(sin(radians));
  const h = 268 * abs(cos(radians)) + 640 * abs(sin(radians));
  const scale = max(zoom, w / 640, h / 268);
  const cx = max(w / scale, min(1280 - w / scale, x));
  const cy = max(h / scale, min(536 - h / scale, y));
  return `translate(640 268) rotate(${roll}) scale(${scale}) translate(${-cx} ${-cy})`;
}

function Passes({ b, f, p }: { b: number; f: number; p: number }) {
  // Passing foreground shapes run independently from the distant landscape.
  if (b === 36 || b === 59 || b === 182) {
    const moments = b === 36 ? [25, 72, 107] : b === 59 ? [17, 52] : [14];
    return (
      <>
        {moments.map((cue, i) => {
          const u = (f - cue) / (b === 182 ? 8 : 12);
          if (u < 0 || u > 1) return null;
          return (
            <g
              key={cue}
              transform={`translate(${1510 - u * 1940} -72) skewX(-15)`}
            >
              <path
                d="M0 0H59L101 680H-21Z"
                fill={ink}
                opacity={i === 1 ? 0.19 : 0.12}
              />
              <path d="M69 0H73L124 680H108Z" fill={blue} opacity=".29" />
            </g>
          );
        })}
      </>
    );
  }
  if (b === 69) {
    return (
      <>
        {[0, 1, 2, 3, 4].map((i) => {
          const height = go(span(p, 0.14 + i * 0.09, 0.58 + i * 0.09));
          return (
            <path
              key={i}
              transform={`translate(${[24, 1241, 171, 1083, 324][i] - p * 95} 540)`}
              d={`M-77 0L${i % 2 ? -94 : 97} -${height * (475 - i * 63)}L51 0Z`}
              fill={ink}
              opacity={0.49 - 0.052 * i}
            />
          );
        })}
      </>
    );
  }
  if (b === 214) {
    // Follow the gaze across the insert, leaving the right margin for the type.
    const t = go(p);
    return (
      <g transform={`translate(${402 + 266 * t} ${308 - 166 * t})`}>
        {star(0, 0, 8 + 11 * sin(p * PI), blue)}
        {star(0, 0, 4 + 4 * sin(p * PI), paper)}
      </g>
    );
  }
  if (b === 131 || b === 147) {
    // Carry the circular opening through the cut from darkness to her palm.
    const t = b === 131 ? span(f, 110, 127) : span(f, 0, 15);
    const r = b === 131 ? 877 - 652 * slow(t) : 225 + 655 * go(t);
    if (r > 830) return null;
    return (
      <circle
        cx="640"
        cy="268"
        r={r + 660}
        fill="none"
        stroke={ink}
        strokeWidth={1320}
        opacity={b === 131 ? 1 : 1 - go(t)}
      />
    );
  }
  if (b === 163) {
    const t = go(span(f, 0, 25));
    if (t === 1) return null;
    return (
      <g opacity={1 - t}>
        <circle
          cx="659"
          cy="222"
          r={43 + 730 * t}
          stroke={blue}
          strokeWidth={12 - 11 * t}
          fill="none"
        />
        {star(659, 222, 32 + 80 * t, paper)}
      </g>
    );
  }
  return null;
}

export function CameraV7({ b, k, f, p, children }: Props) {
  if (b >= 240 || k === "memory") return <>{children}</>;
  return (
    <>
      <g transform={camera(route(b, f, p))}>{children}</g>
      <Passes b={b} f={f} p={p} />
    </>
  );
}
