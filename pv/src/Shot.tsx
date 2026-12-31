import { TitleCard } from "./TitleCard";
import { Easing } from "remotion";
import { Scenery, Wind } from "./Scenery";
import { TypeMotion } from "./TypeMotion";
import { CameraV7 } from "./CameraV7";
import { Projector } from "./Projector";
const gliding = Easing.bezier(0.15, 0.75, 0.24, 1);
const glideIn = Easing.bezier(0.53, 0.03, 0.16, 0.98);
const settle = Easing.bezier(0.27, 1.22, 0.52, 1);
const arc = Easing.bezier(0.16, 0.63, 0.42, 1);
import { useCurrentFrame, useVideoConfig } from "remotion";
import { girl, front, portrait, palm, star, ink, paper, blue } from "./Tianyi";
const list = (n: number, fn: (i: number) => React.ReactNode) =>
  Array.from({ length: n }, (_, i) => <g key={i}>{fn(i)}</g>);
const { sin, cos, PI } = Math;
export const Shot = ({ k, b }: { k: string; b: number }) => {
  const localF = useCurrentFrame(),
    localP = localF / (useVideoConfig().durationInFrames - 1);
  const continuous = b === 91 || b === 101;
  const f = localF + (b === 101 ? 80 : 0),
    t = f / 8,
    p = continuous ? f / 191 : localP,
    q = continuous
      ? p * p * (3 - 2 * p)
      : k === "reach" || k === "palm"
        ? settle(p)
        : k === "fly"
          ? arc(p)
          : k === "face"
            ? gliding(p) * 0.7 + 0.3 * p
            : glideIn(p);
  const is = (...names: string[]) => names.includes(k),
    dark =
      is(
        "count",
        "end",
        "stage",
        "orbit",
        "fade",
        "hole",
        "echo",
        "sky",
        "after",
      ) ||
      b === 443 ||
      b === 513 ||
      b === 577;
  const c = dark ? paper : ink,
    bg = dark ? ink : paper,
    r = 18 + 2 * cos(t * PI);
  const sky = is(
    "sky",
    "after",
    "orbit",
    "stage",
    "fly",
    "echo",
    "front",
    "give",
  );
  const running = is("run", "rain", "street") || b === 545;
  const hand = is("reach", "fade", "palm"),
    close = is("face", "wave"),
    tiny = is("small", "road", "sky", "after");
  const x = running
    ? 268 + 197 * (0.58 * p + 0.42 * glideIn(p))
    : tiny
      ? 380
      : close
        ? 365
        : 640;
  const y = tiny
    ? 424
    : close
      ? 260 + 274 * (k === "face" ? 4.65 + q * 0.45 : 2)
      : is("fly")
        ? 481 - 128 * q - 51 * sin(p * PI) + 20 * p ** 4
        : 420;
  const scale = tiny
    ? b === 805
      ? 0.38 - 0.18 * gliding(p)
      : 0.35
    : close
      ? k === "face"
        ? 4.65 + q * 0.45
        : 2
      : is("fly")
        ? 0.81
        : 0.91;
  const sx = continuous
    ? 890 - 72 * sin(PI * p) ** 2
    : b === 4
      ? 280 + 612 * q
      : b === 691
        ? 456
        : b === 643
          ? 735
          : b === 805
            ? 910
            : b === 131
              ? 640 + 245 * cos(PI * p)
              : running
                ? 720 + 173 * gliding(p) + 25 * sin(t * 0.62)
                : 890;
  const sy =
    b === 4
      ? 213 - 94 * q - 57 * sin(q * PI)
      : b === 131
        ? 270 - 147 * sin(PI * p)
        : is("fly", "thorn")
          ? 268 - 121 * q - 36 * sin(PI * p)
          : tiny
            ? 202
            : (k === "face" || k === "wave"
                ? 186
                : k === "road" || k === "small"
                  ? 164
                  : 228) +
              19 * sin(t * 0.68) +
              7 * cos(t * 1.03);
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
        fill={c}
      >
        <CameraV7 b={b} k={k} f={localF} p={localP}>
          <rect width="1280" height="536" fill={bg} />
          <Scenery
            {...{
              k: continuous ? "face" : k,
              b: continuous ? 91 : b,
              f,
              p,
              q,
              dark,
              running,
            }}
          />
          {sky &&
            list(85, (i) =>
              star(
                (i * 379 + 33 * p) % 1280,
                (i * i * 31 + 73 * i) % 535,
                1.2 + ((i * 17) % 6) * (0.6 + 0.38 * sin(i + t)),
                i % 4 ? c : blue,
              ),
            )}
          {is("count") &&
            list(
              4,
              (i) =>
                i <= Math.floor(t) && (
                  <path
                    transform={`rotate(${i * 90} 640 268)`}
                    fill={i === 3 ? blue : c}
                    d="M640 202L649 259L640 251L631 259Z"
                  />
                ),
            )}
          {is("title") && (
            <>
              <TitleCard f={f} outro={b === 820} />
              <path d={`M0 315H${1280 * q}`} stroke={blue} strokeWidth="2" />
              {star(b === 20 ? 1280 * q : 875, b === 20 ? 315 : 218, 26)}
            </>
          )}
          {is("city", "street") &&
            list(54, (i) => {
              const h = (95 + ((i * i * 83) % 337)) * (b === 240 ? q : 1),
                u = ((i * 157 + 9000 - t * (i % 2 ? 92 : 42)) % 1500) - 90;
              return (
                <g opacity={i % 2 ? 0.13 : 0.26}>
                  <rect x={u} y={425 - h} width={30 + (i % 6) * 9} height={h} />
                  <path
                    d={`M${u + 8} 412v-${h * 0.9}`}
                    stroke={paper}
                    strokeWidth="6"
                    strokeDasharray="9 7"
                  />
                </g>
              );
            })}
          {(tiny || running || is("city", "thorn", "cage", "stage")) && (
            <>
              <path d="M0 425H1280" stroke={c} />
              <path
                d={`M0 425H${running ? x + 75 : 1280 * q}`}
                stroke={blue}
                strokeWidth="3"
              />
            </>
          )}
          {running && (
            <path
              d="M0 436H1280"
              stroke={c}
              strokeWidth="2"
              opacity=".24"
              strokeDasharray="26 370 8 124"
              strokeDashoffset={f * 27 - 197 * (0.58 * p + 0.42 * glideIn(p))}
            />
          )}
          {running && <Wind f={f} dark={dark} />}
          {is("road") &&
            list(13, (i) => (
              <path
                d={`M380 424Q700 422 1280 ${424 + (i - 9) * 44 * (b === 317 ? 1 - q : q)}`}
                fill="none"
                stroke={ink}
                opacity=".35"
              />
            ))}
          {is("rain") &&
            list(130, (i) => (
              <path
                d={`M${((i * 181 + 5000 - f * 18) % 1460) - 100} ${((i * i * 37 + f * 11) % 630) - 60}l-90 55`}
                stroke={ink}
                opacity={0.12 + (i % 5) * 0.05}
              />
            ))}
          {is("thorn") &&
            list(36, (i) => (
              <path
                d={`M${i * 39 - 10} 536l${(-i % 5) * 19} -${100 + ((i * 71) % 310) * (b === 347 ? 1 - q : q)}l${(i % 5) * 19 + 56} 410Z`}
                opacity=".34"
              />
            ))}
          {is("stage", "wave", "echo", "orbit", "hole") &&
            list(9, (i) => (
              <circle
                cx={is("wave") ? 432 : b === 675 ? 1000 : 640}
                cy="268"
                r={
                  k === "hole"
                    ? 160 + 240 * (1 - q) + i * 7
                    : (t * 42 + i * 91 + 16 * sin(t * 0.6)) % 820
                }
                fill="none"
                stroke={i % 3 ? c : blue}
                opacity={0.21 * (b === 101 ? Math.min(1, localF / 12) : 1)}
                strokeWidth={i % 3 ? 1 : 2}
              />
            ))}
          {is("stage") && (
            <path
              d={`M580 0H700L${900 + 400 * q} 425H${380 - 400 * q}Z`}
              fill={paper}
              opacity=".14"
            />
          )}
          {is("orbit", "echo") &&
            list(38, (i) => {
              const a = i * 2.4 + t * 0.36 + 3.5 * q,
                d = is("orbit") ? 1 - q : 1;
              return star(
                640 + cos(a) * d * (211 + i * 10),
                265 + d * sin(a) * (130 + i * 3),
                5 + (i % 10),
                i % 3 ? blue : c,
              );
            })}
          {is("memory") && <Projector f={f} b={b} p={p} />}
          {close &&
            (continuous
              ? portrait(365, q, false)
              : portrait(x + 23 * (q - 0.5), q, is("wave")))}
          {!hand &&
            !close &&
            !is("count", "title", "end", "memory", "front", "give") &&
            girl(
              x,
              y,
              scale,
              t,
              c,
              bg,
              running
                ? "run"
                : is("fly")
                  ? "fly"
                  : is("stage", "orbit")
                    ? "reach"
                    : "still",
            )}
          {running && <Wind f={f} dark={dark} near />}
          {is("cage") &&
            list(14, (i) => (
              <rect
                x={
                  640 +
                  (i < 7 ? -1 : 1) *
                    (87 +
                      (i % 7) * 90 +
                      480 *
                        (1 -
                          glideIn(
                            Math.max(
                              0,
                              Math.min(1, (p - (i % 7) * 0.03) * 1.24),
                            ),
                          ))) -
                  (9 + q * 17)
                }
                width={18 + 34 * q}
                height="536"
              />
            ))}
          {hand && (
            <g
              transform={`translate(${-140 + 140 * q} ${50 - 50 * q - 14 * sin(p * PI)}) rotate(${2.3 * sin(p * PI)} 426 300)`}
            >
              {palm(dark)}
              {star(
                665 +
                  (b === 186
                    ? 320 * p ** 3
                    : b === 147
                      ? 82
                      : b === 714
                        ? 145 * q
                        : 0),
                b === 186
                  ? 164 - 98 * p ** 3
                  : b === 363
                    ? 80 + 122 * glideIn(p) + 4 * sin(6 * PI * p) * p
                    : 176,
                (b === 461 ? 1 - q : 1) * (49 + 4 * sin(t * 2)),
              )}
              {b === 461 && (
                <path
                  d="M665 121L680 176L665 231L650 176Z"
                  fill="none"
                  stroke={blue}
                />
              )}
            </g>
          )}
          {is("front", "give") && (
            <>
              {front(t)}
              {star(
                640,
                425,
                is("give")
                  ? 60 + 1800 * p ** 5.7
                  : b === 774
                    ? 32 + 28 * settle(p)
                    : 31 + sin(t) * 3,
              )}
            </>
          )}
          {!hand &&
            !is("front", "give", "count", "title", "end", "memory") &&
            b !== 513 &&
            b !== 214 &&
            star(sx, sy, k === "after" ? 145 - 65 * q : k === "small" ? 8 : r)}
          {is("end") && star(640, 268, 19 * (1 - q))}
        </CameraV7>
        <TypeMotion frame={localF + b * 8} k={k} dark={dark} b={b} />
      </svg>
    </svg>
  );
};
