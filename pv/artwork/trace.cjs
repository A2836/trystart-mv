const fs = require("fs"),
  { PNG } = require("pngjs"),
  { Potrace } = require("potrace"),
  Bitmap = require("potrace/lib/types/Bitmap");
const root = __dirname + "/../";
const shapes = {};

function path(w, h, bits, rough, cut) {
  const t = new Potrace({
    threshold: 127,
    alphaMax: 1.09,
    optTolerance: rough ? 0.48 : 0.24,
    turdSize: cut,
  });
  const mask = new Bitmap(w, h);
  mask.data.set(bits);
  t._luminanceData = mask;
  t._imageLoaded = true;
  return t
    .getPathTag()
    .match(/ d="([^"]*)"/)[1]
    .replace(/\d+\.\d+/g, (x) => String(Math.round(+x * 100) / 100));
}
const params = {
  // background tone band, light threshold, deep shadow threshold, accent cut
  city: [
    [52, 163, 31, 108],
    [82, 155, 41, 124],
    [102, 182, 42, 137],
    [48, 119, 27, 86],
  ],
  rise: [
    [86, 147, 51, 106],
    [91, 164, 49, 99],
    [94, 155, 54, 106],
    [101, 143, 62, 100],
  ],
  roof: [
    [127, 205, 97, 155],
    [100, 156, 62, 124],
    [100, 150, 43, 135],
    [70, 172, 49, 113],
  ],
  stage: [
    [88, 166, 55, 117],
    [106, 160, 60, 112],
    [88, 162, 59, 120],
    [101, 151, 72, 121],
  ],
  call: [
    [93, 157, 56, 115],
    [93, 175, 62, 114],
    [92, 165, 63, 109],
    [92, 151, 63, 116],
  ],
  coda: [
    [87, 145, 56, 111],
    [86, 156, 45, 133],
    [81, 152, 52, 114],
    [96, 139, 53, 102],
  ],
};
for (const n of [
  "hand",
  "poses",
  "portraits",
  "city",
  "rise",
  "roof",
  "stage",
  "call",
  "coda",
  "lead",
  "rhythm",
  "detail",
  "v11",
  "concert",
  "guitar",
]) {
  const sprite = ["hand", "poses", "portraits"].includes(n),
    solo = !sprite && !params[n];
  const file = (sprite || n === "v11" ? "" : solo ? "solo/" : "v7/") + n;
  const { data, width, height } = PNG.sync.read(
    fs.readFileSync(root + "public/" + file + ".png"),
  );
  const w = sprite ? width : width / 2,
    h = sprite ? height : Math.floor(height / 2);
  for (let j = 0; j < (sprite ? 1 : 4); j++) {
    const name = n + j,
      [mid, hi, lo, accent] = params[n]?.[j] || [95, 148, 64, 125];
    const busy = [
      "city0",
      "city1",
      "city2",
      "city3",
      "roof0",
      "roof3",
      "call1",
      "call2",
      "coda2",
      "stage0",
    ].includes(name);
    const twilight = [
      "city2",
      "city0",
      "city1",
      "city3",
      "roof3",
      "call1",
      "coda2",
    ].includes(name);
    const layers = sprite
      ? ["ink", "paper", "sky"]
      : twilight
        ? ["dim", "sky", "paper"]
        : ["shade", "ink", "sky"];
    const performance = n === "concert" || n === "guitar";
    const coverage = layers.map(() => new Uint8Array(w * h));
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        let off =
          ((y + (j > 1 ? height - h : 0)) * width + x + (j % 2) * w) * 4;
        const R = data[off],
          G = data[off + 1],
          B = data[off + 2],
          A = data[off + 3],
          l = R * 0.32 + G * 0.55 + B * 0.13;
        const bright = B - R > 68 && G - R > 29 && B > 146 && G >= accent;
        let a = false,
          b = false,
          c = false;
        if (sprite) {
          a = A > 124;
          b = a && l > 157 && R > 135;
          c = a && G > 94 && B - R > 70;
        } else if (twilight) {
          a = l > mid;
          b = l > mid + 37 && B - R > 69 && B > 156;
          c = l > hi || (l > mid + 33 && B - R < 56);
        } else {
          a = l < hi;
          b = l < (busy ? lo : mid);
          c = bright && (!busy || l >= lo + 22);
          if (
            solo ||
            [
              "roof1",
              "stage1",
              "stage2",
              "stage3",
              "call0",
              "call3",
              "coda1",
              "coda3",
              "rise3",
              "coda0",
              "rise2",
            ].includes(name)
          ) {
            a = l < mid + 12;
            b = a;
            c = bright;
          }

          if (performance) {
            // Keep the blue irises, fine lashes and lip lines as part of the drawing.
            a = b = l < 144;
            c = B - R > 90 && G > 116 && B > 180;
          }
          if (name === "roof2") {
            a = l < hi;
            b = l < mid;
            c = bright;
          }
          if (name === "roof0") {
            a = l < hi;
            b = l < lo;
            c = B - R > 96 && l > 102 && G > 127;
          }
          if (name === "roof1") {
            a = l < 220;
            b = l < 145;
            c = bright;
          }
          if (name === "coda3") {
            a = l < 202;
            b = l < 116;
            c = bright && B - R > 91;
          }
          if (name === "coda0") {
            a = l < 183;
            b = l < 118;
            c = bright && B - R > 83;
          }
          if (name === "call0") {
            a = l < 198;
            b = l < 126;
            c = bright && B - R > 92;
          }
          if (name === "call3") {
            a = l < 178;
            b = l < 132;
            c = bright;
          }
          if (name === "rise3") {
            a = l < 168;
            b = l < 117;
            c = bright && B - R > 91;
          }
          if (name === "rise2") {
            c = bright && B - R > 98;
          }
          if (name === "stage2") {
            b = l < 124;
            a = l < 182;
          }
          if (name === "coda1") {
            a = l < 102;
            b = l < 95;
            c = bright && R < 123;
          }
        }
        const i = y * w + x;
        coverage[0][i] = a ? 0 : 255;
        coverage[1][i] = b ? 0 : 255;
        coverage[2][i] = c ? 0 : 255;
      }
    const curves = layers
      .map((key, i) => {
        if (
          i === 0 &&
          !sprite &&
          Buffer.compare(coverage[0], coverage[1]) === 0
        )
          return null;
        const d = path(
          w,
          h,
          coverage[i],
          busy,
          performance
            ? 2
            : busy
              ? n === "roof"
                ? 19
                : 7
              : sprite
                ? 3
                : n === "roof"
                  ? 10
                  : 3,
        );
        return d ? [key, d] : null;
      })
      .filter(Boolean);
    shapes[name] = [w, h, sprite ? "" : twilight ? "ink" : "paper", curves];
    console.log(name, Math.round(JSON.stringify(curves).length / 1000));
  }
}
fs.writeFileSync(
  root + "src/contours.ts",
  "// Resolution-independent drawing layers for the PV.\nexport const contours:Record<string,[number,number,string,[string,string][]]>=" +
    JSON.stringify(shapes) +
    ";\n",
);
