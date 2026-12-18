"use client";

import { useEffect, useRef } from "react";

export function CardPreview() {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch" || reducedMotion.matches) return;
      const bounds = stage.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      stage.style.setProperty("--tilt-x", `${-y * 25}deg`);
      stage.style.setProperty("--tilt-y", `${x * 34}deg`);
    };
    const onLeave = () => {
      stage.style.removeProperty("--tilt-x");
      stage.style.removeProperty("--tilt-y");
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) stage.classList.remove("is-playing");
        else if (entry.intersectionRatio >= 0.45) stage.classList.add("is-playing");
      },
      { threshold: [0, 0.45] },
    );
    const observe = () => {
      observer.disconnect();
      stage.classList.remove("is-playing");
      if (!reducedMotion.matches) observer.observe(stage);
    };

    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerleave", onLeave);
    reducedMotion.addEventListener("change", observe);
    observe();
    return () => {
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
      reducedMotion.removeEventListener("change", observe);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="card-stage" ref={stageRef}>
      <div className="card-tilt">
        <div
          className="card-face"
          role="img"
          aria-label="White QRDose card with its navy logo and tap or scan instructions"
        />
      </div>
    </div>
  );
}
