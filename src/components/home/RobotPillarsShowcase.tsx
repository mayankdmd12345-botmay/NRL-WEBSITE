"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import ScrollReveal from "@/components/common/ScrollReveal";
import GlowingEdgeCard from "@/components/common/GlowingEdgeCard";

interface PillarItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  eyes: "triangles" | "squares" | "dash" | "chevron" | "arcs";
  href: string;
  cta: string;
}

const PILLARS: PillarItem[] = [
  {
    id: "techmech",
    tag: "PILLAR 01 // HARDWARE",
    title: "HyperDrive Engineering",
    description:
      "Developing mastery in 4WD planetary mechanics, 4mm CNC acrylic frames, and embedded C++ control to turn ideas into championship machines.",
    eyes: "triangles",
    href: "/our-robot",
    cta: "Inspect 3D Robot",
  },
  {
    id: "firmware",
    tag: "PILLAR 02 // FIRMWARE",
    title: "Deterministic Control",
    description:
      "Non-blocking PlatformIO state machines, 6-axis IMU gyro stabilization, and real-time HEXA Command Hub OLED telemetry.",
    eyes: "squares",
    href: "/engineering-portfolio",
    cta: "View Firmware Specs",
  },
  {
    id: "autonomous",
    tag: "PILLAR 03 // AUTONOMY",
    title: "Autonomous Champions",
    description:
      "Winner of the NRL 2026 Autonomous Challenge—executing 15-second sensor-guided waypoint runs with zero manual intervention.",
    eyes: "dash",
    href: "/achievements",
    cta: "See Championship Award",
  },
  {
    id: "changemaker",
    tag: "PILLAR 04 // INNOVATION",
    title: "Ocean Wave Energy",
    description:
      "Winner of The Changemakers Award for our autonomous Point Absorber Wave Energy Generator with automated storm submersion.",
    eyes: "chevron",
    href: "/engineering-portfolio",
    cta: "Explore Wave Simulator",
  },
  {
    id: "community",
    tag: "PILLAR 05 // TEAM 11",
    title: "Squad 297 & Outreach",
    description:
      "10 student engineers from DBRA CM SHRI Sec-11, Rohini mentoring rookie NRL teams and reaching 530+ students through STEM bootcamps.",
    eyes: "arcs",
    href: "/team-portfolio",
    cta: "Meet Our Team",
  },
];

