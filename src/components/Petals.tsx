import type { CSSProperties } from "react";

// Fixed values, not random ones, so server and browser render the same petals.
const petals = Array.from({ length: 16 }, (_, i) => ({
  left: `${(i * 37 + 9) % 100}%`,
  "--size": `${9 + (i % 4) * 3}px`,
  "--drift": `${(i % 2 ? -1 : 1) * (30 + (i % 5) * 16)}px`,
  animationDelay: `${-((i * 2.3) % 17)}s`,
  animationDuration: `${14 + (i % 6) * 2}s`,
}));

export function Petals() {
  return (
    <div className="petals" aria-hidden="true">
      {petals.map((style, i) => (
        <i key={i} style={style as CSSProperties} />
      ))}
    </div>
  );
}
