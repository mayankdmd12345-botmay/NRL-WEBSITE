"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, Cpu, Shield } from "lucide-react";
import { siteImages } from "@/data/siteImages";

// Persists across client-side route navigation in the same tab,
// while resetting automatically on full page load / browser refresh.
let hasPlayedLandingLoader = false;

const BOOT_STAGES = [
  { threshold: 0, label: "BOOTING UNIT 297 TELEMETRY CORE..." },
  { threshold: 28, label: "CALIBRATING 4WD HYPERDRIVE-V1 DRIVE..." },
  { threshold: 58, label: "SYNCING AUTONOMOUS & CHANGEMAKER DATA..." },
  { threshold: 88, label: "SYSTEMS ONLINE — ENTERING ARENA" },
];

export default function LandingPreloader() {
  const [visible, setVisible] = useState(() => !hasPlayedLandingLoader);
  const [exiting, setExiting] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const totalDuration = prefersReducedMotion ? 300 : 950;
    const startTime = performance.now();
    let rafId = 0;
    let exitTimer: number | undefined;
    let doneTimer: number | undefined;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / totalDuration);
      // Smooth ease-out curve for progress readout
      const eased = 1 - Math.pow(1 - t, 2.2);
      const nextProgress = Math.round(eased * 100);
      setProgress(nextProgress);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        exitTimer = window.setTimeout(() => {
          setExiting(true);
          doneTimer = window.setTimeout(() => {
            hasPlayedLandingLoader = true;
            setVisible(false);
            document.body.style.overflow = prevOverflow;
          }, 480);
        }, 200);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      if (exitTimer) window.clearTimeout(exitTimer);
      if (doneTimer) window.clearTimeout(doneTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [visible]);

  const handleSkip = () => {
    setProgress(100);
    setExiting(true);
    window.setTimeout(() => {
      hasPlayedLandingLoader = true;
      setVisible(false);
      document.body.style.overflow = "";
    }, 320);
  };

  if (!visible) return null;

  const activeStage =
    [...BOOT_STAGES].reverse().find((s) => progress >= s.threshold) ?? BOOT_STAGES[0];

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading TEAM 11 CM SHRI website"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center px-6 transition-all duration-500 ease-out ${
        exiting ? "opacity-0 scale-[1.03] pointer-events-none" : "opacity-100 scale-100"
      }`}
      style={{
        background: "linear-gradient(160deg, #0A0215 0%, #060E1E 45%, #0B1420 100%)",
      }}
    >
      {/* Background Technical Grid */}
      <div
        className="absolute inset-0 spatial-grid-bg opacity-50 pointer-events-none"
        aria-hidden="true"
      />

      {/* Top Accent Bar */}
      <div className="absolute top-0 left-0 right-0 h-1 gradient-accent-bar" />

      {/* Main Preloader Card */}
      <div className="relative z-10 max-w-md w-full flex flex-col items-center text-center space-y-7">
        {/* Top Competition Pill */}
        <div className="spatial-pill inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-tech font-bold uppercase tracking-[0.2em] text-[#168CFF]">
          <Shield className="w-3.5 h-3.5 text-[#E91E79]" />
          <span>NRL 2026 • TEAM NO. 297</span>
        </div>

        {/* Center Orbital Logo + Precision Rings */}
        <div className="relative w-40 h-40 sm:w-44 sm:h-44 flex items-center justify-center">
          {/* Outer Rotating Ring */}
          <svg
            viewBox="0 0 180 180"
            className="w-full h-full animate-spin"
            style={{ animationDuration: "6s" }}
          >
            <defs>
              <linearGradient id="preloaderRing" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#E91E79" />
                <stop offset="50%" stopColor="#8B5CF6" />
                <stop offset="100%" stopColor="#168CFF" />
              </linearGradient>
            </defs>
            <circle
              cx="90"
              cy="90"
              r="82"
              fill="none"
              stroke="url(#preloaderRing)"
              strokeWidth="2.5"
              strokeDasharray="95 45 25 35"
              strokeLinecap="round"
            />
          </svg>

          {/* Counter-Rotating Inner Ring */}
          <svg
            viewBox="0 0 180 180"
            className="absolute inset-0 w-full h-full animate-spin"
            style={{ animationDuration: "10s", animationDirection: "reverse" }}
          >
            <circle
              cx="90"
              cy="90"
              r="68"
              fill="none"
              stroke="#168CFF"
              strokeWidth="1.2"
              strokeDasharray="8 12"
              opacity="0.55"
            />
          </svg>

          {/* Center Team Logo */}
          <div className="absolute w-24 h-24 rounded-full overflow-hidden border-2 border-[#8B5CF6]/60 bg-[#0A0F1E] shadow-2xl">
            <Image
              src={siteImages.logo.main}
              alt="TEAM 11 CM SHRI Logo"
              fill
              sizes="96px"
              priority
              className="object-cover"
            />
          </div>
        </div>

        {/* Brand Typography */}
        <div className="space-y-1.5">
          <h1 className="font-heading font-black text-2xl sm:text-3xl uppercase tracking-tight text-white">
            TEAM 11 <span className="gradient-text-brand">CM SHRI</span>
          </h1>
          <p className="font-tech text-xs sm:text-sm tracking-[0.25em] text-[#B8C1D1] uppercase">
            INNOVATE • ENGINEER • INSPIRE
          </p>
        </div>

        {/* Progress Bar + Stepped Boot Status */}
        <div className="w-full space-y-3">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-[#168CFF] flex items-center gap-1.5 truncate pr-2">
              <Cpu className="w-3.5 h-3.5 text-[#E91E79] flex-shrink-0" />
              <span className="truncate">{activeStage.label}</span>
            </span>
            <span className="text-white font-bold tabular-nums flex-shrink-0">
              {String(progress).padStart(2, "0")}%
            </span>
          </div>

          <div className="w-full h-2 rounded-full bg-[#101827] border border-[#273449] overflow-hidden p-[1px]">
            <div
              className="h-full rounded-full gradient-accent-bar transition-[width] duration-75 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Skip Intro Button */}
        <button
          type="button"
          onClick={handleSkip}
          className="spatial-pill inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[11px] font-mono text-[#B8C1D1] hover:text-white hover:border-[#E91E79] transition-colors"
        >
          <span>SKIP INTRO</span>
          <ArrowRight className="w-3 h-3 text-[#E91E79]" />
        </button>
      </div>
    </div>
  );
}
