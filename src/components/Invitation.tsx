"use client";

import Image from "next/image";
import { type MouseEvent, useCallback, useEffect, useRef, useState } from "react";
import { invite } from "@/lib/invite";
import { spreadPetals } from "@/lib/spread-petals";
import { AddToCalendar } from "./AddToCalendar";
import { Lanterns } from "./Lanterns";
import { Palace } from "./Palace";
import { Petals } from "./Petals";

const VOLUME = 0.35;

export function Invitation() {
  const [opened, setOpened] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);
  const burst = useRef<HTMLDivElement>(null);

  // The page stays still behind the doors until the guest opens them.
  useEffect(() => {
    if (opened) return;
    window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    document.documentElement.classList.add("is-locked");
    return () => document.documentElement.classList.remove("is-locked");
  }, [opened]);

  // Don't keep singing from a background tab or a locked phone.
  useEffect(() => {
    let resume = false;
    const onVisibility = () => {
      const el = audio.current;
      if (!el) return;
      if (document.hidden) {
        resume = !el.paused;
        el.pause();
      } else if (resume) {
        el.play().catch(() => undefined);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const play = useCallback(() => {
    const el = audio.current;
    if (!el) return;
    el.volume = VOLUME;
    el.play().catch(() => undefined);
  }, []);

  // Start the song with the page. Browsers that block sound before a tap refuse this
  // quietly, and opening the doors starts it instead.
  useEffect(() => {
    if (!document.hidden) play();
  }, [play]);

  const toggle = () => (playing ? audio.current?.pause() : play());

  // Every tap, anywhere, scatters petals. Scrolling is not a click, so it stays quiet.
  const scatter = (e: MouseEvent<HTMLElement>) => {
    if (!burst.current) return;
    let { clientX: x, clientY: y } = e;
    if (e.detail === 0) {
      // Pressed from the keyboard: there is no pointer, so start from the button itself.
      const box = (e.target as Element).getBoundingClientRect();
      x = box.left + box.width / 2;
      y = box.top + box.height / 2;
    }
    spreadPetals(burst.current, x, y);
  };

  return (
    <main onClick={scatter}>
      <audio
        ref={audio}
        src="/audio/walima.mp3"
        loop
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />

      <Palace onOpen={play} onOpened={() => setOpened(true)} />
      <Petals />
      <div ref={burst} className="petal-burst" aria-hidden="true" />

      {/* Out of reach of the keyboard until the doors open. */}
      <div inert={!opened}>
        <section className="evening" aria-label="Day, time and place">
          <Lanterns />
        </section>

        <section className="closing">
          <Image className="roses roses-left" src="/images/roses.webp" alt="" width={640} height={745} />
          <Image className="roses roses-right" src="/images/roses.webp" alt="" width={640} height={745} />
          <div className="closing-copy">
            <h2>Your presence and your duas will complete our joy</h2>
            <p className="closing-names">
              {invite.groom.name} &amp; {invite.bride.name}
            </p>
            <div className="actions">
              <AddToCalendar />
              <a className="button button-quiet" href={invite.venue.mapsUrl} target="_blank" rel="noreferrer">
                Get directions
              </a>
            </div>
            <address className="contacts">
              <h3>For any questions, please call</h3>
              <ul>
                {invite.contacts.map(({ name, phone, tel }) => (
                  <li key={tel}>
                    <a href={`tel:${tel}`}>
                      <span>{name}</span> {phone}
                    </a>
                  </li>
                ))}
              </ul>
            </address>
          </div>
        </section>
      </div>

      {(opened || playing) && (
        <button
          type="button"
          className="music"
          onClick={toggle}
          aria-label={playing ? "Pause the music" : "Play the music"}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {playing ? (
              <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4ZM15.5 9a4.2 4.2 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11" />
            ) : (
              <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4ZM16 9.500l5 5m0-5-5 5" />
            )}
          </svg>
        </button>
      )}
    </main>
  );
}
