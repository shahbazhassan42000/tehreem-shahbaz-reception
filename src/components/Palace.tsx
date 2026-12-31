"use client";

import Image from "next/image";
import {
  motion,
  transform,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { invite } from "@/lib/invite";
import { Gate, PadlockAndPlaque } from "./Gate";
import { Story } from "./Story";

/** Key, lock and doors together; matches the delays in globals.css. */
const OPENING_MS = 4300;
const TALL = "(max-aspect-ratio: 68/100)";
/** How far through the pinned scroll the walk-in ends and the words appear. */
const ARRIVED = 0.5;

type Phase = "loading" | "closed" | "opening" | "open";

const decode = (src: string) => {
  const img = new window.Image();
  img.src = src;
  return img.decode();
};

export function Palace({ onOpen, onOpened }: { onOpen: () => void; onOpened: () => void }) {
  const [phase, setPhase] = useState<Phase>("loading");
  const [arrived, setArrived] = useState(false);
  const still = !!useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const palace = useRef<HTMLImageElement>(null);
  const couple = useRef<HTMLImageElement>(null);

  // Hold the curtain until the paintings are ready, but never longer than five seconds.
  useEffect(() => {
    let live = true;
    const ready = () => live && setPhase((p) => (p === "loading" ? "closed" : p));
    const timer = window.setTimeout(ready, 5000);
    const gate = window.matchMedia(TALL).matches ? "/images/gate-tall.webp" : "/images/gate-wide.webp";
    Promise.all([palace.current?.decode(), couple.current?.decode(), decode(gate)]).then(ready, ready);
    return () => {
      live = false;
      window.clearTimeout(timer);
    };
  }, []);

  // Scrolling walks the guest through the arch and into a pink and beige mist.
  // Mapper functions, not plain ranges: motion hands plain opacity ranges to a separate
  // native scroll timeline, which can disagree with the measured scroll.
  const { scrollYProgress: p } = useScroll({ target: section, offset: ["start start", "end end"] });
  const stageScale = useTransform(p, transform([0, ARRIVED], [1, still ? 1 : 1.55]));
  const coupleScale = useTransform(p, transform([0, ARRIVED], [1, still ? 1 : 1.16]));
  const coupleY = useTransform(p, transform([0, ARRIVED], ["0%", still ? "0%" : "9%"]));
  const skyOpacity = useTransform(p, transform([0.05, 0.28], [1, 0]));
  const cueOpacity = useTransform(p, transform([0, 0.06], [1, 0]));
  const mist = useTransform(p, transform([0.16, ARRIVED - 0.02], [0, 1]));
  useMotionValueEvent(p, "change", (v) => setArrived(v >= ARRIVED - 0.02));

  const opening = phase === "opening" || phase === "open";

  const open = () => {
    if (phase !== "closed") return;
    setPhase("opening");
    onOpen();
    window.setTimeout(
      () => {
        setPhase("open");
        onOpened();
      },
      still ? 200 : OPENING_MS,
    );
  };

  return (
    <section className="palace" ref={section} data-phase={phase} data-open={opening}>
      <div className="palace-view">
        <motion.div className="stage" style={{ scale: stageScale }}>
          <picture>
            <source media={TALL} srcSet="/images/palace-tall.webp" />
            <source
              srcSet="/images/palace-wide-sm.webp 1600w, /images/palace-wide.webp 2880w"
              sizes="112vw"
            />
            {/* Already optimised by hand; next/image can't swap artwork by aspect ratio. */}
            <img
              ref={palace}
              className="stage-painting"
              src="/images/palace-wide-sm.webp"
              alt="A marble palace arch covered in roses, looking onto a garden at sunset"
              fetchPriority="high"
            />
          </picture>
        </motion.div>

        <motion.div className="couple" style={{ scale: coupleScale, y: coupleY }}>
          <div className="couple-walk">
            <Image
              ref={couple}
              src="/images/bride-and-groom.webp"
              alt="Painting of the couple: the bride in a pink hijab and niqab and a mint gown, holding roses; the groom in a navy three-piece suit with a pink tie"
              width={1480}
              height={1835}
              sizes="(max-aspect-ratio: 68/100) 70vw, 44vh"
              loading="eager"
            />
          </div>
        </motion.div>

        {/* The gate shares the stage's geometry but stands in front of the couple. */}
        <motion.div className="stage stage-gate" style={{ scale: stageScale }}>
          <Gate />
        </motion.div>

        <div className="sunburst" aria-hidden="true" />

        <motion.header className="sky" style={{ opacity: skyOpacity }}>
          <div className="sky-text">
            <p>You are invited to the walima of</p>
            <h1>
              {invite.groom.name}
              <br />
              &amp; {invite.bride.name}
            </h1>
            <p className="sky-date">
              {invite.weekday}, {invite.date}
            </p>
          </div>
        </motion.header>

        {phase !== "open" && <PadlockAndPlaque onUnlock={open} />}

        <motion.div className="mist" style={{ opacity: mist }} aria-hidden="true" />
        <Story told={arrived} />

        {!opening && (
          <button type="button" className="button open-button" onClick={open} disabled={phase === "loading"}>
            Open invitation
          </button>
        )}
        {phase === "open" && (
          <motion.p className="scroll-cue" style={{ opacity: cueOpacity }}>
            Scroll to come in
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m5 9 7 7 7-7" />
            </svg>
          </motion.p>
        )}

        <div className="curtain" role="status">
          {phase === "loading" && <span>Preparing your invitation</span>}
        </div>
      </div>
    </section>
  );
}