function BotHeadSVG({
  eyes,
  active,
}: {
  eyes: PillarItem["eyes"];
  active: boolean;
}) {
  const fill = active ? "#FF007A" : "#3B5BFF";
  return (
    <svg viewBox="0 0 64 64" className="w-12 h-12 sm:w-14 sm:h-14 select-none">
      {/* Iconic NRL stepped rounded-corner head */}
      <path
        d="M12 6 H44 Q56 6 56 18 V50 H50 V58 H20 Q8 58 8 46 V14 H12 Z"
        fill={fill}
        className="transition-colors duration-300"
      />
      {eyes === "triangles" && (
        <>
          <polygon points="18,32 24,22 30,32" fill="#FFFFFF" />
          <polygon points="34,32 40,22 46,32" fill="#FFFFFF" />
        </>
      )}
      {eyes === "squares" && (
        <>
          <rect x="19" y="23" width="9" height="9" rx="1" fill="#FFFFFF" />
          <rect x="36" y="23" width="9" height="9" rx="1" fill="#FFFFFF" />
        </>
      )}
      {eyes === "dash" && (
        <>
          <rect x="18" y="27" width="11" height="3.5" rx="1.5" fill="#FFFFFF" />
          <rect x="35" y="27" width="11" height="3.5" rx="1.5" fill="#FFFFFF" />
        </>
      )}
      {eyes === "chevron" && (
        <text
          x="32"
          y="33"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="14"
          fontWeight="bold"
          fontFamily="monospace"
        >
          &gt;^&lt;
        </text>
      )}
      {eyes === "arcs" && (
        <>
          <path d="M18 31 A5 5 0 0 1 28 31" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M36 31 A5 5 0 0 1 46 31" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

function IsometricPedestalSVG({ active }: { active: boolean }) {
  const height = active ? 150 : 62;
  const viewH = active ? 195 : 108;
  const topY = 26;
  const botY = topY + height;

  return (
    <svg
      viewBox={`0 0 90 ${viewH}`}
      className="w-16 sm:w-20 transition-all duration-500 ease-out select-none"
      style={{ height: active ? "155px" : "82px" }}
    >
      {/* Left & Right extruded faces */}
      <path
        d={`M8 ${topY} L45 ${topY + 20} L82 ${topY} V${botY} L45 ${botY + 20} L8 ${botY} Z`}
        fill="#FF007A"
        stroke="#3B5BFF"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Top white diamond cap */}
      <polygon
        points={`45,${topY - 20} 82,${topY} 45,${topY + 20} 8,${topY}`}
        fill="#FFFFFF"
        stroke="#3B5BFF"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Inner recessed isometric pocket */}
      <polygon
        points={`45,${topY - 9} 62,${topY} 45,${topY + 9} 28,${topY}`}
        fill="#3B5BFF"
      />
      <polygon
        points={`45,${topY - 9} 28,${topY} 36,${topY + 4} 45,${topY - 1}`}
        fill="#FF007A"
      />
    </svg>
  );
}

export default function RobotPillarsShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PILLARS.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [isPaused]);

  const active = PILLARS[activeIndex];

  return (
    <section
      className="py-14 md:py-20 bg-transparent border-b border-[#8B5CF6]/20 relative overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal animation="fade-up" duration={260}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            {/* Top / Left Info Card matching the uploaded reference */}
            <div className="lg:col-span-5 space-y-5">
              <GlowingEdgeCard className="rounded-2xl overflow-hidden" innerClassName="p-6 sm:p-7 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-[#FF007A] font-bold">
                    {active.tag}
                  </span>
                  <span className="text-[10px] font-mono text-[#7E8B9F] tabular-nums">
                    0{activeIndex + 1} / 0{PILLARS.length}
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-3"
                  >
                    <h2 className="font-display font-bold fluid-section-title tracking-tight">
                      <span className="type-kinetic-gradient">{active.title}</span>
                      <sup className="text-xs text-[#FF007A] ml-1.5 font-mono">297</sup>
                    </h2>

                    <p className="text-sm sm:text-base text-[#B8C1D1] leading-relaxed min-h-[72px]">
                      {active.description}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="flex items-center justify-between pt-2 border-t border-white/10">
                  <Link
                    href={active.href}
                    className="inline-flex items-center gap-1.5 text-xs font-heading font-bold uppercase tracking-wider text-[#168CFF] hover:text-white transition-colors"
                  >
                    <span>{active.cta}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <span className="text-[10px] font-mono text-[#7E8B9F]">
                    {isPaused ? "Paused on hover" : "Click any pillar to inspect"}
                  </span>
                </div>

                {/* Live Cycle Progress Bar */}
                {!prefersReducedMotion && (
                  <div className="h-[2px] w-full bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      key={`${active.id}-${isPaused}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: isPaused ? 0 : 1 }}
                      transition={{ duration: 3.6, ease: "linear" }}
                      className="h-full w-full gradient-accent-bar origin-left"
                    />
                  </div>
                )}
              </GlowingEdgeCard>
            </div>

            {/* Right 7 Cols: 5 Animated Isometric Bot Pillars */}
            <div className="lg:col-span-7 flex items-end justify-between sm:justify-around gap-3 sm:gap-4 pt-8 pb-2 min-h-[230px] overflow-x-auto sm:overflow-visible">
              {PILLARS.map((pillar, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className="flex flex-col items-center group focus:outline-none cursor-pointer"
                    aria-label={pillar.title}
                  >
                    {/* Floating Animated Bot Head */}
                    <div
                      className={`mb-2 transition-transform duration-500 ${
                        isActive
                          ? "animate-spatial-float -translate-y-2 scale-110"
                          : "group-hover:-translate-y-1.5 opacity-90"
                      }`}
                    >
                      <BotHeadSVG eyes={pillar.eyes} active={isActive} />
                    </div>

                    {/* Isometric Extruded Pedestal */}
                    <IsometricPedestalSVG active={isActive} />

                    {/* Short Label */}
                    <span
                      className={`mt-2 text-[10px] font-mono uppercase tracking-wider transition-colors hidden sm:block ${
                        isActive ? "text-[#FF007A] font-bold" : "text-[#7E8B9F] group-hover:text-white"
                      }`}
                    >
                      {pillar.id}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
