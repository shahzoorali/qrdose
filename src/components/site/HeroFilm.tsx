"use client";

import { useEffect, useRef, useState } from "react";
import { SiteNav } from "./SiteNav";

const SHOT_LENGTH = 4;
const TAP_TIME = 3.5;
const headlines = [
  <>
    Let family know when
    <br /> you’ve taken your medication.
  </>,
  "All it takes is a tap.",
  "Your family hears from you.",
];

type VideoWithFrames = HTMLVideoElement & {
  requestVideoFrameCallback?: (cb: (now: number, meta: { mediaTime: number }) => void) => number;
  cancelVideoFrameCallback?: (handle: number) => void;
};

export function HeroFilm() {
  const sectionRef = useRef<HTMLElement>(null);
  const filmRef = useRef<HTMLVideoElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const userPaused = useRef(false);
  const [shot, setShot] = useState(0);
  const [showSent, setShowSent] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const film = filmRef.current as VideoWithFrames | null;
    const section = sectionRef.current;
    if (!film || !section) return;
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    let frameHandle = 0;
    let visible = true;

    const displayShot = (time = film.currentTime) => {
      const current = Math.min(2, Math.floor(time / SHOT_LENGTH));
      setShot(current);
      const withinShot = time - current * SHOT_LENGTH;
      const ramp = Math.max(0, Math.min(1, withinShot / 0.7, (SHOT_LENGTH - withinShot) / 0.32));
      if (titleRef.current) {
        titleRef.current.style.opacity = String(
          reducedMotion.matches || film.paused ? 1 : ramp * ramp * (3 - 2 * ramp),
        );
      }
      setShowSent(current === 1 && time + 0.001 >= SHOT_LENGTH + TAP_TIME * 0.8);
    };

    const onFrame = (_: number, meta: { mediaTime: number }) => {
      displayShot(meta.mediaTime);
      frameHandle = film.requestVideoFrameCallback!(onFrame);
    };
    const onTime = () => displayShot();
    const onPlay = () => setPlaying(true);
    const onPause = () => {
      setPlaying(false);
      displayShot();
    };
    const tryPlay = () => {
      film.play().catch(() => setPlaying(false));
    };
    const sync = () => {
      const shouldPlay = visible && !document.hidden && !userPaused.current && !reducedMotion.matches;
      if (shouldPlay && film.paused) tryPlay();
      else if (!shouldPlay && !film.paused) film.pause();
    };
    const onMotionChange = () => {
      if (reducedMotion.matches) userPaused.current = true;
      sync();
    };

    if (film.requestVideoFrameCallback) frameHandle = film.requestVideoFrameCallback(onFrame);
    else film.addEventListener("timeupdate", onTime);
    film.addEventListener("seeked", onTime);
    film.addEventListener("play", onPlay);
    film.addEventListener("pause", onPause);
    reducedMotion.addEventListener("change", onMotionChange);
    document.addEventListener("visibilitychange", sync);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(section);

    if (reducedMotion.matches || window.location.search.includes("still")) userPaused.current = true;
    sync();

    return () => {
      if (frameHandle) film.cancelVideoFrameCallback?.(frameHandle);
      film.removeEventListener("timeupdate", onTime);
      film.removeEventListener("seeked", onTime);
      film.removeEventListener("play", onPlay);
      film.removeEventListener("pause", onPause);
      reducedMotion.removeEventListener("change", onMotionChange);
      document.removeEventListener("visibilitychange", sync);
      observer.disconnect();
    };
  }, []);

  const toggle = () => {
    const film = filmRef.current;
    if (!film) return;
    if (film.paused) {
      userPaused.current = false;
      film.play().catch(() => setPlaying(false));
    } else {
      userPaused.current = true;
      film.pause();
    }
  };

  return (
    <section ref={sectionRef} className="hero" id="top" aria-labelledby="hero-title">
      <video
        ref={filmRef}
        muted
        loop
        playsInline
        preload="metadata"
        poster="/site/hero-opening.jpg"
        src="/site/hero-film.mp4"
        aria-hidden="true"
      />
      <SiteNav />
      <div className="hero-bottom">
        <div className="hero-message chat-excerpt sent" hidden={!showSent}>
          <time dateTime="08:04">
            <b>Today</b> 8:04 AM
          </time>
          <div className="bubble">Just took my morning meds. Love, Linda</div>
          <span className="receipt">Delivered</span>
        </div>
        <div className="hero-message chat-excerpt incoming" hidden={shot !== 2}>
          <time dateTime="08:04">
            <b>Today</b> 8:04 AM
          </time>
          <div className="bubble">Just took my morning meds. Love, Linda</div>
        </div>
        <h1 id="hero-title" ref={titleRef}>
          {headlines[shot]}
        </h1>
        <p className="hero-description">
          Tap your QRDose card to send a check-in by text or email. Your family can read it without
          downloading an app.
        </p>
        <div className="hero-controls">
          <span className="segments" aria-hidden="true">
            {headlines.map((_, i) => (
              <i key={i} className={i === shot ? "active" : undefined} />
            ))}
          </span>
          <button
            className={playing ? "hero-toggle playing" : "hero-toggle"}
            type="button"
            aria-label={playing ? "Pause hero video" : "Play hero video"}
            onClick={toggle}
          >
            <span aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
