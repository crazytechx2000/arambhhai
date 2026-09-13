"use client";

import { useEffect, useRef, useState } from "react";
import { Baloo_2 } from "next/font/google";
import { cn } from "@/lib/utils";
import styles from "./ArambhLogo.module.css";

const baloo = Baloo_2({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-baloo",
});

type LogoSize = "sm" | "md" | "lg";

const SIZE_MAP: Record<LogoSize, number> = {
  sm: 40, // mobile drawer
  md: 52, // header
  lg: 160, // footer, on a dark surface
};

const WORDMARK_SIZE: Record<LogoSize, string> = {
  sm: "17px",
  md: "22px",
  lg: "40px",
};

// The mark is authored at a 390px intrinsic size; every requested size
// is achieved by scaling that fixed box, so the animation geometry
// never has to be recalculated per instance.
const INTRINSIC_SIZE = 390;

export function ArambhLogo({
  size = "md",
  className,
}: {
  size?: LogoSize;
  className?: string;
}) {
  const target = SIZE_MAP[size];
  const scale = target / INTRINSIC_SIZE;

  const groupRef = useRef<HTMLDivElement>(null);
  const [flash, setFlash] = useState(false);
  const flashTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const group = groupRef.current;
    if (!group) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isPointerFine = window.matchMedia("(pointer: fine)").matches;
    const isSmallLogo = size === "md";

    if (prefersReducedMotion || !isPointerFine || isSmallLogo) return;

    function handleMouseMove(e: MouseEvent) {
      const rect = group!.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateY = ((x - centerX) / centerX) * 5;
      const rotateX = ((y - centerY) / centerY) * -5;
      group!.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
    }

    function handleMouseLeave() {
      group!.style.transform = `rotateX(0deg) rotateY(0deg) translateZ(0)`;
    }

    group.addEventListener("mousemove", handleMouseMove);
    group.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      group.removeEventListener("mousemove", handleMouseMove);
      group.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [size]);

  function handleClick() {
    setFlash(true);
    if (flashTimeout.current) clearTimeout(flashTimeout.current);
    flashTimeout.current = setTimeout(() => setFlash(false), 350);
  }

  useEffect(() => {
    return () => {
      if (flashTimeout.current) clearTimeout(flashTimeout.current);
    };
  }, []);

  return (
    <div
      className={cn(baloo.variable, "flex items-center gap-1", className)}
      role="img"
      aria-label="ArambhHai"
    >
      <div
        style={{
          width: target,
          height: target,
          position: "relative",
          perspective: 1000,
        }}
      >
        <div
          className={cn(
            styles.badgeWrapper,
            size !== "md" && styles.floatWrapper
          )}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: INTRINSIC_SIZE,
            height: INTRINSIC_SIZE,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
          }}
        >
          <div
            ref={groupRef}
            className={cn(styles.tiltGroup, size === "md" && "transform-none")}
            onClick={handleClick}
            style={
              flash && size !== "md"
                ? {
                    filter:
                      "brightness(1.15) drop-shadow(0 0 22px rgba(229,49,49,0.35))",
                  }
                : undefined
            }
          >
            <svg
              className={styles.logoSvg}
              shapeRendering="geometricPrecision"
              viewBox="0 0 390 390"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Right leg of the A — adapts to surrounding text color */}
              <polygon
                className={styles.aBlack}
                points="228,96 336,318 290,318"
              />

              {/* Left leg + swoosh, drawn as one continuous flowing
                  shape — brand red */}
              <path
                className={styles.aRed}
                d="M42,318 L168,44 C204,16 258,10 292,44 C312,64 300,90 270,96 C244,102 216,92 194,72 L148,318 Z"
              />
            </svg>
          </div>
        </div>
      </div>

      <span
        className={styles.wordmark}
        style={{
          fontSize: WORDMARK_SIZE[size],
          marginLeft: `${-0.22 * target}px`,
        }}
      >
        rambhHai
      </span>
    </div>
  );
}