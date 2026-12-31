"use client";

import { useSyncExternalStore } from "react";
import { invite } from "@/lib/invite";

const start = Date.parse(invite.startsAt) / 1000;

const subscribe = (tick: () => void) => {
  const id = window.setInterval(tick, 1000);
  return () => window.clearInterval(id);
};
const now = () => Math.floor(Date.now() / 1000);

export function Countdown() {
  const seconds = useSyncExternalStore<number | null>(subscribe, now, () => null);
  const left = seconds === null ? null : start - seconds;

  if (left !== null && left <= 0) {
    return <p className="countdown-title">Alhamdulillah, the day is here</p>;
  }

  const units: [string, number | null][] = [
    ["days", left && Math.floor(left / 86400)],
    ["hours", left && Math.floor(left / 3600) % 24],
    ["minutes", left && Math.floor(left / 60) % 60],
    ["seconds", left && left % 60],
  ];

  return (
    <div className="countdown" role="timer" aria-live="off">
      <p className="countdown-title">Until we celebrate together, insha’Allah</p>
      <dl>
        {units.map(([unit, value]) => (
          <div key={unit}>
            <dd>{value === null ? "–" : String(value).padStart(2, "0")}</dd>
            <dt>{unit}</dt>
          </div>
        ))}
      </dl>
    </div>
  );
}
