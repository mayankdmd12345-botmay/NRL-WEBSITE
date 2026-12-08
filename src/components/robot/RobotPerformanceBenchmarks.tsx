"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Activity, Gauge, ShieldCheck, Compass, Zap } from "lucide-react";
import GlowingEdgeCard from "@/components/common/GlowingEdgeCard";
import AnimatedCounter from "@/components/common/AnimatedCounter";

interface DriveProfile {
  id: "auto" | "sprint" | "docking";
  label: string;
  tag: string;
  accent: string;
  loopHz: number;
  maxRpm: number;
  latencyMs: number;
  summary: string;
  bars: { label: string; value: number }[];
}

const PROFILES: DriveProfile[] = [
  {
    id: "auto",
    label: "Autonomous (200Hz)",
    tag: "PROFILE 01 // AUTONOMOUS CHAMPIONS",
    accent: "#E91E79",
    loopHz: 200,
    maxRpm: 380,
    latencyMs: 5,
    summary:
      "Sensor-guided state machine combining 8-channel IR PID line following, HC-SR04 obstacle clearance, and 6-axis IMU gyro heading lock.",
    bars: [
      { label: "Waypoint Accuracy", value: 98 },
      { label: "IMU Heading Lock", value: 96 },
      { label: "Obstacle Avoidance Speed", value: 94 },
      { label: "Loop Determinism", value: 99 },
    ],
  },
  {
    id: "sprint",
    label: "Teleop Sprint (100%)",
    tag: "PROFILE 02 // HIGH-TORQUE 4WD",
    accent: "#168CFF",
    loopHz: 250,
    maxRpm: 450,
    latencyMs: 9,
    summary:
      "Full 11.1V LiPo bus power delivered across all 4 planetary geared DC motors via dual H-bridge PWM for rapid arena sprints.",
    bars: [
      { label: "4WD Acceleration Torque", value: 97 },
      { label: "RF Link Responsiveness", value: 96 },
      { label: "Low-CG Cornering Grip", value: 93 },
      { label: "Thermal Stability", value: 95 },
    ],
  },
  {
    id: "docking",
    label: "Precision Docking",
    tag: "PROFILE 03 // CLOSED-LOOP PID",
    accent: "#8B5CF6",
    loopHz: 200,
    maxRpm: 210,
    latencyMs: 6,
    summary:
      "Micro-stepped PWM ramping eliminates wheel slip during target zone alignment and final autonomous docking scoring.",
    bars: [
      { label: "Stop-Zone Alignment", value: 99 },
      { label: "Zero-Overshoot Braking", value: 95 },
      { label: "Battery Voltage Compensation", value: 94 },
      { label: "Repeatability Across Heats", value: 97 },
    ],
  },
];

export default function RobotPerformanceBenchmarks() {
  const [profileId, setProfileId] = useState<DriveProfile["id"]>("auto");
  const prefersReducedMotion = useReducedMotion();
  const active = PROFILES.find((p) => p.id === profileId) || PROFILES[0];

  return (
    <GlowingEdgeCard className="rounded-2xl" innerClassName="p-6 sm:p-8 space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#273449] pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-[#168CFF] font-bold">
            <Activity className="w-3.5 h-3.5" />
            REAL-TIME PROFILE BENCHMARKS
          </span>
          <h3 className="font-heading font-black text-2xl text-white uppercase tracking-tight mt-1">
            HyperDrive-V1 Telemetry &amp; Control Profiles
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {PROFILES.map((p) => {
            const isSelected = p.id === profileId;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setProfileId(p.id)}
                className={`relative px-3.5 py-2 rounded-lg text-xs font-heading font-bold uppercase tracking-wider border transition-colors ${
                  isSelected
                    ? "text-white border-transparent"
                    : "bg-[#080D19]/80 text-[#B8C1D1] border-[#273449] hover:border-white/40 hover:text-white"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="robot-profile-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-lg"
                    style={{
                      background: `linear-gradient(135deg, ${p.accent}, #168CFF)`,
                    }}
                  />
                )}
                <span className="relative z-10">{p.label}</span>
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
          {/* Left 5 cols: Numeric Gauges */}
          <div className="lg:col-span-5 space-y-4">
            <span
              className="inline-block text-[10px] font-mono font-bold uppercase tracking-widest px-2.5 py-1 rounded border"
              style={{
                color: active.accent,
                borderColor: `${active.accent}50`,
                backgroundColor: `${active.accent}15`,
              }}
            >
              {active.tag}
            </span>

            <p className="text-sm text-[#B8C1D1] leading-relaxed">{active.summary}</p>

            <div className="grid grid-cols-3 gap-3 pt-1">
              <div className="bg-[#080D19] border border-[#273449] rounded-xl p-3">
                <div className="flex items-center gap-1 text-[10px] font-mono text-[#7E8B9F] uppercase">
                  <Gauge className="w-3 h-3 text-[#168CFF]" />
                  Loop
                </div>
                <div className="font-heading font-black text-xl text-white mt-1">
                  <AnimatedCounter value={active.loopHz} suffix=" Hz" />
                </div>
              </div>
              <div className="bg-[#080D19] border border-[#273449] rounded-xl p-3">
                <div className="flex items-center gap-1 text-[10px] font-mono text-[#7E8B9F] uppercase">
                  <Zap className="w-3 h-3 text-[#E91E79]" />
                  Drive
                </div>
                <div className="font-heading font-black text-xl text-white mt-1">
                  <AnimatedCounter value={active.maxRpm} suffix=" RPM" />
                </div>
              </div>
              <div className="bg-[#080D19] border border-[#273449] rounded-xl p-3">
                <div className="flex items-center gap-1 text-[10px] font-mono text-[#7E8B9F] uppercase">
                  <Compass className="w-3 h-3 text-emerald-400" />
                  Latency
                </div>
                <div className="font-heading font-black text-xl text-emerald-400 mt-1">
                  <AnimatedCounter value={active.latencyMs} prefix="<" suffix=" ms" />
                </div>
              </div>
            </div>
          </div>

          {/* Right 7 cols: Animated Benchmark Bars */}
          <div className="lg:col-span-7 bg-[#080D19]/80 border border-[#273449] rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between text-[11px] font-mono text-[#7E8B9F] border-b border-[#273449] pb-2">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                FIELD-VERIFIED BENCHMARK METRICS
              </span>
              <span>UNIT #297</span>
            </div>

            {active.bars.map((bar, idx) => (
              <div key={bar.label} className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-[#E2E8F0]">{bar.label}</span>
                  <span className="font-bold text-white tabular-nums">{bar.value}%</span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-[#101827] overflow-hidden border border-white/5">
                  <motion.div
                    initial={prefersReducedMotion ? { width: `${bar.value}%` } : { width: 0 }}
                    animate={{ width: `${bar.value}%` }}
                    transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full rounded-full"
                    style={{
                      background: `linear-gradient(90deg, ${active.accent}, #168CFF)`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </GlowingEdgeCard>
  );
}
