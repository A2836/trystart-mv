import { blue, ink, paper, star } from "./Tianyi";
const { cos, sin, PI } = Math;
const loop = (n: number, fn: (i: number) => React.ReactNode) =>
  Array.from({ length: n }, (_, i) => <g key={i}>{fn(i)}</g>);
const mod = (n: number, d: number) => ((n % d) + d) % d;
type Scene = {
  k: string;
  b: number;
  dark: boolean;
  running: boolean;
  f: number;
  p: number;
  q: number;
};
const cloud =
  "M-226 0Q-194 -6 -150 -6Q-128 -22 -97 -14Q-76 -40 -33 -31C-12 -77 63 -77 80 -31Q113 -41 131 -19Q158 -22 167 -9Q201 -8 249 0Z";
const ridge =
  "M0 0L0 -60L61 -82L145 -73L262 -128L314 -115L333 -120L452 -76L539 -87L590 -68L667 -77L816 -149L853 -135L895 -141L1040 -69L1197 -95L1280 -60V0Z";
function Landscape({ f, dark, running, k, b, q }: Scene) {
  const tone = dark ? "#9bc5ea" : "#5e7286",
    drift = running ? f : 0.12 * f;
  return (
    <>
      <circle
        cx={b === 83 ? 380 : 880 - q * 46}
        cy={k === "rain" ? 290 : 178 + 38 * q}
        r={k === "sky" ? 110 : 148}
        fill={dark ? "#93dcff" : "white"}
        opacity={dark ? 0.12 : 0.76}
      />
      {loop(9, (i) => (
        <path
          d={cloud}
          fill={dark ? "#799abe" : "#ffffff"}
          opacity={dark ? 0.09 : 0.73}
          transform={`translate(${mod(i * 613 - drift * (1 + (i % 3)), 2100) - 405} ${48 + i * 43}) scale(${0.38 + (i % 4) * 0.35} ${0.36 + (i % 3) * 0.29})`}
        />
      ))}
      {loop(3, (i) => (
        <g
          opacity={0.12 + i * 0.075}
          fill={tone}
          transform={`translate(${-mod(drift * (1.6 + 2 * i) + i * 347, 1280)} 425) scale(1 ${1.15 - 0.39 * i})`}
        >
          <path d={ridge} />
          <path d={ridge} transform="translate(1280 0)" />
        </g>
      ))}
      {(running || k === "road") &&
        k !== "street" &&
        loop(6, (i) => {
          const x = mod(i * 317 + 67 - drift * 5.5, 1902) - 258;
          return (
            <g
              fill={tone}
              opacity={dark ? 0.23 : 0.32}
              transform={`translate(${x} 411) scale(${0.36 + ((i * 5) % 7) / 10})`}
            >
              <path d="M-5 0L-1 -139H1L5 0Z" />
              <g transform={`translate(0 -139) rotate(${i * 37 + f * 1.45})`}>
                {loop(3, (j) => (
                  <path
                    transform={`rotate(${j * 120})`}
                    d="M-2 1L-5 -22Q-5 -43 1 -85L2 1Z"
                  />
                ))}
              </g>
            </g>
          );
        })}
      <path
        d="M0 426H1280V536H0Z"
        fill={dark ? "#07101e" : "#fcfcf9"}
        opacity=".72"
      />
      {loop(24, (i) => (
        <path
          d={`M${mod(97 * i - drift * (2 + (i % 7) * 2), 1490) - 172} ${433 + ((i * 41) % 104)}h${38 + (i % 5) * 25}`}
          stroke={tone}
          opacity={0.09 + (i % 4) * 0.045}
          strokeWidth={0.9 + (i % 3)}
        />
      ))}
    </>
  );
}
export function Wind({
  f,
  dark,
  near = false,
}: {
  f: number;
  dark: boolean;
  near?: boolean;
}) {
  return (
    <g>
      {loop(near ? 10 : 42, (i) => {
        const j = i + (near ? 47 : 0),
          speed = (near ? 61 : 17) + ((j * 11) % 29);
        const x =
          mod(j * 379.8 - f * speed - 6 * sin((f * PI) / 4), 2070) - 435;
        const y = near
          ? i % 2 === 0
            ? 22 + i * 9
            : 389 + i * 14
          : (j * 173.4 + 19) % 451;
        const len = near ? 230 + i * 37 : 66 + ((j * 59) % 265);
        return (
          <path
            transform={`translate(${x} ${y})`}
            d={`M0 0L${len} ${-j % 4}L${len * 0.66} ${near ? 4 : 1.6}Z`}
            opacity={near ? 0.38 : 0.09 + (i % 4) * 0.048}
            fill={j % 5 === 0 ? blue : dark || near ? paper : ink}
          />
        );
      })}
    </g>
  );
}
export function Scenery(props: Scene) {
  const { k, b, dark, running, f, q, p } = props;
  const is = (...a: string[]) => a.includes(k);
  if (is("count", "end", "memory")) return null;
  const land =
    running || is("road", "small", "sky", "after", "thorn", "city", "cage");
  const performance = is(
    "stage",
    "fly",
    "echo",
    "orbit",
    "hole",
    "front",
    "give",
  );
  const accent = dark ? "#91d9ff" : "#378abe";
  return (
    <>
      <defs>
        <linearGradient id={"wash" + b} x1="0" x2=".28" y1="0" y2="1">
          <stop stopColor={dark ? "#0c1122" : land ? "#c3d5e1" : "#e2e6e8"} />
          <stop offset=".72" stopColor={dark ? "#243149" : paper} />
          <stop offset="1" stopColor={dark ? "#131822" : "#e1e6e9"} />
        </linearGradient>
        <radialGradient id={"sun" + b}>
          <stop
            stopColor={dark ? "#5daee4" : "#fff"}
            stopOpacity={dark ? 0.26 : 0.98}
          />
          <stop
            offset="1"
            stopColor={dark ? "#5daee4" : "white"}
            stopOpacity="0"
          />
        </radialGradient>
      </defs>
      <rect width="1280" height="536" fill={`url(#wash${b})`} />
      {land && <Landscape {...props} />}
      {!land && (
        <ellipse
          cx={performance ? 640 : 550 + 100 * q}
          cy="243"
          rx="674"
          ry="413"
          fill={`url(#sun${b})`}
        />
      )}
      {!land && !performance && (
        <>
          <g
            transform={`translate(${is("title") ? 640 : 361 + 38 * q} ${is("title") ? 268 : 240}) rotate(${p * 23})`}
            fill="none"
            stroke={accent}
          >
            {loop(5, (i) => (
              <circle
                r={193 + 42 * i + q * 26}
                opacity={0.1 + 0.027 * i}
                strokeWidth={i === 3 ? 3 : 1}
                strokeDasharray={
                  i === 3 ? "1 10" : i === 2 ? "107 28 3 18" : "none"
                }
              />
            ))}
          </g>
          {loop(3, (i) => (
            <path
              d={`M-80 ${397 + i * 23} Q${620 + 135 * q} ${566 - i * 45} 1360 ${10 + 155 * i + 48 * sin(f * 0.022 + i)}`}
              stroke={accent}
              opacity=".14"
              fill="none"
            />
          ))}
          {loop(22, (i) => (
            <g opacity={0.28 + (i % 4) * 0.08}>
              {star(
                mod(i * 337 + f * 0.64, 1320) - 15,
                mod(i * 197 - f * (0.16 + 0.03 * (i % 6)), 552),
                2 + (i % 6),
                i % 3 ? accent : blue,
              )}
            </g>
          ))}
        </>
      )}
      {performance && (
        <>
          {loop(5, (i) => (
            <path
              d={`M${135 + i * 252} 0l${-274 + 245 * sin(i * 1.6 + f * 0.024)} 536h${115 + 32 * i}L${153 + i * 252} 0Z`}
              fill={dark ? "#b1dfff" : "#7daac8"}
              opacity={0.042 + (i % 2) * 0.034}
            />
          ))}
          {loop(3, (i) => (
            <ellipse
              transform={`rotate(${-22 + i * 15 + q * 13} 640 270)`}
              cx="640"
              cy="270"
              rx={450 + i * 174}
              ry={95 + i * 66}
              fill="none"
              stroke={accent}
              opacity=".27"
              strokeWidth="1.25"
              strokeDasharray={i === 0 ? "3 8" : "none"}
            />
          ))}
          {is("stage", "orbit") &&
            loop(47, (i) => (
              <path
                d={`M${19 + i * 27} 536v-${13 + Math.abs(sin(i * 0.43 + f * 0.13) * cos(i * 0.082)) * 69 + 17 * (1 + cos((f * PI) / 4))}`}
                stroke={i % 4 ? paper : blue}
                strokeWidth="13"
                opacity=".16"
              />
            ))}
        </>
      )}
      {dark &&
        loop(4, (i) => (
          <g
            transform={`translate(${mod(354 * i + f * 0.26, 1440) - 67} ${54 + i * 108}) rotate(${i * 42})`}
            opacity=".38"
            fill={paper}
          >
            <path
              d="M0 0L36 -29L118 8L185 -52L233 -41"
              fill="none"
              stroke={paper}
              opacity=".46"
            />
            {[
              [0, 0],
              [36, -29],
              [118, 8],
              [185, -52],
              [233, -41],
            ].map(([cx, cy]) => (
              <circle key={cx} cx={cx} cy={cy} r={cx === 118 ? 3 : 2} />
            ))}
          </g>
        ))}
    </>
  );
}
