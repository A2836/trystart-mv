import { drawing, Cut } from "./Ink";
// Angles from vertical. Offset the far leg by eight frames.
const thigh = [
  -36, -30, -22, -9, 11, 31, 43, 49, 46, 32, 13, -12, -38, -55, -57, -49,
];
const shin = [-11, 7, 24, 35, 40, 43, 47, 57, 72, 93, 108, 112, 94, 61, 28, 1];
const foot = [-10, 0, 0, 5, 16, 34, 49, 61, 69, 78, 86, 78, 56, 27, 3, -13];
const height = [311, 317, 314, 309, 311, 319, 327, 323];
const arm = [
  57, 47, 30, 8, -16, -36, -47, -50, -46, -38, -23, 0, 24, 45, 58, 62,
];
const wrist = [
  -52, -59, -68, -85, -105, -121, -134, -143, -147, -142, -123, -98, -76, -61,
  -52, -49,
];
const rad = Math.PI / 180;
const part = (points: string) => (
  <Cut points={points}>{drawing("poses0", 1254, 1254)}</Cut>
);
function leg(i: number) {
  const a = thigh[i],
    b = shin[i],
    f = foot[i];
  const x = 968 - 146 * Math.sin(a * rad),
    y = 295 + 146 * Math.cos(a * rad);
  const ax = x - 155 * Math.sin(b * rad),
    ay = y + 155 * Math.cos(b * rad);
  return (
    <>
      <g
        transform={`translate(${ax} ${ay}) rotate(${f + 16}) translate(-1136 -532)`}
      >
        {part("1105,515 1144,502 1220,519 1214,586 1117,586")}
      </g>
      <g
        transform={`translate(${x} ${y}) rotate(${b + 21.5}) translate(-1079 -390)`}
      >
        {part("1057,387 1084,370 1107,387 1151,521 1122,546")}
      </g>
      <circle cx={x} cy={y} r={14} fill="#1e1e2a" />
      <g transform={`rotate(${a + 49.5} 968 295)`}>
        {part("947,302 988,265 1102,381 1088,405 1069,406 970,341")}
      </g>
    </>
  );
}
function sleeve(i: number) {
  const a = arm[i],
    x = 996 - 76 * Math.sin(a * rad),
    y = 168 + 76 * Math.cos(a * rad);
  return (
    <>
      <g transform={`rotate(${a - 78} 996 168)`}>
        {part("905,159 980,148 1002,150 1015,176 956,187 915,210 907,186")}
      </g>
      <circle cx={x} cy={y} r={13} fill="#1d1e29" />
      <g
        transform={`translate(${x} ${y}) rotate(${wrist[i] + 131}) translate(-1053 -241)`}
      >
        {part("1029,243 1047,218 1133,149 1139,221 1077,280 1030,262")}
      </g>
    </>
  );
}
export function stride(
  x: number,
  y: number,
  s: number,
  t: number,
  light: boolean,
) {
  const i = Math.round(t * 8) % 16,
    j = (i + 8) % 16,
    u = i * rad * 22.5;
  return (
    <g
      transform={`translate(${x} ${y + 5}) scale(${s * 0.51}) translate(-968 ${-295 - height[i % 8]})`}
      style={{ filter: light ? "invert(1) hue-rotate(180deg)" : "none" }}
    >
      <g style={{ filter: "brightness(1.45)" }}>
        {leg(j)}
        {sleeve(j)}
      </g>
      {leg(i)}
      <g transform={`rotate(${4 * Math.sin(2 * u - 0.4)} 960 246)`}>
        {part("720,275 886,270 956,239 962,248 870,296 825,374 730,353")}
      </g>
      <g transform={`rotate(${1.5 * Math.sin(2 * u)} 968 295)`}>
        {part(
          "884,10 1112,11 1078,163 1052,195 1050,208 1027,232 1017,289 1049,296 1039,321 1005,338 973,343 938,344 904,328 870,299 933,265 953,245 983,230 981,183 980,162 978,151 900,151",
        )}
      </g>
      {sleeve(i)}
    </g>
  );
}
