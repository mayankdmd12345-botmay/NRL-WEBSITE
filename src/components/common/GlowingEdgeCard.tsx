"use client";

import React, { useEffect, useRef, useState } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useTheme } from "@/context/ThemeContext";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface GlowingEdgeCardProps extends React.HTMLAttributes<HTMLDivElement> {
  mode?: "dark" | "light";
  innerClassName?: string;
  children?: React.ReactNode;
}

/**
 * GlowingEdgeCard
 *
 * Card wrapper with pointer-tracking colored mesh border and magnetic glowing edges.
 * Automatically adapts to the active site theme (dark / light / crimson) unless `mode` is specified.
 */
export function GlowingEdgeCard({
  mode,
  className,
  innerClassName,
  children,
  ...props
}: GlowingEdgeCardProps) {
  const { theme } = useTheme();
  const effectiveMode: "dark" | "light" =
    mode ?? (theme === "dark" ? "dark" : "light");

  const cardRef = useRef<HTMLDivElement>(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const round = (value: number, precision = 3) =>
    parseFloat(value.toFixed(precision));
  const clamp = (value: number, min = 0, max = 100) =>
    Math.min(Math.max(value, min), max);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const perx = clamp((100 / rect.width) * x);
    const pery = clamp((100 / rect.height) * y);

    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const dx = x - cx;
    const dy = y - cy;

    let kX = Infinity;
    let kY = Infinity;
    if (dx !== 0) kX = cx / Math.abs(dx);
    if (dy !== 0) kY = cy / Math.abs(dy);
    const edge = clamp(1 / Math.min(kX, kY), 0, 1);

    let angle = 0;
    if (dx !== 0 || dy !== 0) {
      angle = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
      if (angle < 0) angle += 360;
    }

    cardRef.current.style.setProperty("--pointer-x", `${round(perx)}%`);
    cardRef.current.style.setProperty("--pointer-y", `${round(pery)}%`);
    cardRef.current.style.setProperty("--pointer-deg", `${round(angle)}deg`);
    cardRef.current.style.setProperty("--pointer-d", `${round(edge * 100)}`);

    if (isAnimating) {
      setIsAnimating(false);
      cardRef.current.classList.remove("animating");
    }
  };

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let rafId = 0;
    const timer = window.setTimeout(() => {
      if (!cardRef.current) return;
      setIsAnimating(true);
      cardRef.current.classList.add("animating");

      const angleStart = 110;
      const angleEnd = 465;
      cardRef.current.style.setProperty("--pointer-deg", `${angleStart}deg`);
      const startTime = performance.now();

      const animate = (now: number) => {
        if (!cardRef.current || !cardRef.current.classList.contains("animating")) {
          return;
        }
        const elapsed = now - startTime;

        if (elapsed > 300 && elapsed < 800) {
          const t = (elapsed - 300) / 500;
          const ease = 1 - Math.pow(1 - t, 3);
          cardRef.current.style.setProperty("--pointer-d", `${ease * 90}`);
        }
        if (elapsed > 300 && elapsed < 1800) {
          const t = (elapsed - 300) / 1500;
          const ease = t * t * t;
          const d = (angleEnd - angleStart) * (ease * 0.5) + angleStart;
          cardRef.current.style.setProperty("--pointer-deg", `${d}deg`);
        }
        if (elapsed >= 1800 && elapsed < 3600) {
          const t = (elapsed - 1800) / 1800;
          const ease = 1 - Math.pow(1 - t, 3);
          const d = (angleEnd - angleStart) * (0.5 + ease * 0.5) + angleStart;
          cardRef.current.style.setProperty("--pointer-deg", `${d}deg`);
        }
        if (elapsed > 2600 && elapsed < 3800) {
          const t = (elapsed - 2600) / 1200;
          const ease = t * t * t;
          cardRef.current.style.setProperty("--pointer-d", `${(1 - ease) * 90}`);
        }

        if (elapsed < 3800) {
          rafId = requestAnimationFrame(animate);
        } else {
          setIsAnimating(false);
          cardRef.current?.classList.remove("animating");
        }
      };

      rafId = requestAnimationFrame(animate);
    }, 350);

    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const isLight = effectiveMode === "light";

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      className={cn(
        "glowing-edge-card group relative flex flex-col rounded-xl transition-colors duration-300",
        isAnimating && "animating",
        className
      )}
      style={
        {
          "--glow-sens": "30",
          "--pointer-x": "50%",
          "--pointer-y": "50%",
          "--pointer-deg": "45deg",
          "--pointer-d": "0",
          "--color-sens": "calc(var(--glow-sens) + 20)",
          "--card-bg": isLight
            ? theme === "crimson"
              ? "linear-gradient(155deg, rgba(255,255,255,0.97) 0%, rgba(255,245,246,0.97) 100%)"
              : "linear-gradient(155deg, rgba(255,255,255,0.92) 0%, rgba(240,246,255,0.95) 100%)"
            : "linear-gradient(155deg, rgba(18, 28, 47, 0.9) 0%, rgba(10, 16, 30, 0.94) 100%)",
          "--blend": isLight ? "darken" : "soft-light",
          "--glow-blend": isLight ? "multiply" : "plus-lighter",
          "--glow-color":
            theme === "crimson"
              ? "348deg 85% 52%"
              : isLight
              ? "280deg 85% 65%"
              : "210deg 90% 72%",
          "--glow-boost": isLight ? "10%" : "0%",
        } as React.CSSProperties
      }
      {...props}
    >
      <div className="glowing-card-mesh-border" aria-hidden="true" />
      <div className="glowing-card-mesh-bg" aria-hidden="true" />
      <div className="glowing-card-glow" aria-hidden="true" />

      <div
        className={cn(
          "relative z-10 w-full h-full flex flex-col overflow-hidden rounded-[inherit] border",
          isLight
            ? theme === "crimson"
              ? "border-[#DC143C]/20"
              : "border-[#2563EB]/20"
            : "border-white/15",
          innerClassName
        )}
        style={{ background: "var(--card-bg)" }}
      >
        {children}
      </div>
    </div>
  );
}

export default GlowingEdgeCard;
