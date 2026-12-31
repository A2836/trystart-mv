import { BassHand, PickingHand, PianoLeft, PianoRight } from "./Hands";
import { drawing, Cut } from "./Ink";
import { star } from "./Tianyi";
const { sin, cos, PI, abs, floor } = Math;
export const navy = "#11192c",
  white = "#fafaf6",
  cyan = "#24aff5";
export const times = (n: number, fn: (i: number) => React.ReactNode) =>
  Array.from({ length: n }, (_, i) => <g key={i}>{fn(i)}</g>);
export const sheet = (name: string, n: number, cut?: string) => (
  <Cut points={cut}>{drawing(name + n, 887, 443.5)}</Cut>
);
export type Beat = {
  g: number;
  hit: number;
  low: number;
  high: number;
  b: number;
};
export function Strings({ v, mode }: { v: Beat; mode: string }) {
  const { g, hit, low, b } = v,
    bass = mode === "pluck",
    macro = mode === "strings";
  const count = bass ? 4 : 6,
    strum = sin((PI * g) / (b < 514 ? 5 : 3) + 0.3),
    r = bass ? low : hit;
  return (
    <>
      <rect width="887" height="444" fill={navy} />
      <g transform={`rotate(${bass ? -15 : -18} 452 259)`}>
        <path
          d="M-170 -100H977L870 116Q780 168 639 154L399 160Q336 159 283 209L141 478L-200 449Z"
          fill={white}
        />
        <path
          d="M0 477Q73 201 324 166L688 153L644 379Q504 427 248 470Z"
          fill={bass ? navy : white}
          stroke={navy}
          strokeWidth="5"
        />
        {times(3, (i) => (
          <g transform={`translate(${53 + i * 268} 173) skewX(-12)`}>
            <rect
              width={i === 0 ? 86 : 63}
              height="203"
              rx="15"
              fill={navy}
              stroke={white}
              strokeWidth="3"
            />
            {times(count, (j) => (
              <circle
                cx="33"
                cy={30 + (146 * j) / (count - 1)}
                r="8"
                fill="#b1c9de"
                stroke={navy}
                strokeWidth="2"
              />
            ))}
          </g>
        ))}
        <rect
          x="698"
          y="176"
          width="300"
          height="197"
          fill={navy}
          stroke={white}
          strokeWidth="5"
        />
        {times(5, (i) => (
          <path d={`M${711 + i * 64} 182v186`} stroke={white} strokeWidth="5" />
        ))}
        {times(count, (i) => {
          const y = 203 + (i * 146) / (count - 1),
            strike = (i + floor(g / 4)) % count;
          const amp =
            (0.9 + r * 10 + (strike === 0 ? 5 : 0)) *
            sin(g * 2.4 + i) *
            (bass ? 0.75 : 1);
          const d = `M-170 ${y} Q234 ${y + amp * 2} 470 ${y} T1090 ${y}`;
          return (
            <>
              <path
                d={d}
                fill="none"
                stroke={navy}
                strokeWidth={bass ? 12 : 6}
              />
              <path
                d={d}
                fill="none"
                stroke={strike === 0 ? cyan : "#e1ebf5"}
                strokeWidth={bass ? 8 : 3}
              />
              {bass && (
                <path
                  d={d}
                  fill="none"
                  stroke="#51627b"
                  strokeWidth="6"
                  strokeDasharray="1 3"
                />
              )}
              <path
                d={`M0 ${y}q232 ${-amp * 3} 470 0t420 0`}
                fill="none"
                stroke={cyan}
                opacity=".55"
                strokeWidth="2"
              />
            </>
          );
        })}
      </g>
      <g
        transform={`translate(${macro ? 400 + 114 * sin(g * 0.039) : bass ? 419 : 497} ${macro ? 259 : bass ? 327 : 320 + strum * 45})`}
      >
        {star(0, 0, 9 + r * 36, cyan)}
        {star(0, 0, 4 + r * 18, white)}
        {times(7, (i) => (
          <path
            d={`M10 0L${30 + hit * (26 + i * 11)} -3L24 1Z`}
            transform={`rotate(${i * 53 + g * 3})`}
            fill={cyan}
            opacity={hit}
          />
        ))}
      </g>
      {!macro && (
        <g
          transform={
            bass
              ? `translate(${4 * sin(g * 0.28)} ${-23 + strum * 10}) rotate(${strum * 4 - 3} 238 150)`
              : `translate(0 -52) rotate(${-4 + strum * (b < 514 ? 6 : 10)} 173 206)`
          }
        >
          {bass ? <BassHand s={strum} /> : <PickingHand />}
        </g>
      )}
    </>
  );
}
export function Piano({ v }: { v: Beat }) {
  const { g, high, hit } = v,
    beat = (PI * g) / 4;
  return (
    <>
      <rect width="887" height="444" fill={navy} />
      <g transform="translate(-93 144) rotate(-11 530 140) skewX(-18)">
        <rect y="8" width="1300" height="285" fill="#1a2946" />
        <path d="M0 31H1300" stroke={cyan} strokeWidth="8" />
        {times(24, (i) => {
          const amp =
            Math.max(0, cos(beat + i * 2.4)) *
            ([6, 7, 9, 10, 13, 16, 17, 18, 19].includes(i) ? 1 : 0);
          return (
            <g transform={`translate(${i * 53} ${42 + amp * 14})`}>
              <rect
                width="50"
                height="310"
                rx="3"
                fill={amp > 0.74 ? cyan : white}
              />
              <path
                d="M4 12V303H49"
                fill="none"
                stroke="#bcc9dc"
                strokeWidth="4"
              />
            </g>
          );
        })}
        {times(
          23,
          (i) =>
            ![2, 6].includes(i % 7) && (
              <path
                transform={`translate(${i * 53 + 35} 38)`}
                d="M0 0H32V179L24 195H-8V20Z"
                fill={navy}
              />
            ),
        )}
      </g>
      {star(374 + 33 * sin(g * 0.16), 365, 10 + high * 18, cyan)}
      {star(751, 256, 10 + hit * 15, cyan)}
      <g
        transform={`translate(${20 * sin(g * 0.16)} ${-65 - 11 * cos(beat)}) rotate(${3 * sin(beat)} 240 152)`}
      >
        <PianoLeft />
      </g>
      <g
        transform={`translate(${8 * cos(g * 0.58)} ${-21 + 12 * cos(beat)}) rotate(${-4 * sin(beat)} 643 138)`}
      >
        <PianoRight />
      </g>
    </>
  );
}
export function Percussion({ v, metal }: { v: Beat; metal: boolean }) {
  const { g, high, hit, b } = v;
  const rate = b >= 606 ? 3 : 4,
    phase = ((g - (b - 460) * 8) % rate) / rate;
  const force = Math.max(high, hit, 0.7 * Math.exp(-phase * 6));
  return (
    <g>
      <rect width="887" height="444" fill={navy} />
      {times(14, (i) => (
        <path
          d={`M${i * 74 - 125} -5l-163 540h${i % 3 ? 5 : 50}l240 -540Z`}
          fill={i % 3 ? white : cyan}
          opacity=".17"
        />
      ))}
      {metal ? (
        <g
          transform={`translate(435 217) rotate(${-9 + 7 * force * sin(g * 1.4)})`}
        >
          <path d="M-8 -105H8V493H-8Z" fill={white} />
          <ellipse cy="7" rx="423" ry="115" fill={cyan} />
          <ellipse rx="423" ry="115" fill={white} />
          {times(21, (i) => (
            <ellipse
              rx={73 + i * 17}
              ry={19 + i * 4.6}
              fill="none"
              stroke={navy}
              opacity={i % 5 ? 0.22 : 0.95}
              strokeWidth={i % 5 ? 1 : 2.2}
            />
          ))}
          <path
            d="M-389 -33L-90 -15L-222 -92L-58 -42L-18 -24L-148 -14L-247 39L-168 0ZM62 12L346 64L210 17L402 -7L201 -25Z"
            fill={navy}
          />
          <ellipse rx="79" ry="26" fill={navy} />
          <path d="M-9 -80H9V0H-9Z" fill={white} />
          <rect
            x="-36"
            y="-60"
            width="72"
            height="37"
            rx="11"
            fill={navy}
            stroke={white}
            strokeWidth="4"
          />
        </g>
      ) : (
        <g transform={`translate(440 ${246 + force * 4})`}>
          <path
            d="M-371 0V140A371 120 0 0 0 371 140V0"
            fill={navy}
            stroke={white}
            strokeWidth="6"
          />
          {times(7, (i) => (
            <rect
              x={351 * cos((i * PI) / 6) - 9}
              y={117 * sin((i * PI) / 6)}
              width="18"
              height="120"
              rx="5"
              fill={white}
            />
          ))}
          <ellipse
            rx="373"
            ry="149"
            fill={navy}
            stroke={white}
            strokeWidth="10"
          />
          <ellipse rx="352" ry="134" fill={white} />
          {times(4, (i) => (
            <ellipse
              rx={43 + phase * 158 + i * 39}
              ry={18 + phase * 62 + i * 15}
              stroke={cyan}
              strokeWidth={4 - i * 0.8}
              opacity={1 - phase}
              fill="none"
            />
          ))}
        </g>
      )}
      {times(metal ? 1 : 2, (i) => {
        const travel =
            ((g - (b - 460) * 8 + i * rate) % (rate * 2)) / (rate * 2),
          rise = Math.pow(sin(PI * travel), 1.15);
        const x = metal ? 190 : 390 + i * 100,
          y = metal ? 197 : 242;
        return (
          <g
            transform={`translate(${x} ${y}) scale(${i ? 1 : -1} 1) rotate(${rise * 23} 432 -299)`}
          >
            <path
              d="M0 0L563 -378"
              stroke={navy}
              strokeWidth="28"
              strokeLinecap="round"
            />
            <path
              d="M-5 -4L40 -36L578 -405L594 -371L45 -21L4 8Z"
              fill={white}
            />
            <ellipse rx="18" ry="11" fill={white} />
            {star(0, 0, 14 + 35 * force, cyan)}
          </g>
        );
      })}
      {times(23, (i) => {
        const t = (phase + i * 0.41) % 1;
        return (
          <path
            transform={`translate(${(metal ? 190 : 446) + sin(i * 37) * 470 * t} ${214 - 240 * t * (0.4 + abs(cos(i))) - 30 * t}) rotate(${i * 31})`}
            d="M-2 0L0 -17L4 6Z"
            fill={i % 3 ? cyan : white}
            opacity={1 - t}
          />
        );
      })}
    </g>
  );
}
