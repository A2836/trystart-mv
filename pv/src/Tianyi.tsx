import { stride } from "./Stride";
export const blue = "#24aff5",
  ink = "#121b30",
  paper = "#fafaf6";
export const star = (x: number, y: number, s: number, c = blue) => (
  <path
    transform={`translate(${x} ${y}) scale(${s / 100})`}
    fill={c}
    d="M0 -117C10 -31 27 -9 90 0C27 9 10 31 0 117C-10 31 -27 9 -90 0C-27 -9 -10 -31 0 -117"
  />
);
import { drawing } from "./Ink";
function sprite(
  name: string,
  x: number,
  y: number,
  w: number,
  h: number,
  cols = 1,
  rows = 1,
  index = 0,
  light = false,
) {
  return (
    <svg x={x} y={y} width={w} height={h} overflow="hidden">
      <g
        transform={`translate(${-w * (index % cols)} ${-h * Math.floor(index / cols)})`}
      >
        {drawing(name + "0", w * cols, h * rows, light)}
      </g>
    </svg>
  );
}
export function girl(
  x: number,
  y: number,
  s: number,
  t: number,
  c: string,
  _bg: string,
  pose = "still",
) {
  if (pose === "run") return stride(x, y, s, t, c === paper);
  const frame = pose === "fly" || pose === "reach" ? 3 : 0;
  const w = s * [322, 330, 320, 333][frame];
  const lift = 0;
  return sprite(
    "poses",
    x - w * [0.53, 0.55, 0.56, 0.53][frame],
    y + 4 - w * [0.958, 0.92, 0.97, 0.94][frame] - lift,
    w,
    w,
    2,
    2,
    frame,
    c === paper,
  );
}
export function portrait(x: number, q: number, wave: boolean) {
  const h = wave ? 570 - 18 * q : 550 + 31 * q;
  return sprite(
    "portraits",
    x - 0.36 * h,
    548 - h * 0.956,
    h * 0.75,
    h,
    2,
    1,
    0,
  );
}
export function front(t: number) {
  const h = 560 + 3 * Math.sin(t * 0.55);
  return sprite(
    "portraits",
    640 - 0.375 * h,
    548 - 0.955 * h,
    h * 0.75,
    h,
    2,
    1,
    1,
  );
}
export function palm(light: boolean) {
  return sprite("hand", -10, 60, 860, 430, 1, 1, 0, light);
}
