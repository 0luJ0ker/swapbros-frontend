import type { CSSProperties } from "react";

/* ---------- Original pixel-sprite icons ----------
   Hand-built 8-bit-style silhouettes: two differently-proportioned game
   controllers and a CD/disc. These are original generic shapes — not
   reproductions of the DualSense (PS5) or Xbox controller, whose exact
   grip curves and button layouts are protected product designs. */

export const CONTROLLER_A = [
  ".XXXXXXXXXXXXXX.",
  "XXXXXXXXXXXXXXXX",
  "XXXXXXXXXXXXXXXX",
  "XXXXXXXXXXXXXXXX",
  "XXXXXXXXXXXXXXXX",
  "XXX..........XXX",
  "XXX..........XXX",
  "XXX..........XXX",
  ".XX..........XX.",
];

export const CONTROLLER_B = [
  ".XXXXXXXXXXXXXX.",
  "XXXXXXXXXXXXXXXX",
  "XXXXXXXXXXXXXXXX",
  "XXXXXXXXXXXXXXXX",
  "XX....XXXX....XX",
  "XX....XXXX....XX",
  ".X....XXXX....X.",
];

export const DISC = [
  "....XXX....",
  "..XXXXXXX..",
  ".XXXXXXXXX.",
  "XXXXXXXXXXX",
  "XXXX...XXXX",
  "XXX.....XXX",
  "XXXX...XXXX",
  "XXXXXXXXXXX",
  ".XXXXXXXXX.",
  "..XXXXXXX..",
  "....XXX....",
];

export function PixelSprite({
  map,
  color,
  pixelSize = 8,
  className = "",
  style,
}: {
  map: string[];
  color: string;
  pixelSize?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const cols = map[0].length;
  const rows = map.length;
  return (
    <svg
      viewBox={`0 0 ${cols} ${rows}`}
      width={cols * pixelSize}
      height={rows * pixelSize}
      className={className}
      style={{ shapeRendering: "crispEdges", ...style }}
      aria-hidden="true"
    >
      {map.map((row, y) =>
        row
          .split("")
          .map((cell, x) =>
            cell === "X" ? (
              <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={color} />
            ) : null
          )
      )}
    </svg>
  );
}
