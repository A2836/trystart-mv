import { useId } from "react";
import { contours } from "./contours";
const pigments: Record<string, string> = {
  ink: "#121b30",
  paper: "#fafaf6",
  sky: "#24aff5",
  shade: "#c4e0ef",
  dim: "#254b76",
};
const reversed = { ...pigments, ink: pigments.paper, paper: pigments.ink };
export function drawing(key: string, w: number, h: number, invert = false) {
  const [width, height, back, paths] = contours[key],
    paint: Record<string, string> = invert ? reversed : pigments;
  return (
    <g transform={`scale(${w / width} ${h / height})`}>
      {back && <rect width={width} height={height} fill={paint[back]} />}
      {paths.map(([tone, d]) => (
        <path key={tone} fillRule="evenodd" fill={paint[tone]} d={d} />
      ))}
      {key === "guitar1" && (
        <g
          transform="translate(379 370) rotate(-18.47)"
          stroke={paint.paper}
          strokeWidth=".58"
          opacity=".48"
        >
          {Array.from({ length: 6 }, (_, i) => {
            const ratio = 0.032 + i * 0.166;
            return (
              <line
                key={i}
                x1="-4"
                y1={37.45 * ratio}
                x2="252"
                y2={3.7 + 29.38 * ratio}
              />
            );
          })}
        </g>
      )}
      <Expression cell={key} paint={paint} />
      {key === "coda3" && (
        <g fill={paint.ink}>
          {[
            [396.5, 171, 14],
            [493, 154, 13],
          ].map(([x, y, r]) => (
            <g key={x} transform={`translate(${x} ${y}) rotate(-9)`}>
              <ellipse rx={r} ry={r * 0.95} fill={paint.ink} />
              <path
                d="M-12 1Q0 7 12 0Q10 13 0 13Q-10 13 -12 1Z"
                fill={paint.sky}
              />
              <ellipse rx="4" ry="8" cy="-2" />
              <circle cx="-5" cy="-6" r="3.7" fill={paint.paper} />
              <circle cx="6" cy="4" r="2.2" fill={paint.paper} />
            </g>
          ))}
          <path d="M432 220Q451 226 471 214Q455 230 432 220M444 191L447 196L446 190Z" />
          <path
            d="M233 257Q237 238 303 260M233 257Q240 284 303 304M659 250Q650 232 586 256M659 250Q653 276 584 300M314 365Q379 373 410 403M577 359Q533 369 487 401M344 399Q391 386 410 419M545 396Q512 388 484 416"
            fill="none"
            stroke={paint.ink}
            strokeWidth="1.25"
            opacity=".82"
          />
        </g>
      )}
    </g>
  );
}

export function Cut({
  points,
  children,
}: {
  points?: string;
  children: React.ReactNode;
}) {
  const id = useId();
  if (!points) return <>{children}</>;
  return (
    <>
      <defs>
        <clipPath id={id} clipPathUnits="userSpaceOnUse">
          <polygon points={points} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>{children}</g>
    </>
  );
}

// Retain fine original mouth lines at the ink threshold. The shape of the
// eyes, brows and face belongs to each whole drawing.
const fineLines: Record<string, string> = {
  v111: "M405 245Q426 246 445 233Q428 249 405 245Z",
  concert0: "M503 350Q520 360 535 360Q519 363 503 350Z",
  concert1: "M412 199Q421 203 429 200Q422 205 412 199Z",
  concert2: "M436 178Q447 179 459 170Q449 181 436 178Z",
  concert3: "M425 196Q432 203 442 206Q433 206 425 196Z",
  guitar0: "M489 235Q500 246 513 250Q501 249 489 235Z",
  guitar1: "M437 197Q452 205 466 197Q452 208 437 197Z",
  guitar3: "M385 251Q404 267 427 262Q405 270 385 251Z",
};
function Expression({
  cell,
  paint,
}: {
  cell: string;
  paint: Record<string, string>;
}) {
  const d = fineLines[cell];
  return d ? <path d={d} fill={paint.ink} /> : null;
}
