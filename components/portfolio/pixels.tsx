const COLORS: Record<string, string> = { w: "#ffffff", n: "#101010", c: "#3f86c4", m: "#ff6600", v: "#3a3ad6" };

/** Draws rows of characters as square pixels. "." is empty. */
export function Pixels({ rows, className }: { rows: string[]; className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${rows[0].length} ${rows.length}`}
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {rows.flatMap((row, y) =>
        [...row].map((ch, x) =>
          ch === "." ? null : <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={COLORS[ch] ?? "currentColor"} />,
        ),
      )}
    </svg>
  );
}

/** One stamp per project, in PROJECTS order. */
export const ICONS: string[][] = [
  // LLM Fine-Tuning: a chip.
  [
    "..n.n.n.n..", ".nnnnnnnnn.", "nnvvvvvvvnn", ".nvwwwwwvn.", "nnvwmmmwvnn", ".nvwmmmwvn.",
    "nnvwmmmwvnn", ".nvwwwwwvn.", "nnvvvvvvvnn", ".nnnnnnnnn.", "..n.n.n.n..",
  ],
  // WakilAI: scales.
  [
    ".....c.....", ".wwwwwwwww.", ".w...w...w.", "w.w..w..w.w", "w.w..w..w.w", "mmm..w..mmm",
    "mmm..w..mmm", ".....w.....", ".....w.....", "...wwwww...", "..wwwwwww..",
  ],
  // KumushAI: a microphone.
  [
    "....www....", "...wwwww...", "...wcwcw...", "...wwwww...", ".c.wcwcw.c.", ".c.wwwww.c.",
    ".c..www..c.", "..c.....c..", "...ccccc...", ".....c.....", "...ccccc...",
  ],
  // Scaleworks: database discs.
  [
    "..nnnnnnn..", ".ncccccccn.", ".nnnnnnnnn.", ".nwwwwwwwn.", ".nnnnnnnnn.", ".nmmmmmmmn.",
    ".nnnnnnnnn.", ".nwwwwwwwn.", ".nnnnnnnnn.", ".nvvvvvvvn.", "..nnnnnnn..",
  ],
  // Academy Platform: a terminal.
  [
    "wwwwwwwwwww", "wmmwwwwwwww", "wwwwwwwwwww", "wnnnnnnnnnw", "wncnnnnnnnw", "wnncnnnnnnw",
    "wnnncnnnnnw", "wnncnnnnnnw", "wncnnmmmnnw", "wnnnnnnnnnw", "wwwwwwwwwww",
  ],
];
