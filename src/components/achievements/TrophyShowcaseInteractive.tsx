"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Cpu, Waves, CheckCircle2, Sparkles } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import SpatialCard from "@/components/common/SpatialCard";
import { siteImages } from "@/data/siteImages";

const AWARDS_DATA = [
  {
    id: "autonomous",
    title: "Autonomous Navigation Champions",
    category: "ROBOTICS & EMBEDDED CONTROL",
    accent: "#168CFF",
    icon: Cpu,
    badge: "RANK #1 // DELHI REGIONAL",
    image: siteImages.awards.trophyAutonomous,
    summary:
      "Awarded for deterministic C++ state-machine navigation, dual-sensor obstacle avoidance, and repeatable autonomous docking under strict arena time limits.",
    metrics: [
      { label: "Waypoint Accuracy", value: 98 },
      { label: "Loop Determinism", value: 96 },
      { label: "Docking Consistency", value: 94 },
    ],
    highlights: [
      "Zero manual intervention during autonomous phase",
      "6-axis IMU heading lock with PID correction",
      "Ultrasonic + encoder sensor fusion loop",
    ],
  },
  {
    id: "changemaker",
    title: "The Changemakers Award",
    category: "SUSTAINABLE ENERGY RESEARCH",
    accent: "#E91E79",
    icon: Waves,
    badge: "INNOVATION HONOR // 2026",
    image: siteImages.awards.trophyChangemaker,
    summary:
      "Honored for our Ocean Wave Kinetic Energy Generator prototype—converting low-frequency coastal swells into clean, regulated electrical power.",
    metrics: [
      { label: "Mechanical Conversion", value: 92 },
      { label: "Scalability Impact", value: 97 },
      { label: "Prototype Rigor", value: 95 },
    ],
    highlights: [
      "Rack-and-pinion bidirectional rectifier drive",
      "Designed for off-grid coastal micro-stations",
      "Validated with multi-amplitude tank testing",
    ],
  },
];

export default function TrophyShowcaseInteractive() {
  const [selectedId, setSelectedId] = useState<string>("autonomous");
  const prefersReducedMotion = useReducedMotion();
  const active = AWARDS_DATA.find((a) => a.id === selectedId) || AWARDS_DATA[0];
  const Icon = active.icon;

  return (
    <SpatialCard className="p-6 sm:p-8 space-y-6" intensity={3}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-widest text-[#168CFF] flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            INTERACTIVE AWARD EXPLORER
          </span>
          <h2 className="font-heading font-black text-2xl text-white uppercase tracking-tight mt-1">
            Championship Trophy Explorer
          </h2>
        </div>

        <div className="flex gap-2">
          {AWARDS_DATA.map((item) => {
            const isSelected = item.id === selectedId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-heading font-bold uppercase tracking-wider border transition-colors ${
                  isSelected
                    ? "bg-[#162032] text-white border-[#168CFF]"
                    : "bg-[#080D19]/70 text-[#B8C1D1] border-[#273449] hover:border-white/40"
                }`}
              >
                {item.id === "autonomous" ? "01 // Autonomous" : "02 // Changemakers"}
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
        {/* Left 5 cols: Real Trophy Photo */}
        <div className="lg:col-span-5 bg-[#080D19]/85 border border-white/10 rounded-xl overflow-hidden relative h-72 sm:h-80 group">
          <Image
            src={active.image}
            alt={active.title}
            fill
            sizes="(max-width: 1024px) 100vw, 420px"
            className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080D19] via-transparent to-transparent opacity-80" />
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
            <span
              className="text-[10px] font-mono font-bold px-2.5 py-1 rounded bg-[#080D19]/90 border"
              style={{ borderColor: `${active.accent}66`, color: active.accent }}
            >
              {active.badge}
            </span>
          </div>
        </div>

        {/* Right 7 cols: Judging Rubric & Telemetry */}
        <div className="lg:col-span-7 space-y-5">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center border"
              style={{
                backgroundColor: `${active.accent}1A`,
                borderColor: `${active.accent}55`,
                color: active.accent,
              }}
            >
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#7E8B9F] block">
                {active.category}
              </span>
              <h3 className="font-heading font-black text-xl text-white uppercase">
                {active.title}
              </h3>
            </div>
          </div>

          <p className="text-sm text-[#B8C1D1] leading-relaxed">{active.summary}</p>

          {/* Animated Rubric Bars */}
          <div className="space-y-3 pt-1">
            {active.metrics.map((m, idx) => (
              <div key={m.label} className="space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-[#B8C1D1]">{m.label}</span>
                  <span className="text-white font-bold tabular-nums">{m.value}%</span>
                </div>
                <div className="w-full h-2 bg-[#080D19] rounded-full overflow-hidden border border-white/10">
                  <motion.div
                    initial={prefersReducedMotion ? { width: `${m.value}%` } : { width: 0 }}
                    animate={{ width: `${m.value}%` }}
                    transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: active.accent }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
            {active.highlights.map((h) => (
              <div
                key={h}
                className="bg-[#080D19]/75 border border-white/10 rounded-lg p-3 flex items-start gap-2 text-xs text-[#B8C1D1]"
              >
                <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" style={{ color: active.accent }} />
                <span>{h}</span>
              </div>
            ))}
          </div>
        </div>
        </motion.div>
      </AnimatePresence>
    </SpatialCard>
  );
}
