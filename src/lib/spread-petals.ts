const PETALS = 18;
/** Quick tapping never puts more than this many petals in the air. */
const MAX_IN_AIR = 90;
const COLOURS = [
  ["#fbe3dc", "#e3a3a6"],
  ["#f7d3cb", "#d98f94"],
  ["#eeb0b2", "#b9596a"],
  ["#fff3e6", "#ecc3b4"],
];

const between = (min: number, max: number) => min + Math.random() * (max - min);

/** Throws a handful of rose petals out from a point; they open into a ring, then flutter down. */
export function spreadPetals(layer: HTMLElement, x: number, y: number) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const count = Math.min(PETALS, MAX_IN_AIR - layer.childElementCount);
  const reach = Math.min(170, Math.max(95, window.innerWidth * 0.2));

  for (let i = 0; i < count; i++) {
    const petal = document.createElement("i");
    const size = between(10, 20);
    const [light, deep] = COLOURS[i % COLOURS.length];
    petal.style.cssText = `left:${x - size / 2}px;top:${y - size * 0.675}px;width:${size}px;height:${size * 1.35}px;background:linear-gradient(140deg,${light},${deep})`;

    // Evenly around the circle with a little disorder, and slightly upwards, as if tossed.
    const angle = ((i + between(-0.35, 0.35)) / count) * Math.PI * 2;
    const distance = reach * between(0.45, 1);
    const outX = Math.cos(angle) * distance;
    const outY = Math.sin(angle) * distance - 24;
    const sway = between(-45, 45);
    const fall = between(130, 260);
    const turn = between(-200, 200);
    const axis = `${between(0.3, 1)}, ${between(0.3, 1)}, ${between(0.2, 0.8)}`;
    const at = (dx: number, dy: number, deg: number, scale = 1) =>
      `translate3d(${dx}px, ${dy}px, 0) rotate3d(${axis}, ${deg}deg) scale(${scale})`;

    layer.append(petal);
    const flight = petal.animate(
      [
        { transform: at(0, 0, 0, 0.2), opacity: 0, easing: "cubic-bezier(0.12, 0.7, 0.3, 1)" },
        {
          transform: at(outX * 0.5, outY * 0.5, turn * 0.3, 0.8),
          opacity: 1,
          offset: 0.06,
          easing: "ease-out",
        },
        { transform: at(outX, outY, turn), opacity: 1, offset: 0.32, easing: "ease-in-out" },
        {
          transform: at(outX + sway, outY + fall * 0.45, turn * 1.7),
          opacity: 0.9,
          offset: 0.66,
          easing: "ease-in",
        },
        { transform: at(outX + sway * 0.2, outY + fall, turn * 2.5), opacity: 0 },
      ],
      { duration: between(1900, 2900), fill: "both" },
    );
    flight.onfinish = flight.oncancel = () => petal.remove();
  }
}
