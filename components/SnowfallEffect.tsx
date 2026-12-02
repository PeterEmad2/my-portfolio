"use client";

import { Snowfall } from "@namnguyenthanhwork/react-snowfall-effect";
import { useEffect, useState } from "react";

export default function SnowfallEffect() {
  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(media.matches);
    setIsMobile(window.innerWidth < 768);

    const handleMotionChange = () => setReducedMotion(media.matches);
    const handleResize = () => setIsMobile(window.innerWidth < 768);

    media.addEventListener("change", handleMotionChange);
    window.addEventListener("resize", handleResize);

    // Defer canvas mounting until after initial paint / idle
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    let idleId: number | undefined;
    let timerId: ReturnType<typeof setTimeout> | undefined;

    if (typeof win.requestIdleCallback === "function") {
      idleId = win.requestIdleCallback(() => setMounted(true));
    } else {
      timerId = setTimeout(() => setMounted(true), 200);
    }

    return () => {
      media.removeEventListener("change", handleMotionChange);
      window.removeEventListener("resize", handleResize);
      if (idleId !== undefined && typeof win.cancelIdleCallback === "function") {
        win.cancelIdleCallback(idleId);
      }
      if (timerId !== undefined) clearTimeout(timerId);
    };
  }, []);

  if (!mounted || reducedMotion) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-10" aria-hidden="true">
      {/* Background — tiny, soft drift */}
      <Snowfall
        snowflakeCount={isMobile ? 16 : 40}
        size={{ min: 1.5, max: 3.5 }}
        speed={{ min: 0.25, max: 0.6 }}
        wind={{ min: -0.3, max: 0.3 }}
        opacity={{ min: 0.12, max: 0.3 }}
      />

      {/* Foreground — larger, follows mouse on desktop only */}
      <Snowfall
        snowflakeCount={isMobile ? 10 : 20}
        size={{ min: 5, max: 10 }}
        speed={{ min: 0.7, max: 1.5 }}
        wind={{ min: -0.6, max: 0.6 }}
        followMouse={!isMobile}
        opacity={{ min: 0.45, max: 0.8 }}
      />
    </div>
  );
}
