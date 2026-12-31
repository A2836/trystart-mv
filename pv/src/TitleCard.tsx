import { ink } from "./Tianyi";

export function TitleCard({ f, outro }: { f: number; outro: boolean }) {
  // Stay within the moving aperture when the camera accelerates into the run.
  const exit = outro ? 0 : Math.max(0, (f - 106) / 21) ** 3;
  const scale = 1 - 0.33 * exit;
  const center = 640 + 263 * exit;
  return (
    <g
      textAnchor="middle"
      fill={ink}
      style={{ textShadow: "1px 2px 4px rgba(12,57,91,.17)" }}
    >
      <g transform={`translate(${center} ${254 + 23 * exit}) scale(${scale})`}>
        <text
          x="-8"
          y="42"
          fontSize="132"
          fontFamily="Times New Roman,serif"
          fontStyle="italic"
          letterSpacing="-7"
        >
          TryStart
        </text>
      </g>
      {!outro && (
        <g
          transform={`translate(${center} ${353 - 12 * exit}) scale(${0.48 * scale})`}
        >
          <Credit />
        </g>
      )}
    </g>
  );
}
function Credit() {
  return (
    <text
      y="24"
      fontFamily="Times New Roman,serif"
      fontSize="74"
      letterSpacing="-2.1"
      fontStyle="italic"
      aria-label="Tryband Feat.洛天依"
    >
      <tspan>Tryband </tspan>
      <tspan fontSize="57" letterSpacing="-1.2">
        Feat.
      </tspan>
      <tspan
        dx="9"
        fontSize="54"
        fontFamily="PingFang SC, Hiragino Sans GB, sans-serif"
        fontWeight="500"
        fontStyle="normal"
        letterSpacing="3"
        dy="-3"
      >
        洛天依
      </tspan>
    </text>
  );
}
