import { drawing } from "./Ink";
import { white, navy, cyan } from "./Playing";
import { star } from "./Tianyi";
const { abs, sin, cos, min, max, PI } = Math;
export const sat = (t: number) => min(1, max(0, t));
export const smooth = (v: number) => {
  const t = sat(v);
  return t * t * (3 - 2 * t);
};
export const sweep = (p: number) => 0.52 * p + 0.48 * smooth(p);
export type Lens = [number, number, number, number];
// Source cell, start and end framing (normalized center, zoom, roll), signed arc height.
type Move = [string, number, Lens, Lens, number];
const moves: Record<number, Move> = {
  240: ["city", 0, [0.37, 0.3, 1.73, -4], [0.531, 0.55, 1.12, 0], -0.042],
  261: ["city", 1, [0.62, 0.6, 1.46, -6], [0.39, 0.758, 1.91, 1], 0.064],
  267: ["city", 2, [0.49, 0.5, 2.32, -29], [0.5, 0.49, 1.05, 0], -0.052],
  275: ["city", 3, [0.42, 0.52, 1.27, 0], [0.566, 0.407, 1.54, 1.5], -0.074],
  285: ["rise", 0, [0.52, 0.48, 1.1, 2], [0.475, 0.5, 2.02, -7], 0.035],
  299: ["rise", 2, [0.4, 0.326, 1.64, -1], [0.468, 0.286, 1.82, 0], -0.016],
  317: ["rise", 3, [0.385, 0.307, 2.27, -1], [0.352, 0.334, 2.68, 0], -0.009],
  331: ["v11", 0, [0.47, 0.48, 1.07, -2], [0.599, 0.315, 1.61, 1], -0.04],
  337: ["roof", 0, [0.522, 0.511, 2.1, -4], [0.5, 0.5, 1.04, 0], -0.082],
  353: ["roof", 1, [0.405, 0.354, 1.62, 4], [0.564, 0.48, 1.22, -3], -0.075],
  363: ["roof", 2, [0.533, 0.447, 1.19, 0], [0.552, 0.65, 1.6, -3], -0.027],
  379: ["stage", 0, [0.5, 0.42, 1.17, 3], [0.5, 0.65, 2.18, -2], -0.032],
  387: ["stage", 1, [0.35, 0.43, 1.57, 3], [0.46, 0.354, 1.23, 0], -0.035],
  398: ["v11", 1, [0.49, 0.43, 1.43, 6], [0.487, 0.51, 1.055, 0], 0.024],
  402: ["coda", 1, [0.474, 0.52, 1.42, 7], [0.51, 0.425, 1.115, 0], -0.033],
  419: ["stage", 3, [0.558, 0.399, 1.29, 1], [0.429, 0.39, 1.33, -2], 0.06],
  443: ["roof", 3, [0.61, 0.59, 1.62, 3], [0.375, 0.5, 1.19, 0], -0.058],
  643: ["call", 0, [0.45, 0.328, 1.73, -6], [0.492, 0.46, 1.13, 0], 0.073],
  647: ["call", 1, [0.5, 0.602, 1.18, -2], [0.5, 0.494, 2.05, 6], 0.041],
  652: ["call", 2, [0.508, 0.416, 1.72, 4], [0.5, 0.5, 1.055, 0], -0.041],
  659: ["call", 3, [0.365, 0.344, 1.56, -5], [0.72, 0.589, 1.96, 4], -0.013],
  699: ["coda", 0, [0.596, 0.638, 1.67, 4], [0.564, 0.354, 1.35, 0], -0.038],
  731: ["v11", 2, [0.51, 0.436, 1.04, 0], [0.565, 0.386, 1.245, 1], -0.025],
  774: ["coda", 3, [0.5, 0.786, 2.24, -3], [0.5, 0.539, 1.036, 0], -0.008],
  805: ["city", 0, [0.74, 0.275, 2.3, 0], [0.342, 0.409, 1.69, -5], 0.051],
};
export function cell(name: string, i: number) {
  const h = name === "roof" ? 1280 / 2.3 : 640;
  return drawing(name + i, 1280, h);
}
// Keep all four corners inside one drawing even during a banked turn.
function lens(h: number, x: number, y: number, zoom: number, a: number) {
  const r = (a * PI) / 180,
    w = 640 * abs(cos(r)) + 268 * abs(sin(r)),
    v = 268 * abs(cos(r)) + 640 * abs(sin(r));
  const z = max(zoom, w / 628, v / (h / 2 - 12));
  const cx = max(w / z + 11, min(1280 * x, 1269 - w / z)),
    cy = max(v / z + 11, min(h * y, h - v / z - 11));
  return (
    "translate(640 268) rotate(" +
    a +
    ") scale(" +
    z +
    ") translate(" +
    -cx +
    " " +
    -cy +
    ")"
  );
}
export function plate(b: number, p: number, f: number) {
  if (!moves[b]) return null;
  const [name, i, a, d, arc] = moves[b];
  const t = [331, 285, 379, 731].includes(b)
    ? 0.64 * p + 0.36 * p ** 3
    : [337, 267, 643, 652, 774].includes(b)
      ? 0.31 * p + 0.69 * (1 - (1 - p) ** 3)
      : sweep(p);
  const at = (j: number) => a[j] + (d[j] - a[j]) * t;
  const bump = b === 331 ? sin((f * PI) / 4) * 0.019 : 0;
  const h = name === "roof" ? 1280 / 2.3 : 640;
  const spot: Record<number, number[]> = {
    285: [619, 331],
    363: [836, 369],
    402: [641, 263],
    419: [582, 221],
    774: [643, 518],
  };
  const light = spot[b];
  const y =
    (light?.[1] ?? 0) -
    (b === 774
      ? 174 * smooth((p - 0.57) / 0.35)
      : b === 402
        ? 390 * (1 - sat(p * 2.65)) ** 2
        : 0);
  const size =
    b === 774
      ? 37 +
        29 * t +
        175 * smooth((p - 0.56) / 0.38) +
        2550 * sat((p - 0.73) / 0.27) ** 4
      : b === 402
        ? 14 + 51 * smooth(p * 3)
        : b === 419
          ? 66
          : 19;
  return (
    <g
      transform={lens(h, at(0), at(1) + arc * sin(PI * t) + bump, at(2), at(3))}
    >
      {cell(name, i)}
      {light && (
        <g
          transform={`translate(${light[0]} ${y}) rotate(${b === 402 ? 95 * (1 - t) : 0})`}
        >
          {star(
            0,
            0,
            size * (1.2 + (b === 774 ? 0.04 : 0.17) * cos((f * PI) / 4)),
            cyan,
          )}
          {star(0, 0, size * 0.82, white)}
        </g>
      )}
    </g>
  );
}
export function print(
  name: string,
  i: number,
  x: number,
  y: number,
  w: number,
  a: number,
  blank = false,
) {
  const h = name === "roof" ? 1280 / 2.3 : 640;
  return (
    <g
      transform={`translate(${x} ${y}) rotate(${a}) scale(${w / 1280}) translate(-640 ${-h / 2})`}
    >
      <rect
        x="-12"
        y="-8"
        width="1356"
        height={h + 151}
        fill={navy}
        opacity=".32"
      />
      <rect x="-36" y="-36" width="1352" height={h + 150} fill={white} />
      {!blank && cell(name, i)}
      <rect
        width="1280"
        height={h}
        fill="none"
        stroke={white}
        strokeWidth="24"
      />
      <rect
        x="8"
        y="8"
        width="1264"
        height={h - 16}
        fill="none"
        stroke={navy}
        opacity=".47"
        strokeWidth="4"
      />
    </g>
  );
}
