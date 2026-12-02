"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const IMAGE_SIZES =
  "(max-width: 640px) 112px, (max-width: 768px) 144px, (max-width: 1024px) 192px, (max-width: 1280px) 256px, 320px";

export default function VenomHover() {
  const maskRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const coordsRef = useRef({ x: 0, y: 0, active: false });

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const getRadius = () => {
    if (!coordsRef.current.active || typeof window === "undefined") return 0;
    const w = window.innerWidth;
    if (w < 640) return 120;
    if (w < 768) return 140;
    if (w < 1024) return 170;
    return 200;
  };

  const scheduleMaskUpdate = () => {
    if (rafRef.current !== null) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const el = maskRef.current;
      if (!el) return;
      const { x, y } = coordsRef.current;
      const radius = getRadius();
      const mask = `radial-gradient(circle ${radius}px at ${x}px ${y}px, black 50%, transparent 100%)`;
      el.style.maskImage = mask;
      el.style.webkitMaskImage = mask;
    });
  };

  const updatePosition = (clientX: number, clientY: number, rect: DOMRect) => {
    coordsRef.current.x = clientX - rect.left;
    coordsRef.current.y = clientY - rect.top;
    scheduleMaskUpdate();
  };

  return (
    <div
      className="
        relative
        w-28 sm:w-36 md:w-48 lg:w-64 xl:w-80
        aspect-108/154.5
        overflow-hidden
        rounded-xl
        touch-none
      "
      onMouseEnter={(e) => {
        coordsRef.current.active = true;
        updatePosition(
          e.clientX,
          e.clientY,
          e.currentTarget.getBoundingClientRect(),
        );
      }}
      onMouseMove={(e) =>
        updatePosition(
          e.clientX,
          e.clientY,
          e.currentTarget.getBoundingClientRect(),
        )
      }
      onMouseLeave={() => {
        coordsRef.current.active = false;
        scheduleMaskUpdate();
      }}
      onTouchStart={(e) => {
        coordsRef.current.active = true;
        const touch = e.touches[0];
        if (touch) {
          updatePosition(
            touch.clientX,
            touch.clientY,
            e.currentTarget.getBoundingClientRect(),
          );
        }
      }}
      onTouchMove={(e) => {
        const touch = e.touches[0];
        if (touch) {
          updatePosition(
            touch.clientX,
            touch.clientY,
            e.currentTarget.getBoundingClientRect(),
          );
        }
      }}
      onTouchEnd={() => {
        coordsRef.current.active = false;
        scheduleMaskUpdate();
      }}
    >
      <Image
        src="/face.jpeg"
        alt="Peter Emad"
        fill
        priority
        sizes={IMAGE_SIZES}
        className="object-cover"
      />

      <div
        ref={maskRef}
        className="absolute inset-0 pointer-events-none"
        style={{
          maskImage:
            "radial-gradient(circle 0px at 0px 0px, black 50%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(circle 0px at 0px 0px, black 50%, transparent 100%)",
        }}
      >
        <Image
          src="/venom.jpg"
          alt=""
          aria-hidden="true"
          fill
          sizes={IMAGE_SIZES}
          className="object-cover"
        />
      </div>
    </div>
  );
}
