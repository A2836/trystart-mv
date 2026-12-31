import { useCurrentFrame, useVideoConfig } from "remotion";
import { TypeMotion } from "./TypeMotion";
import { front, star, girl, paper } from "./Tianyi";
import { white, navy, cyan, times } from "./Playing";
import { cell, plate, print, sat, smooth, sweep } from "./Plates";
const { sin, cos, PI, abs, exp } = Math;
const ice = "#93eaff",
  deep = "#082453";
const wash = (color: string, o = 1) => (
  <rect width={1280} height={536} fill={color} opacity={sat(o)} />
);
const shift = (x: number, y: number, r = 0, s = 1) =>
  `translate(${x} ${y}) rotate(${r}) scale(${s})`;
const zoom = (s: number, r = 0, x = 640, y = 268) =>
  shift(640, 268, r, s) + ` translate(${-x} ${-y})`;
const rings = (x: number, y: number, u: number, color: string, ratio = 1) => (
  <g transform={`translate(${x} ${y}) scale(1 ${ratio})`}>
    {times(6, (i) => {
      const t = (u + i / 6) % 1;
      return (
        <circle
          r={t * 960}
          fill="none"
          stroke={color}
          strokeWidth={1 + 6 * (1 - t) ** 4}
          opacity={(1 - t) * 0.78}
        />
      );
    })}
  </g>
);
function openSky(b: number, f: number, p: number) {
  const cloud =
    "M-380 0Q-367 -58 -268 -48Q-240 -150 -160 -116C-70 -320 64 -234 91 -155Q211 -176 217 -68Q317 -110 380 0Z";
  const clear = b === 787,
    h = clear ? 306 : 410;
  return (
    <>
      {clear && wash("#72caff")}
      {times(14, (i) => {
        const s = 0.5 + (i % 4) * 0.46,
          x = ((i * 513 + 4000 - f * ((i % 4) + 1) * 2.8) % 2500) - 600;
        return (
          <path
            transform={shift(
              x,
              h +
                i * 37 +
                (b === 434 ? p * 237 : 0) +
                (b === 307 ? 175 * p : 0),
              0,
              s,
            )}
            fill={i % 2 ? "#c6edff" : white}
            d={cloud}
          />
        );
      })}
      {times(12, (i) => {
        const t = (i * 0.369 + 0.62 * p) % 1,
          beat = sin(0.39 * f + i * 5),
          h = 6 + 27 * beat,
          x = 1630 * t - 162,
          y = 465 - i * 12 - 326 * p + 56 * sin(i * 2.7 + t * 4),
          size = (0.5 + i * 0.11) * (clear ? 1 - p * 0.69 : 1);
        return (
          <g transform={shift(x, y, -18 + 8 * sin(i + t), size)}>
            <path
              d={`M-38 ${-h}Q-12 ${-h / 2} 0 -2Q9 ${-h * 0.75} 37 ${-h - 6}Q13 ${4 - h / 3} 0 7Q-8 ${6 - h / 3} -38 ${-h}Z`}
              fill={clear ? white : deep}
              opacity={b === 434 ? 1 - smooth((p - 0.48) * 3) : 0.9}
            />
            {b === 434 && star(0, 0, 13 * smooth((p - 0.48) * 3), cyan)}
          </g>
        );
      })}
    </>
  );
}
function dust(f: number, count = 55, speed = 1) {
  return times(count, (i) => {
    const u = (i * 0.618 + f * 0.003 * speed) % 1,
      x = ((i * 383 + 1210 * u) % 1620) - 180,
      y = 580 - 640 * u + 52 * sin(u * 9 + i);
    return (
      <g
        opacity={0.85 * sin(PI * u)}
        transform={shift(x, y, f * speed * 2 + i * 34, 0.4 + (i % 7) * 0.24)}
      >
        {i % 4 === 0 ? (
          star(0, 0, 9, i % 8 ? white : cyan)
        ) : (
          <path d="M-7 -1L8 -3L5 1L-6 2Z" fill={i % 3 ? white : cyan} />
        )}
      </g>
    );
  });
}
function trails(p: number, n = 88) {
  return times(n, (i) => {
    const a = i * 2.399,
      t = (p + i * 0.23771 + ((i * i) % 43) * 0.013) % 1,
      r = 19 + 809 * t * t;
    return (
      <path
        d={`M${r} 0l${4 + t * t * ((i % 4) * 27 + 14)} 0`}
        transform={shift(640, 235, (a * 180) / PI)}
        stroke={i % 3 ? cyan : white}
        strokeWidth={1 + t * (i % 5)}
        opacity={sin(t * PI)}
      />
    );
  });
}
function sticks(f: number, p: number) {
  return times(86, (i) => {
    const row = i % 3,
      s = 0.67 + row * 0.41,
      x = ((i * 381 + 2000 - p * 128 * (row + 1)) % 1510) - 90,
      tilt = 32 * sin((f * PI) / 16 + i * 0.21),
      y = 542 + 21 * row + 30 * sin(i * 8 + 0.15 * f);
    return (
      <g transform={shift(x, y, tilt, s)} opacity={0.55 + 0.21 * row}>
        <rect x="-9" y="-98" width="18" height="87" fill={cyan} rx="7" />
        <rect
          x="-5"
          y="-94"
          width="10"
          height="80"
          fill={i % 5 ? ice : white}
          rx="4"
        />
        <path d="M-11 -22H11V54H-11Z" fill={navy} />
      </g>
    );
  });
}
function beams(f: number, p: number) {
  return times(8, (i) => {
    const x = 640 + (i - 3.5) * 149,
      y = 640 + (x - 640) * (0.9 - 1.4 * p) + 427 * cos(f * 0.047 + i);
    return (
      <path
        d={`M${x} -25h14L${y + 97} 560H${y - 97}Z`}
        fill={i % 2 ? cyan : white}
        opacity={sat(p * 9 - i * 0.67) * (0.13 + 0.09 * cos(f * 0.084 + i))}
      />
    );
  });
}
function city(b: number, f: number, p: number) {
  const q = sweep(p);
  switch (b) {
    case 240:
      return (
        <>
          {star(840 - 375 * q, 80 + 126 * q, 11 + 4 * sin(f / 4), ice)}
          {times(3, (i) => (
            <path
              d={`M-200 ${i * 24 + 180 - 300 * q} Q600 ${i * 24 + 240 - 300 * q} 1480 ${i * 24 - 300 * q}`}
              stroke={navy}
              strokeWidth="5"
              fill="none"
            />
          ))}
          <path
            transform={shift(1440 - p * 1740, 0, 5)}
            d="M0 -120V710M-92 85H117"
            stroke={navy}
            strokeWidth="41"
          />
        </>
      );
    case 248:
      return (
        <g transform={shift(0, 91, -6 + q * 5, 1 + 0.4 * q)}>
          <rect x="-100" y="28" width="1750" height="500" fill={deep} />
          {times(12, (i) => (
            <g transform={shift(((i * 209 + 5500 - f * 59) % 2508) - 500, 104)}>
              <rect
                width="184"
                height="188"
                rx="12"
                fill={i % 3 ? ice : white}
              />
              <path d="M0 170L105 124V67H154V133L184 159V188H0Z" fill={cyan} />
              <path d="M110 0V188M0 53H184" stroke={navy} strokeWidth="7" />
              {i === 3 && star(49, 90, 26, white)}
            </g>
          ))}
          <path
            d="M-200 69H1500M-200 345H1500"
            stroke={cyan}
            strokeWidth="21"
          />
          <path
            d="M-200 372H1500"
            stroke={white}
            strokeWidth="4"
            strokeDasharray="140 35"
            strokeDashoffset={f * 83}
          />
        </g>
      );
    case 255:
      return (
        <g>
          {times(8, (i) => (
            <path
              d={`M${i * 302 - 660} ${946 - q * 669}l260 -112`}
              stroke={ice}
              strokeWidth="69"
              opacity=".4"
            />
          ))}
          <g
            transform={shift(
              635,
              199 - 468 * smooth(p * 1.31) - 501 * p ** 5 * 0.72,
              -7 + 7 * q,
              1 + p ** 5 * 0.72,
            )}
          >
            <rect
              x="-163"
              y="-183"
              width="326"
              height="1010"
              rx="87"
              stroke={cyan}
              strokeWidth="5"
              fill={navy}
            />
            {times(3, (i) => (
              <g transform={shift(0, i * 234 + 33)}>
                <circle r="98" fill={deep} />
                <circle
                  r="85"
                  fill={i === Math.min(2, Math.floor(f / 14)) ? cyan : deep}
                  stroke={ice}
                />
                {i === 2 && star(0, 0, 76 * smooth((f - 25) / 7), white)}
              </g>
            ))}
          </g>
        </g>
      );
    case 261:
      return (
        <>
          {rings(555, 448, p * 0.45, ice, 0.12)}
          {times(38, (i) => {
            const t = sat((f - (i % 9)) / 36);
            return (
              <circle
                cx={549 + (i % 2 ? 1 : -1) * (70 + i * 13) * t}
                cy={444 - (100 + (i % 11) * 18) * sin(PI * t) + 129 * t}
                r={sin(PI * t) * ((i % 6) + 2)}
                fill={ice}
              />
            );
          })}
        </>
      );
    case 267:
      return times(6, (i) => (
        <path
          d="M-170 0h361"
          transform={shift(
            ((i * 433 + 4200 + f * 38) % 2130) - 400,
            (i % 2 ? 46 : 489) + 16 * (i % 3),
            -9 + 8 * q,
          )}
          stroke={i % 3 ? white : cyan}
          strokeWidth="12"
          opacity=".55"
        />
      ));
    case 275:
      return (
        <>
          {times(14, (i) => (
            <path
              d="M0 0h170"
              transform={shift(
                ((i * 173 + f * 23) % 1800) - 290,
                64 + ((i * 157) % 399),
                -4,
              )}
              stroke={ice}
              opacity=".28"
              strokeWidth={(i % 5) + 1}
            />
          ))}
          {times(2, (i) => (
            <rect
              x={1390 - f * 32 + 1030 * i}
              y="-140"
              width={35 + i * 29}
              height="880"
              transform="skewX(7)"
              fill={navy}
            />
          ))}
        </>
      );
    case 285: {
      const v = smooth((p - 0.83) / 0.17);
      return (
        <>
          {times(17, (i) => (
            <path
              d={`M${((i * 109 + f * 12 + 1789 * q * q) % 1800) - 280} ${195 + i * 10}h${(i % 5) * 34 + 50}`}
              stroke={ice}
              opacity=".56"
              strokeWidth={(i % 4) + 1}
            />
          ))}
          {[-1, 1].map((d) => (
            <path
              key={d}
              d={`M0 ${268 + 400 * d}H1280V${268 + d * 280 * (1 - v)}Q640 ${268 + d * 590 * (1 - v)} 0 ${268 + d * 280 * (1 - v)}Z`}
              fill={navy}
            />
          ))}
        </>
      );
    }
    case 293:
      return (
        <g transform={shift(741, 280, 360 * q)}>
          <path d="M0 65V-513" stroke={cyan} strokeWidth="5" />
          {star(0, 0, 23, cyan)}
        </g>
      );
    case 299:
      return (
        <>
          {dust(f, 33, 2)}
          <path
            d={`M-10 -20H${1260 - 1440 * smooth(p * 3)}L${1350 - 1440 * smooth(p * 3)} 560H-10Z`}
            fill={navy}
          />
        </>
      );
    case 307:
    case 434:
    case 787:
      return openSky(b, f, p);
    case 317:
      return (
        <g transform="translate(1280 0) scale(-1 1)">
          {plate(b, p, f)}
          {dust(f, 40, 1.6)}
        </g>
      );
    case 331:
      return (
        <>
          {times(8, (i) => {
            const u = (f / 14 + i * 0.37) % 1;
            return (
              <path
                d={`M${418 - 620 * u} ${20 + i * 62 + 190 * u}l-217 66`}
                stroke={i % 2 ? cyan : white}
                opacity={0.7 * sin(u * PI)}
                strokeWidth={2 + (i % 4)}
              />
            );
          })}
          {wash(white, smooth((p - 0.83) * 6))}
        </>
      );
    case 337:
      return (
        <>
          {dust(f, 47, 1.6)}
          {wash(white, 1 - smooth(p * 6))}
        </>
      );
    case 347:
    case 353:
      return (
        <g
          transform={
            b === 347 ? zoom(1.1 + 0.38 * q, 21 - 32 * q, 500 + 392 * q) : ""
          }
        >
          {times(5, (i) => {
            const cut = b === 353 ? smooth((p - 0.32) * 2.8) : 0,
              y = 215 + i * 25;
            return (
              <path
                d={`M-800 ${y} C0 ${y - 720 * sin(i * 0.34 + q * 4)} 400 ${y + 490} 710 246 S451 ${-176 + i * 56} 650 302 S1050 ${y - 604 * cos(i * 0.37 + q * 3)} 2120 ${y}`}
                fill="none"
                stroke={i % 2 ? cyan : deep}
                strokeWidth={b === 347 ? 4 + i * 3 : 2.2}
                pathLength={1}
                strokeDasharray={`${0.51 - 0.51 * cut} ${cut} 1`}
              />
            );
          })}
          {b === 353 &&
            star(696, 237, 74 * exp(-(((p - 0.41) * 14) ** 2)), cyan)}
        </g>
      );
    case 363:
      return (
        <>
          {dust(f, 26)}
          {wash(white, smooth((p - 0.93) * 15))}
        </>
      );
    case 371:
      return rings(640, 271, q * 0.22, "#a8dfff");
    default:
      return null;
  }
}
function performance(b: number, p: number, f: number) {
  const q = sweep(p),
    hit = exp(-(f % 8) * 0.5);
  switch (b) {
    case 379:
    case 647:
      return (
        <>
          {beams(f, p)}
          {b === 647 && wash(navy, 0.32)}
          {b === 647 && sticks(f, p)}
        </>
      );
    case 387:
    case 643:
    case 652:
      return (
        <>
          {dust(f, 54, 2)}
          {b === 643 && wash(white, 1 - smooth(p * 6))}
          {b === 652 && beams(f, p)}
        </>
      );
    case 398:
      return times(78, (i) => (
        <path
          d="M0 0v118"
          transform={shift(
            (i * 83) % 1280,
            ((f * 36 + i * 139) % 900) - 217,
            8 - 18 * q,
          )}
          stroke={i % 4 ? white : cyan}
          strokeWidth={1 + (i % 3)}
          opacity={0.12 + (0.58 * abs(((i * 83) % 1280) - 640)) / 640}
        />
      ));
    case 402:
      return (
        <>
          {p > 0.34 && rings(643, 250, (p - 0.34) * 0.42, ice, 0.65)}
          {dust(f)}
        </>
      );
    case 411:
      return (
        <g transform={zoom(1.26 - 0.26 * q, -13 + 15 * q)}>
          {times(3, (i) => {
            const t = 1 - (1 - sat((p - i * 0.13) * 2.2)) ** 3;
            return print(
              ["city", "roof", "stage"][i],
              [3, 0, 1][i],
              139 + 504 * i + (1 - t) * 100,
              241 - 620 * (1 - t) + 41 * cos(i * 3 + p * 3),
              580,
              i * 12 - 12 + 35 * (1 - t),
            );
          })}
        </g>
      );
    case 419:
      return (
        <>
          {dust(f, 69, 1.5)}
          {wash(white, smooth((p - 0.93) * 15))}
        </>
      );
    case 430:
      return (
        <>
          {rings(640, 313, p * 0.37, cyan, 0.17)}
          {star(640, 313 - 95 * (1 - p) ** 3, 32 * (1 - p), cyan)}
        </>
      );
    case 443:
      return (
        <>
          {dust(f, 42)}
          {star(953 - 383 * p, 35 + 80 * p, 9 + 4 * hit, white)}
        </>
      );
    case 450:
    case 683:
    case 710:
    case 714: {
      const inward = b === 450 || b === 710;
      const r =
        b === 683
          ? 1510 * p ** 7
          : b === 714
            ? 46 * (1 - p)
            : b === 450
              ? 15 + 46 * q
              : 8 + 126 * q;
      return (
        <>
          {b === 683 && (
            <g
              opacity={1 - smooth(p * 1.62)}
              transform={zoom(1.13 + 2 * q, -7 * q, 640, 325)}
            >
              {cell("call", 1)}
            </g>
          )}
          {b === 710 &&
            times(4, (i) => (
              <path
                d={`M0 ${-672 * (1 - q)}v-276`}
                transform={shift(640, 235, i * 90 + 40 * (1 - q))}
                stroke={ice}
                strokeWidth={11 - 9 * q}
              />
            ))}
          <g opacity={b === 714 ? 0.3 : b === 450 ? 0.65 : 1}>
            {trails(
              (inward ? 1 - q : q) * (b === 683 ? 2 : 1),
              b === 450 ? 74 : 139,
            )}
          </g>
          {b === 714 && (
            <g transform={zoom(1.6 - q * 0.66, -18 + 10 * q)}>
              {rings(640, 268, 0.18 * p, "#2364a2", 0.39)}
            </g>
          )}
          {star(640, 235, r * 1.46, cyan)}
          {star(640, 235, r, white)}
          {b === 683 && wash(white, smooth((p - 0.82) * 6))}
        </>
      );
    }
    case 659:
      return <g opacity={0.55 * p}>{rings(834, 282, p * 0.45, cyan, 0.9)}</g>;
    case 667:
      return (
        <g transform={zoom(1 + 2.9 * q, 28 * q, 803 - 163 * q, 268)}>
          <circle cx="640" cy="268" r="107" fill={deep} />
          {times(19, (i) => (
            <path
              d={`M${550 + 10 * i} ${268 - Math.sqrt(10000 - (90 - 10 * i) ** 2)}v${2 * Math.sqrt(10000 - (90 - 10 * i) ** 2)}`}
              stroke={ice}
              strokeWidth="4"
              strokeDasharray="4 6"
              opacity={1 - q}
            />
          ))}
          {rings(640, 268, 0.7 * p, cyan)}
          {times(78, (i) => (
            <path
              transform={shift(640, 268, (i * 360) / 78 + 34 * p)}
              d={`M122 0h${21 + 70 * abs(sin(i * 0.563 + f * 0.21)) * (0.35 + 0.65 * hit)}`}
              stroke={i % 3 ? white : cyan}
              strokeWidth="3"
            />
          ))}
          {star(640, 268, 99 * q, ice)}
        </g>
      );
    case 675:
      return (
        <g transform={zoom(1.14, -6)}>
          {times(3, (i) => {
            const t = smooth((p - i * 0.19) * 4),
              x = 6 + i * 428,
              w = 417;
            return (
              <svg
                x={x}
                y={-40 + (i % 2 ? 1 : -1) * 736 * (1 - t)}
                width={w}
                height={616}
                overflow="hidden"
              >
                <g
                  transform={
                    shift(209, 309, 5, 1.24 + q * 0.28) +
                    " translate(-635 -319)"
                  }
                >
                  {cell(
                    ["roof", "rise", "call"][i],
                    i === 0 ? 1 : i === 1 ? 0 : 1,
                  )}
                </g>
                <rect
                  width="417"
                  height="616"
                  fill={white}
                  opacity={0.48 * (1 - t)}
                />
              </svg>
            );
          })}
        </g>
      );
    case 691:
      return (
        <>
          {wash("#d5eeff")}
          <g
            transform={shift(
              867,
              228 - 670 * (1 - sat(p * 1.63)) ** 3,
              17 - 22 * q,
              0.47,
            )}
          >
            {print("", 0, 0, 0, 1280, 0, true)}
            <rect
              x="-631"
              y="-312"
              width="1262"
              height="624"
              fill="none"
              stroke={cyan}
              strokeWidth="9"
              pathLength="1"
              strokeDasharray={`${q} 1`}
            />
            {star(0, 0, 53 * q, cyan)}
          </g>
        </>
      );
    case 699:
      return (
        <>
          {dust(f, 25)}
          <path
            d="M-100 -300H1500V100H-100Z"
            transform={shift(0, 442 - 910 * smooth(p * 3), -6)}
            fill={white}
            stroke={cyan}
            strokeWidth="5"
          />
        </>
      );
    case 723:
      return (
        <>
          <g transform={zoom(1.6 - 0.6 * q, 4 - 4 * q, 640, 91 + 177 * q)}>
            {times(9, (i) => (
              <ellipse
                cx="640"
                cy="461"
                rx={190 + i * 80}
                ry={28 + i * 12}
                fill="none"
                stroke={cyan}
                opacity={0.8 - 0.075 * i}
                strokeWidth="3"
              />
            ))}
            <path
              d="M596 -60H684L926 451Q640 528 354 451Z"
              fill={ice}
              opacity=".29"
            />
            {times(11, (i) => (
              <g transform={shift(640, 631, 11 * (i - 5))}>
                <circle cy="-569" r="21" fill={cyan} />
                <circle cy="-569" r={13 + hit * 3} fill={white} />
              </g>
            ))}
            {girl(640, 460, 0.99, f / 8, paper, navy, "reach")}
          </g>
          {beams(f, q)}
          {sticks(f, q)}
          {dust(f)}
        </>
      );
    case 731:
      return (
        <>
          {times(4, (i) => {
            const t = (p * 1.3 + i * 0.25) % 1;
            return (
              <g
                transform={shift(
                  i % 2 ? 1170 : 121,
                  89 + i * 54,
                  i * 48,
                  t * 1.53,
                )}
                opacity={sin(t * PI)}
              >
                {times(23, (j) => (
                  <path
                    transform={shift(0, 0, (j * 360) / 23)}
                    d={`M${73 + 20 * sin(j * 4)} 0h${7 + 39 * t}`}
                    stroke={j % 2 ? white : cyan}
                    strokeWidth="3"
                  />
                ))}
              </g>
            );
          })}
          {dust(f, 85, 2.2)}
        </>
      );
    case 742:
      return (
        <g transform={zoom(1 + q, 32 * q)}>
          {times(37, (i) => (
            <g transform={shift(640, 268, i * 137 + 47 * q)}>
              <path
                d={`M${q * 540 + i * 8} 0l${80 + (i % 5) * 45} -40l56 80Z`}
                fill={i % 3 ? cyan : navy}
                opacity={0.6 * (1 - p)}
              />
            </g>
          ))}
        </g>
      );
    case 746:
      return (
        <>
          {times(6, (i) => (
            <circle
              cx="640"
              cy="268"
              r={180 + i * 98 + 92 * q}
              stroke="#97dfff"
              strokeWidth="2"
              fill="none"
            />
          ))}
          <g
            transform={zoom(
              2.95 - 1.85 * (1 - (1 - p) ** 3),
              -4 + 4 * q,
              640,
              203 + 57 * q,
            )}
          >
            {front(f / 8)}
          </g>
          {dust(f, 44, 1.6)}
        </>
      );
    case 755:
      return (
        <>
          {rings(640, 268, q * 0.27, cyan, 0.42)}
          {[0, 1, 2, 3, 4, 5]
            .map((i) => {
              const a = (i * PI) / 3 - PI * q * 1.68,
                z = cos(a);
              return {
                i,
                z,
                el: print(
                  ["guitar", "concert", "call", "v11", "city", "roof"][i],
                  [3, 2, 2, 1, 2, 0][i],
                  640 + 638 * sin(a),
                  236 + 129 * z,
                  369 + 200 * z,
                  17 * sin(a),
                ),
              };
            })
            .sort((a, d) => a.z - d.z)
            .map(({ i, el }) => (
              <g key={i}>{el}</g>
            ))}
        </>
      );
    case 763:
      return (
        <g transform={zoom(1.47 - 0.5 * q, 35 - 56 * q)}>
          {times(4, (i) => (
            <ellipse
              cx="640"
              cy="268"
              rx={302 + 95 * i}
              ry={(79 + 64 * i) * (0.68 + q)}
              stroke="#2271ae"
              strokeWidth="2"
              fill="none"
            />
          ))}
          {times(18, (i) => {
            const a = i * 2.4 + q * 0.82,
              r = 69 + ((i * 719) % 526);
            const x = 640 + cos(a) * r,
              y = 268 + sin(a) * r * (0.33 + 0.45 * q);
            return (
              <>
                <path
                  d={`M640 268L${x} ${y}`}
                  stroke={ice}
                  opacity=".46"
                  pathLength="1"
                  strokeDasharray={`${sat(q * 2 - i * 0.05)} 1`}
                />
                {star(x, y, 7 + (i % 4) * 4, white)}
              </>
            );
          })}
          {star(640, 268, 68 + 21 * hit, cyan)}
          {star(640, 268, 43, white)}
        </g>
      );
    case 774:
      return (
        <>
          {dust(f, 52)}
          {wash(white, smooth((p - 0.86) / 0.14))}
        </>
      );
    case 794:
      return (
        <>
          {dust(f, 89)}
          <g transform={zoom(2.1 - 1.1 * q, 0, 633, 350 - 82 * q)}>
            <path d="M0 350Q383 337 640 350T1280 350V536H0Z" fill={deep} />
            <path
              d="M0 350Q383 337 640 350T1280 350"
              stroke={ice}
              strokeWidth="2"
              fill="none"
            />
            {girl(640, 350, 0.295, f / 8, paper, navy)}
          </g>
          {star(623 + 270 * q, 184 - 43 * sin(PI * q), 132 - 98 * q, cyan)}
          {star(623 + 270 * q, 184 - 43 * sin(PI * q), 86 - 64 * q, white)}
        </>
      );
    case 805:
      return (
        <>
          <path d={`M0 263H${1280 * q}`} stroke={cyan} strokeWidth="5" />
          {star(1280 * q, 263, 24, white)}
        </>
      );
    case 813:
      return (
        <>
          <path d="M0 263H1280" stroke={cyan} strokeWidth="5" opacity={1 - q} />
          {print(
            "roof",
            0,
            405 - 980 * (1 - smooth(p * 2.4)),
            238,
            560,
            -13 + 9 * q,
          )}
          {print(
            "stage",
            0,
            894 + 950 * (1 - smooth((p - 0.21) * 2.4)),
            271,
            529,
            21 - 14 * q,
          )}
          {wash(paper, smooth((p - 0.77) / 0.23))}
        </>
      );
    default:
      return null;
  }
}
export function SequenceV7({ b, k }: { b: number; k: string }) {
  const f = useCurrentFrame(),
    length = useVideoConfig().durationInFrames;
  // The palm reveal and release share a single 104-frame dolly.
  const beat = b === 778 ? 774 : b,
    age = f + (b - beat) * 8,
    p = age / (beat === 774 ? 103 : length - 1);
  const dark = ![
    293, 299, 307, 317, 337, 347, 353, 371, 387, 430, 434, 643, 691, 699, 742,
    746, 774, 787, 813,
  ].includes(beat);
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
        {wash(beat === 718 ? "#0683ca" : dark ? navy : paper)}
        {beat !== 317 && plate(beat, p, age)}
        {city(beat, age, p)}
        {performance(beat, p, age)}
        <TypeMotion frame={b * 8 + f} k={k} b={b} dark={dark} />
      </svg>
    </svg>
  );
}
