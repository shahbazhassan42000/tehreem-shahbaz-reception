"use client";

import Image from "next/image";
import { motion, transform, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { invite } from "@/lib/invite";

const AJAR = 52;
const SWUNG = 88;
const OPENING_MS = 2300;
const ease = [0.6, 0, 0.2, 1] as const;

type Phase = "loading" | "closed" | "opening" | "open";

export function Palace({ onOpen, onOpened }: { onOpen: () => void; onOpened: () => void }) {
  const [phase, setPhase] = useState<Phase>("loading");
  const reduced = useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const palace = useRef<HTMLImageElement>(null);
  const couple = useRef<HTMLImageElement>(null);

  // Hold the curtain until the painting is ready, but never longer than five seconds.
  useEffect(() => {
    let live = true;
    const ready = () => live && setPhase((p) => (p === "loading" ? "closed" : p));
    const timer = window.setTimeout(ready, 5000);
    Promise.all([palace.current?.decode(), couple.current?.decode()]).then(ready, ready);
    return () => {
      live = false;
      window.clearTimeout(timer);
    };
  }, []);

  // Scrolling walks the guest through the arch while the sun goes down.
  // Opacities use mapper functions so they follow the same measured scroll as the zoom;
  // given plain ranges, motion hands them to a separate native scroll timeline.
  const { scrollYProgress: p } = useScroll({ target: section, offset: ["start start", "end end"] });
  const still = !!reduced;
  const stageScale = useTransform(p, [0, 1], [1, still ? 1 : 1.55]);
  const coupleScale = useTransform(p, [0, 1], [1, still ? 1 : 1.16]);
  const coupleY = useTransform(p, [0, 1], ["0%", still ? "0%" : "9%"]);
  const textOpacity = useTransform(p, transform([0.1, 0.5], [1, 0]));
  const cueOpacity = useTransform(p, transform([0, 0.12], [1, 0]));
  const dusk = useTransform(p, transform([0.35, 0.98], [0, 1]));

  const opening = phase === "opening" || phase === "open";
  const door = { duration: still ? 0 : 2, ease };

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
    <section className="palace" ref={section} data-phase={phase}>
      <div className="palace-view">
        <motion.div className="stage" style={{ scale: stageScale }}>
          <picture>
            <source media="(max-aspect-ratio: 68/100)" srcSet="/images/palace-tall.webp" />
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
          <div className="doors" aria-hidden="true">
            <motion.div
              className="door door-left"
              initial={{ rotateY: AJAR }}
              animate={{ rotateY: opening ? SWUNG : AJAR }}
              transition={door}
            />
            <motion.div
              className="door door-right"
              initial={{ rotateY: -AJAR }}
              animate={{ rotateY: opening ? -SWUNG : -AJAR }}
              transition={door}
            />
          </div>
        </motion.div>

        <div className="sunburst" aria-hidden="true" />

        <motion.div className="couple" style={{ scale: coupleScale, y: coupleY }}>
          <Image
            ref={couple}
            src="/images/couple-niqab.webp"
            alt="Painting of the couple: the bride in a niqab, hijab and glasses holding roses, the groom in an ivory sherwani"
            width={1100}
            height={1660}
            sizes="(max-aspect-ratio: 68/100) 70vw, 34vh"
            loading="eager"
          />
        </motion.div>

        <motion.div className="sky" style={{ opacity: textOpacity }}>
          <header className="sky-names" aria-hidden={opening}>
            <p>You are invited to the walima of</p>
            <h1>
              {invite.groom.name}
              <br />
              &amp; {invite.bride.name}
            </h1>
          </header>
          <div className="sky-date" aria-hidden={!opening}>
            <p className="sky-weekday">{invite.weekday}</p>
            <p className="sky-day">21 March</p>
            <p>
              {invite.time}
              <br />
              {invite.venue.name}, Lahore
            </p>
          </div>
        </motion.div>

        <motion.div className="dusk" style={{ opacity: dusk }} aria-hidden="true" />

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
