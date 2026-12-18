"use client";

import { useEffect, useRef, useState } from "react";

const clamp = (n: number) => Math.max(0, Math.min(1, n));
const smooth = (n: number) => n * n * (3 - 2 * n);

function scrub(video: HTMLVideoElement | undefined, fraction: number) {
  if (!video || !Number.isFinite(video.duration)) return;
  const time = clamp(fraction) * Math.max(0, video.duration - 0.06);
  if (Math.abs(video.currentTime - time) > 0.04) video.currentTime = time;
}

// Wraps the homepage and drives its scroll-linked story and testimonial.
export function HomeMotion({ children }: { children: React.ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [motion, setMotion] = useState(false);

  useEffect(() => {
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setMotion(!reducedMotion.matches);
    onChange();
    reducedMotion.addEventListener("change", onChange);
    return () => reducedMotion.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !motion) return;
    const track = root.querySelector<HTMLElement>(".track");
    const stage = root.querySelector<HTMLElement>(".stage");
    const familyScroll = root.querySelector<HTMLElement>(".family-scroll");
    const familyStage = root.querySelector<HTMLElement>(".family-stage");
    if (!track || !stage || !familyScroll || !familyStage) return;
    const films = Array.from(stage.querySelectorAll<HTMLVideoElement>(".story-film"));

    const updateFamily = () => {
      const distance = familyScroll.offsetHeight - familyStage.offsetHeight;
      if (distance <= 0) return;
      const progress = clamp(-familyScroll.getBoundingClientRect().top / distance);
      familyStage.style.setProperty("--family-inset", String(1 - smooth(clamp(progress / 0.5))));
      familyStage.style.setProperty("--family-quote", String(clamp((progress - 0.52) / 0.27)));
    };

    const updateStory = () => {
      const top = track.getBoundingClientRect().top;
      if (top > innerHeight * 1.5) return;
      for (const v of films) if (!v.hasAttribute("src") && v.dataset.src) v.src = v.dataset.src;
      const distance = track.offsetHeight - stage.offsetHeight;
      const progress = distance > 0 ? clamp(-top / distance) : 0;
      scrub(films[0], progress / 0.22);
      scrub(films[1], (progress - 0.17) / 0.37);
      scrub(films[2], (progress - 0.54) / 0.42);
      const s = stage.style;
      s.setProperty("--tap", String(clamp((progress - 0.14) / 0.1)));
      s.setProperty("--inset", String(1 - smooth(clamp(progress / 0.25))));
      s.setProperty("--zoom", String(1 + 0.07 * clamp(progress / 0.54)));
      s.setProperty("--arrival", String(clamp((progress - 0.55) / 0.15)));
      s.setProperty("--mom-caption", String(1 - clamp((progress - 0.52) / 0.08)));
      s.setProperty("--daughter-caption", String(clamp((progress - 0.65) / 0.1)));
    };

    let frame = 0;
    const update = () => {
      frame = 0;
      updateFamily();
      updateStory();
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const markReady = (e: Event) => (e.target as HTMLElement).classList.add("ready");

    for (const v of films) {
      v.addEventListener("loadedmetadata", schedule);
      v.addEventListener("loadeddata", markReady);
    }
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    addEventListener("pageshow", schedule);
    update();

    return () => {
      cancelAnimationFrame(frame);
      for (const v of films) {
        v.removeEventListener("loadedmetadata", schedule);
        v.removeEventListener("loadeddata", markReady);
      }
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
      removeEventListener("pageshow", schedule);
    };
  }, [motion]);

  return (
    <div ref={rootRef} className={motion ? "qd-site qd-home motion" : "qd-site qd-home"}>
      {children}
    </div>
  );
}
