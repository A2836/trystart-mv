import { Easing } from "remotion";
import { cues } from "./cues";
import { star } from "./Tianyi";

// One layout per sung phrase. The timing is absolute so reframing a shot midway
// through a phrase doesn't restart its lettering.
const black = "#10182a",
  white = "#fffef9",
  sea = "#0068ac",
  ice = "#69d4ff";
const song = '"Songti SC","STSong","Noto Serif CJK SC",serif';
const hei = '"PingFang SC","Hiragino Sans GB","Noto Sans CJK SC",sans-serif';
const latin = '"Bodoni 72","Times New Roman",serif';
const clamp = (v: number) => Math.max(0, Math.min(1, v));
const out = Easing.bezier(0.17, 0.86, 0.26, 1),
  snap = Easing.bezier(0.21, 1.22, 0.35, 1);
const { PI, sin } = Math;
// Offset the cast shadow toward the bottom right. The second, softer
// shadow keeps the fine Songti strokes legible over moving spotlights.
function shade(tint: string, depth: number) {
  if (!depth) return "none";
  const light = tint === white || tint === ice;
  const mixed = depth >= 5;
  const blur = 4;
  const offset = Math.min(3, 0.48 * depth);
  if (light && mixed)
    return "2px 5px 5px rgba(3,14,36,.96), 0 2px 11px rgba(4,17,35,.97), 0 2px 22px rgba(4,17,35,.84)";
  if (light)
    return `0 ${offset}px ${blur * 0.58}px rgba(3,15,34,.79), 0 1px ${blur * 1.6}px rgba(5,19,40,.61)`;
  if (mixed)
    return `0 1px 4px rgba(255,255,255,.94),0 2px 9px rgba(242,249,255,.89)`;
  return `0 ${offset}px 2.8px rgba(31,79,125,.19),0 1px 5px rgba(255,255,255,.75)`;
}
type Lettering = {
  vert?: boolean;
  roll?: number;
  gap?: number;
  tint?: string;
  delay?: number;
  bow?: number;
  step?: number;
  impact?: boolean;
  loose?: number;
  face?: string;
  width?: number;
  motion?: "slide" | "rain" | "rise" | "press" | "fall" | "split";
  depth?: number;
  weight?: number;
  pulse?: number;
  echo?: boolean;
};
type MotionProps = { frame: number; k: string; dark: boolean; b: number };
export function TypeMotion({ frame, k, dark, b }: MotionProps) {
  const phrase = cues.find(([start, end]) => frame >= start && frame < end);
  if (!phrase) return null;
  const [start, end, raw] = phrase;
  const beat = start / 8,
    age = frame - start,
    duration = end - start;
  const p = age / duration,
    tail = clamp((age - duration + 5) / 4),
    slow = out(p);
  const go = (d = 0, f = 10) => out(clamp((age - d) / f));
  const id = "tm" + b + "-" + start;
  const ink = dark ? white : black;
  const sky = dark ? ice : sea;
  const line = raw.replace(/\s+/g, "");
  const cut = (i: number, j?: number) => line.slice(i, j);
  const entrance = go(0, 9),
    drift = p - 0.5;
  const gain = Math.min(1, (age + 1) / 3, (end - frame) / 3);
  const lift = sin(p * PI);
  const tick = (i = 0) => Math.exp(-((((age + i) % 8) + 8) % 8) * 0.45);
  const lyric = (
    word: string,
    x: number,
    y: number,
    size: number,
    options: Lettering = {},
  ) => {
    const {
      vert = false,
      roll = 0,
      gap = size * 0.124,
      tint = ink,
      delay = 0,
      bow = 0,
      step = 0,
      impact = false,
      loose = 0,
      face = song,
      width = 1,
      motion = "rise",
      depth = 2.5,
      weight = impact ? 800 : 600,
      pulse = 0,
      echo = false,
    } = options;
    const span = (size + gap) * (word.length - 1);
    return (
      <g
        transform={`translate(${x} ${y}) rotate(${roll}) scale(${width} 1)`}
        textAnchor="middle"
        fontFamily={face}
        fontSize={size}
        fontWeight={weight}
        fill={tint}
        style={{ textShadow: shade(tint, depth) }}
      >
        {Array.from(word).map((ch, i) => {
          const pos = i - (word.length - 1) / 2,
            u = word.length <= 1 ? 0 : (pos * 2) / (word.length - 1);
          const q = clamp(
              (age - delay - i * Math.min(1.6, 7 / word.length)) / 8,
            ),
            e = 1 - (impact ? snap(q) : out(q));
          const track = pos * (size + gap + loose * (1 - go(delay, 20)));
          const arc = bow * (u * u - 1);
          const scale =
            1 +
            (motion === "press" ? 0.72 : impact ? -0.55 : -0.08) * e +
            pulse * tick((8 - i * 2) % 8);
          const off =
            motion === "slide"
              ? -84
              : motion === "rain"
                ? 60
                : motion === "split"
                  ? pos >= 0
                    ? 60
                    : -60
                  : 0;
          const dy =
            motion === "rain"
              ? -96
              : motion === "rise"
                ? size * 0.65
                : motion === "fall"
                  ? -size * 0.8
                  : 0;
          const tx = (vert ? arc : track) + e * off + (vert ? pos * step : 0);
          const ty = (vert ? track : arc) + dy * e + (!vert ? pos * step : 0);
          const rot =
            (span ? (Math.atan((4 * bow * u) / span) * 180) / PI : 0) *
              (vert ? -1 : 1) +
            (motion === "rain" ? 18 : impact ? -8 : 0) * e;
          return (
            <g
              key={i}
              opacity={clamp(q * 2.8)}
              transform={`translate(${tx} ${ty - tail * 6}) rotate(${rot}) scale(${scale})`}
            >
              {echo && (
                <text
                  y={size * 0.355}
                  transform={`translate(${-3 - 3 * tick(i)} 4)`}
                  style={{ textShadow: "none" }}
                  fill={dark ? ice : "#4abef9"}
                >
                  {ch}
                </text>
              )}
              <text y={size * 0.355}>{ch}</text>
            </g>
          );
        })}
      </g>
    );
  };
  const big = (
    word: string,
    x: number,
    y: number,
    size: number,
    o: Lettering = {},
  ) =>
    lyric(word, x, y, size, {
      impact: true,
      loose: 20,
      face: hei,
      weight: 900,
      gap: size * 0.03,
      depth: 4,
      motion: "press",
      ...o,
    });
  const column = (
    word: string,
    x: number,
    y: number,
    size: number,
    o: Lettering = {},
  ) =>
    lyric(word, x, y, size, {
      vert: true,
      motion: "fall",
      gap: size * 0.22,
      ...o,
    });
  const trace = (path: string, color = sky, delay = 0, d = 18, sw = 2) => (
    <path
      d={path}
      pathLength={1}
      strokeDasharray="1 1"
      strokeDashoffset={1 - go(delay, d)}
      stroke={color}
      strokeWidth={sw}
      strokeLinecap="round"
      fill="none"
    />
  );
  const ghost = (
    word: string,
    x: number,
    y: number,
    size: number,
    roll = 0,
    fill = sky,
    thick = 1.6,
  ) => (
    <g
      transform={`translate(${x + drift * 48} ${y}) rotate(${roll})`}
      opacity={0.34 * entrance}
    >
      <text
        fontWeight="900"
        textAnchor="middle"
        fontFamily={hei}
        fontSize={size}
        y={size * 0.36}
        fill={fill}
        opacity={0.22}
        style={{ textShadow: "3px 5px " + thick * 4 + "px " + fill }}
      >
        {word}
      </text>
    </g>
  );
  const strip = (
    word: string,
    x: number,
    y: number,
    size: number,
    tilt: number,
    delay = 0,
    back = black,
    fg = white,
    vert = false,
  ) => {
    const len = size * (word.length * 1.19 + 0.53),
      h = size * 1.4,
      g = go(delay);
    return (
      <g transform={`translate(${x} ${y}) rotate(${tilt})`}>
        <rect
          x={vert ? -h / 2 : -len / 2}
          y={vert ? -len / 2 : -h / 2}
          width={vert ? h : len * g}
          height={vert ? len * g : h}
          fill={back}
        />
        {lyric(word, 0, 0, size, {
          vert,
          delay: delay + 2,
          gap: size * 0.19,
          tint: fg,
          depth: 0,
          motion: vert ? "fall" : "slide",
          weight: 700,
        })}
      </g>
    );
  };
  const huge = (
    word: string,
    x: number,
    y: number,
    size: number,
    color = sky,
  ) => (
    <text
      x={x}
      y={y + size * 0.35}
      fill={color}
      fontSize={size}
      fontFamily={hei}
      fontWeight={900}
      textAnchor="middle"
      opacity={0.085 * entrance}
    >
      {word}
    </text>
  );
  const english = (
    str: string,
    x: number,
    y: number,
    w: number,
    angle = 0,
    wait = 0,
    color = ink,
  ) => {
    const e = go(wait, 9),
      tryWord = str === "Try";
    const size =
      w / (tryWord ? 1.46 : str === "Have" ? 2.16 : str === "a" ? 0.6 : 2.7);
    return (
      <g
        transform={`translate(${x - 44 * (1 - e)} ${y + 27 * (1 - e)}) rotate(${angle + 7 * (1 - e)}) scale(${0.88 + 0.12 * e})`}
        opacity={e}
      >
        <text
          fontSize={size}
          fontFamily={latin}
          fontStyle="italic"
          textAnchor="middle"
          y={size * 0.27}
          textLength={w}
          lengthAdjust="spacingAndGlyphs"
          fontWeight={tryWord ? 700 : 500}
          style={{
            textShadow: shade(color, [402, 778].includes(beat) ? 7 : 3.5),
          }}
          fill={color}
        >
          {str}
        </text>
      </g>
    );
  };
  const splitHook = (angle: number, size: number) => (
    <>
      {english("Have a", 263, 240 + drift * 34, size * 0.95, angle, 0, ink)}
      {english("Try", 1010, 270 - drift * 34, size, angle, 5, sky)}
    </>
  );
  const layout = () => {
    switch (beat) {
      // Verse 1. Draw a route, let the next line move in the wind.
      case 51:
        return (
          <>
            {trace(
              "M383 426 Q622 434 773 256 Q891 113 1134 128",
              sea,
              0,
              30,
              1.45,
            )}
            {lyric(cut(0, 4), 650 + slow * 18, 220, 45, {
              roll: -17,
              bow: 12,
              loose: 18,
            })}
            {lyric(cut(4), 1010, 201, 82, {
              delay: 6,
              roll: -5,
              tint: sea,
              impact: true,
            })}
          </>
        );
      case 59:
        return (
          <g transform={`translate(${-38 * drift} 0) rotate(-7 870 116)`}>
            {lyric(cut(0, 5), 720, 121, 40, { motion: "rain" })}
            {big(cut(5), 1018, 134, 71, {
              motion: "slide",
              delay: 4,
              echo: true,
            })}
          </g>
        );
      case 69:
        return lyric(line, 338 - 24 * p, 120, 56, {
          loose: 34,
          step: -12,
          motion: "slide",
        });
      case 74:
        return (
          <>
            {big(cut(0, 2), 260, 162, 103, { roll: -8 })}
            {lyric(cut(2, 3), 866, 236, 42, { delay: 4 })}
            {big(cut(3), 1030, 279, 96, { delay: 7, roll: 7 })}
          </>
        );
      case 83:
        return (
          <>
            {lyric(cut(0, 5), 704, 152, 40, { loose: 32, gap: 17 })}
            {lyric(cut(5), 953, 151, 64 - 23 * slow, {
              delay: 8,
              tint: sea,
              loose: 45,
            })}
          </>
        );
      case 91:
        return (
          <>
            {column(cut(0, 4), 1094, 222, 41, { step: -5 })}
            {column(cut(4, 6), 1000, 287, 65, { delay: 3, tint: sea })}
            {column(cut(6), 901, 365, 50, { delay: 7, step: -5 })}
          </>
        );
      case 101:
        return (
          <>
            {trace("M599 305 Q859 528 1208 207", sea, 1, 27, 1.4)}
            {lyric(cut(0, 4), 752, 320, 47, { roll: 13, bow: -9 })}
            {lyric(cut(4), 1022, 318, 59, {
              roll: -19,
              bow: -11,
              delay: 5,
              impact: true,
            })}
          </>
        );
      case 109:
        return (
          <>
            {lyric(cut(0, 2), 739, 296, 47)}
            {lyric(cut(2), 982, 309, 127, {
              impact: true,
              delay: 3,
              echo: true,
            })}
          </>
        );
      case 121:
        return (
          <>
            {strip(
              cut(0, 3),
              418 + 24 * slow,
              224,
              47,
              0,
              0,
              black,
              white,
              true,
            )}
            {strip(cut(3), 862 - 24 * slow, 314, 47, 0, 5, white, black, true)}
          </>
        );
      case 137:
        return (
          <>
            {column(cut(0, 3), 333 + 22 * p, 239, 60, { bow: 21, step: -5 })}
            {column(cut(3), 940 - 22 * p, 289, 60, {
              bow: -21,
              delay: 6,
              step: -5,
            })}
          </>
        );
      case 147:
        return (
          <>
            {lyric(cut(0, 4), 938, 150, 47, { roll: -4, delay: 4, loose: 18 })}
            {lyric(cut(4), 1050, 342, 47, { roll: -4, delay: 12, loose: 18 })}
            {trace("M1184 107L832 381", sea, 6, 21, 1.6)}
          </>
        );
      case 155:
        return (
          <>
            {column(cut(0, 4), 1091, 191, 49)}
            {column(cut(4), 978, 324, 48, { delay: 6 })}
          </>
        );
      // Chorus 1. Open the stage, then change the same English hook's scale and direction.
      case 163:
        return (
          <>
            {lyric(cut(0, 4), 295, 201, 55, { loose: 23 })}
            {big(cut(4), 1009, 320, 122, { delay: 6, echo: true })}
          </>
        );
      case 171:
        return (
          <>
            {lyric(cut(0, 5), 279, 192, 50, { roll: -6, motion: "slide" })}
            {lyric(cut(5, 6), 159, 309, 48, { delay: 4 })}
            {lyric(cut(6, 7), 321, 305, 134, {
              delay: 7,
              impact: true,
              tint: ice,
              pulse: 0.06,
            })}
            {lyric(cut(7), 1000, 286, 71, { step: -19, delay: 14 })}
          </>
        );
      case 182:
        return big(line, 887, 110, 77, { step: -16, motion: "slide" });
      case 186:
        return (
          <>
            {english("Have a", 956, 183, 238, -8)}
            {english("Try", 1040, 325, 280, -8, 5, sea)}
          </>
        );
      case 195:
        return (
          <>
            {lyric(cut(0, 4), 565, 488, 38, {
              gap: 14,
              loose: 16,
              tint: white,
              depth: 0,
            })}
            {strip(cut(4, 5), 715, 488, 40, 0, 3, white, black)}
            {lyric(cut(5), 779, 488, 43, { tint: white, depth: 0, delay: 7 })}
          </>
        );
      case 203:
        return lyric(line, 640, 488, 38, {
          gap: 11,
          loose: 29,
          tint: white,
          depth: 0,
        });
      case 214:
        return lyric(line, 906, 315, 76, { gap: 16, loose: 50, impact: true });
      case 218:
        return splitHook(-8, 321);
      case 227:
        return lyric(line, 865, 323, 48, { bow: -34, loose: 24, gap: 14 });
      case 234:
        return lyric(line, 837, 340, 59, { gap: 43, loose: -32 });
      // Verse 2. Crossing stripes, rail window, and the ticking clock.
      case 267:
        return (
          <>
            {strip(cut(0, 4), 306, 184, 54, -19, 0, white, black)}
            {strip(cut(4), 966, 340, 91, -19, 5, black, white)}
          </>
        );
      case 275:
        return (
          <>
            {strip(
              cut(0, 6),
              360 + drift * 20,
              229,
              42,
              0,
              0,
              black,
              white,
              true,
            )}
            {strip(cut(6), 255 + drift * 20, 320, 49, 0, 6, white, black, true)}
          </>
        );
      case 285:
        return (
          <>
            {strip(cut(0, 5), 337, 85, 54, -4, 0, black, white)}
            {strip(cut(5), 976, 446, 59, -4, 7, white, black)}
          </>
        );
      case 293:
        return (
          <>
            {ghost(cut(3), 1044, 219, 649, -7, sea)}
            <g
              transform={`translate(792 268) rotate(${slow * 42})`}
              opacity={entrance}
            >
              {Array.from({ length: 60 }, (_, i) => (
                <path
                  key={i}
                  transform={`rotate(${i * 6})`}
                  d={i % 5 ? "M0 -226v11" : "M0 -226v26"}
                  stroke={i % 5 ? sea : black}
                  strokeWidth={i % 5 ? 1 : 4}
                />
              ))}
            </g>
            <defs>
              <clipPath id={id}>
                <text
                  x="792"
                  y="383"
                  fontSize="332"
                  fontFamily={hei}
                  textAnchor="middle"
                  fontWeight="900"
                >
                  {cut(3)}
                </text>
              </clipPath>
            </defs>
            <g
              clipPath={`url(#${id})`}
              transform={`translate(0 ${44 * (1 - entrance)})`}
            >
              <rect x="595" width="400" height="536" fill={black} />
              <path
                transform={`rotate(${p * 360} 792 268)`}
                d="M792 268V-90L1130 56L1140 170Z"
                fill="#129cdb"
              />
            </g>
            {lyric(cut(0, 2), 255, 227, 66, { motion: "slide", gap: 16 })}
            {big(cut(2, 3), 464, 260, 194, { delay: 3 })}
          </>
        );
      case 299:
        return (
          <>
            {strip(cut(0, 3), 939, 158, 48, -6, 0, white, black)}
            {strip(cut(3, 5), 849, 288, 81, -6, 3, black, white)}
            {big(cut(5), 1075, 263, 81, {
              delay: 7,
              roll: -6,
              tint: sea,
              motion: "slide",
            })}
          </>
        );
      case 307:
        return (
          <g transform={`translate(${-60 * drift} ${-18 * lift})`}>
            {lyric(cut(0, 5), 410, 169, 51, {
              roll: -8,
              bow: 25,
              motion: "slide",
            })}
            {lyric(cut(5), 862, 343, 68, {
              roll: -9,
              bow: -16,
              motion: "rain",
              delay: 4,
            })}
          </g>
        );
      case 317:
        return (
          <>
            {strip(cut(0, 4), 305, 211, 79, -17, 0, black, white)}
            {strip(cut(4), 416, 355, 49, -17, 7, white, black)}
          </>
        );
      case 325:
        return (
          <>
            {ghost(cut(2), 919, 307, 621, 8, ice, 2.5)}
            <g transform={`translate(${-74 * slow} 0)`}>
              {trace("M570 85H177V450H485", ice, 0, 10, 4)}
            </g>
            <g transform={`translate(${74 * slow} 0)`}>
              {trace("M711 85H1103V450H764", ice, 0, 10, 4)}
            </g>
            {big(cut(0, 2), 404, 259, 163, { tint: white, motion: "split" })}
            {big(cut(2), 859, 270, 336, { delay: 4, tint: white, echo: true })}
          </>
        );
      case 337:
        return (
          <>
            {lyric(cut(0, 3), 337, 169, 59, {
              roll: -19,
              bow: 16,
              tint: ink,
              depth: 5,
            })}
            {lyric(cut(3), 946, 169, 59, {
              roll: 19,
              bow: 16,
              tint: ink,
              depth: 5,
              delay: 5,
            })}
          </>
        );
      case 353:
        return (
          <>
            {trace(
              `M0 220L${635 - 123 * lift} 249M1280 309L${645 + 123 * lift} 267`,
              sea,
              0,
              12,
              2,
            )}
            {lyric(cut(0, 2), 283 - 42 * p, 161, 85, { roll: 3, impact: true })}
            {lyric(cut(2), 940 + 42 * p, 365, 56, {
              roll: 4,
              loose: 13,
              delay: 5,
            })}
          </>
        );
      case 363:
        return (
          <>
            {column(cut(0, 4), 358, 211, 54, { gap: 14 })}
            {column(cut(4), 233, 302, 54, { gap: 14, delay: 8, tint: ice })}
          </>
        );
      case 371:
        return (
          <>
            {ghost(cut(1, 2), 83, 308, 628, 0, sea)}
            {ghost(cut(3, 4), 1197, 221, 628, 0, sea)}
            {big(cut(0, 4), 640, 179, 166, { motion: "split", gap: 13 })}
            {strip(cut(4), 640, 370, 69, -7, 7)}
          </>
        );
      // Second refrain. The repeated lines change from narrow columns to arcs and split frames.
      case 379:
        return (
          <>
            {ghost(cut(1, 2), 116, 264, 498, -7, ice)}
            {column(cut(0, 4), 277, 224, 64, { gap: 10 })}
            {column(cut(4), 1013, 299, 98, { gap: 10, delay: 4, impact: true })}
          </>
        );
      case 387:
        return (
          <>
            {lyric(cut(0, 6), 842, 128, 44, {
              gap: 10,
              roll: -6,
              motion: "slide",
            })}
            {big(cut(6, 7), 775, 292, 179, {
              echo: true,
              tint: sea,
              delay: 6,
              pulse: 0.05,
            })}
            {lyric(cut(7), 1032, 331, 66, { step: -25, delay: 12 })}
          </>
        );
      case 398:
        return (
          <>
            {column(cut(0, 1), 205, 138, 53)}
            {big(cut(1, 2), 324, 255, 159, { delay: 2 })}
            {big(cut(2), 967, 266, 159, { delay: 6, tint: ice })}
          </>
        );
      case 402:
        return (
          <>
            {trace(
              "M147 328Q285 155 461 160M798 394Q1016 381 1151 157",
              ice,
              0,
              21,
            )}
            {english("Have", 265, 205, 259, -14, 0)}
            {english("a", 412, 293, 72, -14, 3, ice)}
            {english("Try", 1004, 266, 295, -15, 5)}
          </>
        );
      case 411:
        return (
          <g transform={`translate(0 ${-20 * lift})`}>
            {strip(cut(0, 4), 507, 443, 46, -4, 0, white, black)}
            {strip(cut(4), 784, 423, 72, -4, 4, black, ice)}
          </g>
        );
      case 419:
        return (
          <>
            {strip(cut(0, 4), 329, 161, 43, 0, 0, white, black, true)}
            {strip(cut(4, 9), 240, 244, 44, 0, 4, black, white, true)}
            {column(cut(9), 123, 315, 96, {
              depth: 8,
              gap: 10,
              delay: 10,
              impact: true,
              tint: ice,
              pulse: 0.12,
              echo: true,
              face: hei,
            })}
          </>
        );
      case 430:
        return (
          <g transform={`translate(640 ${243 + 14 * lift})`}>
            {Array.from(line).map((ch, i) => {
              const crest = sin(p * PI * 2 - i * 0.8) * 21 * lift;
              const x = (i - 1) * (164 + 55 * p);
              const size = i ? 126 : 80;
              return (
                <g key={i} transform={`translate(${x} ${crest})`}>
                  {lyric(ch, 0, 0, size, {
                    delay: i * 2,
                    impact: true,
                    motion: "fall",
                    tint: i === 2 ? sea : black,
                  })}
                  <g
                    opacity={0.26 * lift}
                    transform={`translate(0 ${98 - 1.3 * crest}) skewX(-24) scale(1 -0.31)`}
                  >
                    {lyric(ch, 0, 0, size, {
                      delay: i * 2,
                      impact: true,
                      tint: sea,
                      depth: 0,
                    })}
                  </g>
                </g>
              );
            })}
          </g>
        );
      case 434:
        return (
          <>
            {english("Have a", 285, 159 + lift * 20, 329, 3, 0, black)}
            {english("Try", 941, 301 + lift * 26, 342, -11, 5, sea)}
          </>
        );
      case 443:
        return (
          <>
            {lyric(cut(0, 4), 741, 140, 46, { bow: 10, gap: 21, roll: -8 })}
            {lyric(cut(4), 983, 285, 72, {
              bow: -21,
              delay: 5,
              gap: 11,
              roll: -12,
            })}
          </>
        );
      case 450:
        return (
          <>
            {lyric(line, 640, 413, 50, {
              gap: 69,
              loose: -52,
              tint: white,
              depth: 4,
            })}
            {trace("M476 450L529 460L640 449L747 460L820 446", ice, 3, 44, 1)}
            {star(529, 460, 6 * go(5), ice)}
            {star(640, 449, 7 * go(15), white)}
            {star(747, 460, 6 * go(22), ice)}
          </>
        );
      // Bridge. A call, the crowd's reply, then the high held note clears the frame.
      case 643:
        return (
          <>
            {strip(cut(0, 2), 914, 141, 49, -7, 0, black, white)}
            {big(cut(2, 4), 916, 290, 117, { echo: true, delay: 2, roll: -7 })}
            {lyric(cut(4), 1115, 308, 53, { delay: 5 })}
          </>
        );
      case 647:
        return (
          <>
            {lyric(cut(0, 4), 382, 273, 76, {
              depth: 9,
              impact: true,
              bow: -24,
              tint: white,
              roll: -8,
              loose: 48,
            })}
            {big(cut(4), 909, 254, 184, {
              depth: 9,
              tint: white,
              echo: true,
              delay: 5,
              pulse: 0.07,
            })}
          </>
        );
      case 652:
        return (
          <>
            {lyric(cut(0, 3), 266, 208, 61, { step: 12, loose: 37 })}
            {lyric(cut(3), 988, 239, 132, {
              motion: "rise",
              impact: true,
              delay: 5,
            })}
          </>
        );
      case 691:
        return (
          <>
            {ghost(cut(4, 6), 241, 307, 337, 0, sea, 1.3)}
            {column(cut(0, 4), 437, 213, 41)}
            {column(cut(4), 304, 308, 77, { gap: 21, delay: 6, loose: 24 })}
          </>
        );
      case 699:
        return (
          <>
            {lyric(cut(0, 6), 337, 130, 51, { gap: 11, roll: -4, loose: 30 })}
            {lyric(cut(6, 8), 187, 265, 53, { delay: 5, vert: true })}
            {big(cut(8), 402, 311, 130, {
              delay: 11,
              echo: true,
              motion: "rise",
            })}
          </>
        );
      case 710:
        return (
          <>
            {lyric(cut(0), 640, 426, 66, {
              gap: 65,
              loose: 72,
              depth: 5,
              motion: "split",
              impact: true,
            })}
          </>
        );
      case 714:
        return (
          <g
            transform={`translate(640 268) rotate(${-12 + slow * 4}) scale(${1.18 - 0.26 * slow})`}
          >
            {trace("M-550 59H-155L-93 0H-36L-10 32H46", sky, 0, 16, 3)}
            {trace("M52 76Q238 37 551 62", ink, 5, 17, 3)}
            {english("Have a", -197 + 36 * slow, -39, 317, 0, 0, sky)}
            {english("Try", 228 - 38 * slow, -11, 350, 0, 4, ink)}
          </g>
        );
      case 718:
        return (
          <>
            {ghost(line, 641, 214, 432, -9, white, 2)}
            <g transform={`rotate(-8 640 267) translate(0 ${-22 * lift})`}>
              {trace(
                "M19 275H207L258 241L284 275H338M958 275H1012L1059 221L1106 275H1278",
                white,
                0,
                12,
                4,
              )}
              {big(line, 635, 264, 189, {
                echo: false,
                gap: 27,
                loose: 54,
                motion: "rise",
                tint: white,
                depth: 5,
              })}
              {star(1073, 123, 29 * go(4), white)}
              {star(272, 361, 17 * go(2), black)}
            </g>
          </>
        );
      // Last chorus. Poster lettering reaches the edge, then recedes to the star.
      case 723:
        return (
          <>
            {huge(cut(4, 5), 78, 271, 526, white)}
            {huge(cut(5), 1219, 242, 526, white)}
            {lyric(cut(0, 4), 273, 193, 62, {
              roll: -8,
              gap: 14,
              loose: 22,
              depth: 8,
            })}
            {big(cut(4), 990, 327, 141, {
              depth: 9,
              echo: true,
              delay: 5,
              roll: -7,
            })}
          </>
        );
      case 731:
        return (
          <>
            {lyric(cut(0, 5), 240, 153, 48, {
              roll: -9,
              loose: 22,
              step: -6,
              depth: 8,
            })}
            {lyric(cut(5, 6), 149, 311, 56, { delay: 4, depth: 8 })}
            {big(cut(6, 7), 306, 306, 156, {
              pulse: 0.055,
              tint: ice,
              delay: 7,
            })}
            {lyric(cut(7), 1084, 286, 78, {
              depth: 9,
              step: -39,
              gap: 12,
              impact: true,
              delay: 12,
            })}
          </>
        );
      case 742:
        return (
          <>
            {column(cut(0, 2), 253, 218, 77, { gap: 28, delay: 1 })}
            {big(cut(2), 978, 301, 169, { delay: 5, roll: 6 })}
          </>
        );
      case 746:
        return (
          <>
            {english("Have", 242, 228, 313, -9, 0)}
            {english("a", 379, 333, 75, -9, 3, sea)}
            {english("Try", 1008, 241, 331, -9, 6)}
            {trace("M860 351Q1007 278 1215 299", sea, 6, 15, 3)}
          </>
        );
      case 755:
        return (
          <>
            {strip(cut(0, 4), 279, 420, 47, -7, 0, white, black)}
            {strip(cut(4), 1010, 131, 79, 6, 4, white, sea)}
          </>
        );
      case 763:
        return (
          <>
            {lyric(cut(0, 4), 267, 191, 53, { roll: 4, loose: 15 })}
            {lyric(cut(4, 9), 287, 284, 47, { roll: 4, delay: 4 })}
            {big(cut(9), 990, 274, 125, {
              pulse: 0.11,
              roll: -7,
              delay: 9,
              echo: true,
            })}
          </>
        );
      case 774:
        return (
          <>
            {trace("M78 121Q223 315 402 351", sea, 0, 16, 3)}
            {lyric(cut(0, 1), 139, 120, 53, { depth: 6 })}
            {big(cut(1), 280, 215, 94, {
              roll: 20,
              step: 7,
              delay: 3,
              depth: 7,
            })}
          </>
        );
      case 778:
        return (
          <g
            transform={`translate(640 268) scale(${1 + 0.6 * p ** 5}) translate(-640 -268)`}
            opacity={1 - clamp((p - 0.84) * 6.25)}
          >
            {splitHook(0, 330)}
          </g>
        );
      case 787:
        return (
          <>
            {lyric(cut(0, 4), 300, 152, 55, {
              roll: -9,
              loose: 31,
              bow: 11,
              depth: 4,
              tint: black,
            })}
            {lyric(cut(4), 970, 165, 65, {
              roll: 12,
              bow: 9,
              gap: 26,
              delay: 5,
              depth: 4,
              tint: black,
            })}
          </>
        );
      case 794:
        return (
          <g transform={`translate(640 421) scale(${1 - 0.12 * p})`}>
            {lyric(line, 0, 0, 61, {
              gap: 54 + 34 * p,
              loose: -35,
              tint: white,
              depth: 4,
            })}
          </g>
        );
      default:
        return lyric(line, 640, k === "memory" ? 488 : 459, 42);
    }
  };
  return (
    <g opacity={gain} style={{ pointerEvents: "none" }}>
      {layout()}
    </g>
  );
}
