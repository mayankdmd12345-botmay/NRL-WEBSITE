"use client";

import React from "react";
import { useTheme } from "@/context/ThemeContext";

interface TechMarqueeProps {
  items?: string[];
  speed?: number; // duration in seconds
  reverse?: boolean;
  className?: string;
}

export default function TechMarquee({
  items = [
    "TEAM 11 CM SHRI",
    "HYPERDRIVE 2026",
    "AUTONOMOUS NAVIGATION CHAMPIONS",
    "THE CHANGEMAKERS AWARD",
    "CMS SEC-11 ROHINI",
    "4-WHEEL DRIVE ROBOTICS",
    "STATE MACHINE FIRMWARE",
    "WAVE ENERGY GENERATION",
  ],
  speed = 28,
  reverse = false,
  className = "",
}: TechMarqueeProps) {
  const { theme } = useTheme();

  const solidTextClass =
    theme === "dark"
      ? "text-white"
      : theme === "light"
      ? "text-[#0F172A]"
      : "text-[#111827]";

  const strokeColor =
    theme === "crimson" ? "rgba(220, 20, 60, 0.72)" : "rgba(233, 30, 121, 0.65)";

  return (
    <div className={`relative w-full overflow-hidden py-4 select-none ${className}`}>
      {/* Theme-aware Edge Gradient Fades */}
      <div
        className="absolute left-0 top-0 bottom-0 w-16 sm:w-24 z-10 pointer-events-none"
        style={{
          background: "linear-gradient(to right, var(--bg-primary), transparent)",
        }}
      />
      <div
        className="absolute right-0 top-0 bottom-0 w-16 sm:w-24 z-10 pointer-events-none"
        style={{
          background: "linear-gradient(to left, var(--bg-primary), transparent)",
        }}
      />

      {/* Infinite Track */}
      <div
        className={`flex whitespace-nowrap gap-8 w-max items-center ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        }`}
        style={{ animationDuration: `${speed}s` }}
      >
        {[...items, ...items, ...items].map((text, idx) => (
          <div key={idx} className="flex items-center gap-8 group">
            <span
              className={`font-display font-black text-2xl sm:text-4xl lg:text-5xl uppercase tracking-tight transition-colors duration-200 ${
                idx % 2 === 0
                  ? solidTextClass
                  : "text-transparent"
              }`}
              style={{
                WebkitTextStroke: idx % 2 === 1 ? `1.5px ${strokeColor}` : undefined,
              }}
            >
              {text}
            </span>
            <span
              className="w-2.5 h-2.5 rounded-full flex-shrink-0"
              style={{ backgroundColor: "var(--accent-blue)" }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
