import { invite } from "@/lib/invite";
import { Countdown } from "./Countdown";

/** Two leaves cut to the shape of the arch. They swing when .palace has data-open="true". */
export function Gate() {
  return (
    <div className="doors" aria-hidden="true">
      <div className="door door-left" />
      <div className="door door-right" />
    </div>
  );
}

export function PadlockAndPlaque({ onUnlock }: { onUnlock: () => void }) {
  return (
    <div className="gate-front">
      <div className="plaque">
        <p>The walima of</p>
        <p className="plaque-names">
          {invite.groom.name} &amp; {invite.bride.name}
        </p>
        <Countdown />
      </div>
      <Padlock onUnlock={onUnlock} />
    </div>
  );
}

/** The key slides into the keyhole at (160, 168), turns, and the shackle springs open.
    A shortcut for pointers only: keyboards and screen readers use the "Open invitation" button. */
function Padlock({ onUnlock }: { onUnlock: () => void }) {
  return (
    <svg className="padlock" viewBox="0 0 320 250" aria-hidden="true" onClick={onUnlock}>
      <defs>
        <linearGradient id="brass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6dfa0" />
          <stop offset="0.45" stopColor="#cf9f4c" />
          <stop offset="1" stopColor="#8a5f24" />
        </linearGradient>
        <linearGradient id="brass-rod" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8a5f24" />
          <stop offset="0.35" stopColor="#f8e6b4" />
          <stop offset="1" stopColor="#94682b" />
        </linearGradient>
        <clipPath id="outside-keyhole">
          <rect x="160" y="-100" width="400" height="500" />
        </clipPath>
      </defs>

      <rect
        x="98"
        y="58"
        width="124"
        height="22"
        rx="11"
        fill="url(#brass)"
        stroke="#6d4a1c"
        strokeWidth="1.5"
      />

      <g className="shackle">
        <path d="M124 126V66a36 36 0 0 1 72 0v84" fill="none" stroke="#6d4a1c" strokeWidth="17" />
        <path d="M124 126V66a36 36 0 0 1 72 0v84" fill="none" stroke="url(#brass-rod)" strokeWidth="13.5" />
      </g>

      <path
        d="M104 108h112c8 0 14 6 14 14v44c0 40-32 66-70 76-38-10-70-36-70-76v-44c0-8 6-14 14-14Z"
        fill="url(#brass)"
        stroke="#6d4a1c"
        strokeWidth="2"
      />
      <path
        d="M108 118h104c5 0 8 3 8 8v40c0 33-27 56-60 65-33-9-60-32-60-65v-40c0-5 3-8 8-8Z"
        fill="none"
        stroke="#7b5521"
        strokeWidth="1.5"
      />
      {/* Six engraved petals around the keyhole */}
      <g fill="#e9c987" stroke="#7b5521" strokeWidth="1.3">
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <path key={a} d="M160 150c-9-9-8-20 0-28 8 8 9 19 0 28Z" transform={`rotate(${a} 160 168)`} />
        ))}
      </g>
      <circle cx="160" cy="168" r="17" fill="#d8ab58" stroke="#6d4a1c" strokeWidth="1.5" />
      <path d="M160 157a7 7 0 0 1 3.600 13l3 10h-13.200l3-10a7 7 0 0 1 3.600-13Z" fill="#38200f" />

      <g className="key-turn">
        <g clipPath="url(#outside-keyhole)">
          <g className="key-slide" stroke="#6d4a1c" strokeWidth="1.5">
            <path d="M232 168v13h7v-5h5v8h8v-16Z" fill="#c99746" />
            <rect x="228" y="163.500" width="56" height="9" rx="3" fill="url(#brass)" />
            <rect x="272" y="160" width="7" height="16" rx="2.500" fill="url(#brass)" />
            <path
              d="M282 168c0-7 5-9 8-9-3-8 3-14 10-14s12 6 10 13c8 0 10 5 10 10s-3 10-10 10c2 7-3 13-10 13s-13-6-10-14c-3 0-8-2-8-9Zm18-5a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z"
              fill="url(#brass)"
              fillRule="evenodd"
            />
          </g>
        </g>
      </g>
    </svg>
  );
}
