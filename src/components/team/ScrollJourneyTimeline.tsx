"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { JourneyMilestone } from "@/types";
import { useTheme } from "@/context/ThemeContext";
import GlowingEdgeCard from "@/components/common/GlowingEdgeCard";

interface ScrollJourneyTimelineProps {
  journey: JourneyMilestone[];
}

export default function ScrollJourneyTimeline({ journey }: ScrollJourneyTimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { theme } = useTheme();
  const [scrollPct, setScrollPct] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 60%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  const tipTop = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    setScrollPct(Math.round(Math.min(1, Math.max(0, latest)) * 100));
  });

  const isCrimson = theme === "crimson";
  const gradStart = isCrimson ? "#DC143C" : "#E91E79";
  const gradMid = isCrimson ? "#B91C1C" : "#8B5CF6";
  const gradEnd = isCrimson ? "#EF4444" : "#168CFF";
  const trackStroke = theme === "dark" ? "rgba(39, 52, 73, 0.7)" : "rgba(148, 163, 184, 0.45)";

  // Precision stepped circuit-style SVG path down the timeline rail
  const svgPath =
    "M 16 0 L 16 140 C 16 165, 26 175, 26 200 L 26 320 C 26 345, 16 355, 16 380 L 16 520 C 16 545, 6 555, 6 580 L 6 700 C 6 725, 16 735, 16 760 L 16 1000";

  return (
    <div ref={containerRef} className="relative space-y-6">
      {/* Live Scroll Telemetry Header */}
      <div className="flex items-center justify-between gap-3 pl-10 sm:pl-14">
        <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#7E8B9F]">
          SCROLL TO TRACE SEASON JOURNEY
        </span>
        <span
          className="px-2.5 py-1 rounded-full text-[11px] font-mono font-bold border tabular-nums"
          style={{
            color: isCrimson ? "#DC143C" : "#168CFF",
            borderColor: isCrimson ? "rgba(220,20,60,0.35)" : "rgba(22,140,255,0.35)",
            backgroundColor: isCrimson ? "rgba(220,20,60,0.08)" : "rgba(22,140,255,0.08)",
          }}
        >
          TRACE {String(prefersReducedMotion ? 100 : scrollPct).padStart(2, "0")}%
        </span>
      </div>

      <div className="relative pl-10 sm:pl-14">
        {/* Left SVG Scroll-Driven Connector Track */}
        <div
          className="absolute left-1 sm:left-3 top-2 bottom-2 w-8 pointer-events-none"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 32 1000"
            preserveAspectRatio="none"
            className="w-full h-full overflow-visible"
          >
            <defs>
              <linearGradient id="journeyScrollGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={gradStart} />
                <stop offset="50%" stopColor={gradMid} />
                <stop offset="100%" stopColor={gradEnd} />
              </linearGradient>
            </defs>

            {/* Base Faint Dashed Track */}
            <path
              d={svgPath}
              fill="none"
              stroke={trackStroke}
              strokeWidth="2.5"
              strokeDasharray="6 6"
              vectorEffect="non-scaling-stroke"
            />

            {/* Animated Foreground SVG Line Drawn by Scroll Percentage */}
            <motion.path
              d={svgPath}
              fill="none"
              stroke="url(#journeyScrollGrad)"
              strokeWidth="3.5"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              style={prefersReducedMotion ? undefined : { pathLength: smoothProgress }}
            />
          </svg>

          {/* Moving Leading Pulse Dot Riding the Drawn SVG Tip */}
          {!prefersReducedMotion && (
            <motion.div
              style={{ top: tipTop }}
              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full border-2 border-white shadow-md"
            >
              <span
                className="block w-full h-full rounded-full"
                style={{ backgroundColor: gradStart }}
              />
            </motion.div>
          )}
        </div>

        {/* Milestone Cards */}
        <div className="space-y-6 sm:space-y-8">
          {journey.map((item, index) => {
            const threshold =
              journey.length > 1
                ? Math.round((index / (journey.length - 1)) * 100)
                : 0;
            const isReached = prefersReducedMotion || scrollPct >= threshold;

            return (
              <motion.div
                key={`${item.title}-${index}`}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="relative group"
              >
                {/* Synchronized Node Dot along Track */}
                <div
                  className="absolute -left-[34px] sm:-left-[42px] top-5 w-4 h-4 rounded-full border-2 transition-all duration-300"
                  style={{
                    borderColor: isReached ? gradStart : trackStroke,
                    backgroundColor: isReached ? gradStart : "var(--bg-primary)",
                    transform: isReached ? "scale(1.15)" : "scale(1)",
                  }}
                />

                <GlowingEdgeCard
                  className="rounded-xl"
                  innerClassName={`p-5 ${
                    isReached
                      ? isCrimson
                        ? "border-[#DC143C]/45"
                        : "border-[#168CFF]/50"
                      : ""
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-mono font-bold text-[#E91E79]">
                      {item.month ? `${item.month} ${item.year}` : item.year}
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#168CFF] bg-[#168CFF]/10 px-2.5 py-0.5 rounded-full border border-[#168CFF]/30">
                      {item.category}
                    </span>
                  </div>

                  <h4 className="font-display font-bold text-base sm:text-lg text-white mb-1.5">
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#B8C1D1] leading-relaxed">
                    {item.description}
                  </p>
                </GlowingEdgeCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
