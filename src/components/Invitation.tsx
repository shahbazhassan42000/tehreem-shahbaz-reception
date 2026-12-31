"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { invite } from "@/lib/invite";
import { AddToCalendar } from "./AddToCalendar";
import { Countdown } from "./Countdown";
import { Lanterns } from "./Lanterns";
import { Palace } from "./Palace";
import { Petals } from "./Petals";

const VOLUME = 0.35;

export function Invitation() {
  const [opened, setOpened] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);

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

  return (
    <main>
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

      {/* Out of reach of the keyboard until the doors open. */}
      <div inert={!opened}>
        <section className="families" aria-label="Invitation">
          <p className="bismillah" lang="ar" dir="rtl">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </p>
          <p className="families-lead">
            With the blessings of Allah, our families invite you to join us at the walima of
          </p>
          <div className="couple-names">
            <div>
              <h2>{invite.groom.name}</h2>
              <p>son of {invite.groom.father}</p>
            </div>
            <span className="ampersand" aria-label="and">
              &amp;
            </span>
            <div>
              <h2>{invite.bride.fullName}</h2>
              <p>daughter of {invite.bride.father}</p>
            </div>
          </div>
          <figure className="ayah">
            <p lang="ar" dir="rtl">
              وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً
            </p>
            <blockquote>And He placed between you affection and mercy.</blockquote>
            <figcaption>Surah Ar-Rum, 30:21</figcaption>
          </figure>
        </section>

        <section className="evening" aria-label="Day, time and place">
          <Lanterns />
          <Countdown />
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
