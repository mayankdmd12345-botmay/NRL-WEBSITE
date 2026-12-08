"use client";

import React, { useState } from "react";
import { Cpu, Users, Trophy, Radio, Camera, CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";
import ScrollReveal from "@/components/common/ScrollReveal";

const STATS = [
  { label: "CAD Assembly Parts", value: "1,821", icon: Cpu, color: "#168CFF" },
  { label: "Student Engineers", value: "10", icon: Users, color: "#E91E79" },
  { label: "NRL 2026 Trophies", value: "2×", icon: Trophy, color: "#F59E0B" },
  { label: "RF Link Latency", value: "<10ms", icon: Radio, color: "#10B981" },
  { label: "Gallery Media", value: "158+", icon: Camera, color: "#A855F7" },
];

const MILESTONES = [
  {
    phase: "01 // CONCEPT & CAD",
    title: "Full 3D Robot Architecture",
    date: "Phase 1",
    color: "#168CFF",
    summary:
      "Designed a 1,821-part modular assembly featuring an aluminum 6061 chassis, low center of gravity, and protected internal electronics bay.",
    deliverables: ["Structural 6061 Frame", "4WD Motor Mounts", "Sensor Bracket CAD"],
  },
  {
    phase: "02 // FABRICATION",
    title: "Chassis & Drivetrain Build",
    date: "Phase 2",
    color: "#38BDF8",
    summary:
      "Machined and assembled the 4-wheel planetary geared drivetrain with custom wheel inserts and high-grip competition treads.",
    deliverables: ["4× Geared DC Drives", "Custom Wheel Inserts", "XT30 Power Harness"],
  },
  {
    phase: "03 // ELECTRONICS & RF",
    title: "Custom Wireless Controller & Bus",
    date: "Phase 3",
    color: "#10B981",
    summary:
      "Built the 11.1V LiPo regulated power bus (5V/3.3V), 8-channel IR array MUX, ultrasonic rangefinder, and custom 2.4GHz dual-stick remote.",
    deliverables: ["Isolated Sensor Ground", "2.4GHz Dual-Stick RF", "1.3\" OLED Diagnostics"],
  },
  {
    phase: "04 // AUTONOMOUS FIRMWARE",
    title: "Deterministic C++ State Machine",
    date: "Phase 4",
    color: "#A855F7",
    summary:
      "Implemented 200Hz PID line tracking, 6-axis IMU heading stabilization, and ultrasonic obstacle avoidance for consistent autonomous scoring.",
    deliverables: ["200Hz PID Loop", "IMU Heading Lock", "Obstacle State Machine"],
  },
  {
    phase: "05 // NRL 2026 VICTORY",
    title: "Double Championship Honors",
    date: "Finals",
    color: "#E91E79",
    summary:
      "Won both the Autonomous Challenge and the Changemaker Challenge at NRL 2026 HYPERDRIVE, validating hardware reliability and wave energy research.",
    deliverables: ["Autonomous Winner", "Changemaker Winner", "Field-Proven Robot"],
  },
];

export default function SeasonStatsAndTimeline() {
  const [activePhase, setActivePhase] = useState(4);
  const current = MILESTONES[activePhase];

  return (
    <section className="py-16 md:py-20 bg-transparent border-b border-[#8B5CF6]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Crisp Metrics Strip */}
        <ScrollReveal animation="fade-up" duration={450}>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {STATS.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="bg-[#101827] border border-[#273449] hover:border-[#168CFF]/60 rounded-xl p-5 transition-colors"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className="w-8 h-8 rounded-lg flex items-center justify-center border"
                      style={{
                        backgroundColor: `${stat.color}15`,
                        borderColor: `${stat.color}40`,
                        color: stat.color,
                      }}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="text-[10px] font-mono text-[#7E8B9F] uppercase">NRL-297</span>
                  </div>
                  <div className="font-heading font-black text-2xl sm:text-3xl text-white tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-xs text-[#B8C1D1] font-tech uppercase tracking-wider mt-1">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Interactive Engineering Timeline */}
        <div className="bg-[#0E1626] border border-[#273449] rounded-xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#273449] pb-4">
            <div>
              <span className="text-[10px] font-mono text-[#E91E79] uppercase tracking-widest">
                INTERACTIVE SEASON ROADMAP
              </span>
              <h3 className="font-heading font-black text-2xl sm:text-3xl text-white uppercase tracking-tight mt-1">
                FROM CAD TO <span className="text-[#168CFF]">CHAMPIONSHIP</span>
              </h3>
            </div>
            <Link
              href="/team-portfolio"
              className="inline-flex items-center gap-1.5 text-xs font-heading font-bold uppercase text-[#168CFF] hover:text-white transition-colors"
            >
              <span>Full Team Journey</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Stepper Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {MILESTONES.map((m, idx) => {
              const active = activePhase === idx;
              return (
                <button
                  key={m.phase}
                  type="button"
                  onClick={() => setActivePhase(idx)}
                  className={`p-3 rounded-lg border text-left transition-colors ${
                    active
                      ? "bg-[#162032] border-[#168CFF]"
                      : "bg-[#101827] border-[#273449] hover:border-white/30"
                  }`}
                >
                  <span className="text-[10px] font-mono block" style={{ color: m.color }}>
                    {m.date}
                  </span>
                  <span className="text-xs font-heading font-bold text-white block truncate mt-0.5">
                    {m.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Milestone Details */}
          <div className="bg-[#101827] border border-[#273449] rounded-xl p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-2.5">
              <span
                className="inline-block text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded border"
                style={{
                  color: current.color,
                  borderColor: `${current.color}50`,
                  backgroundColor: `${current.color}15`,
                }}
              >
                {current.phase}
              </span>
              <h4 className="font-heading font-black text-xl text-white uppercase">
                {current.title}
              </h4>
              <p className="text-xs sm:text-sm text-[#B8C1D1] leading-relaxed">
                {current.summary}
              </p>
            </div>
            <div className="lg:col-span-4 space-y-2 border-t lg:border-t-0 lg:border-l border-[#273449] pt-4 lg:pt-0 lg:pl-6">
              <span className="text-[10px] font-mono text-[#7E8B9F] uppercase block">
                Key Deliverables
              </span>
              {current.deliverables.map((d) => (
                <div key={d} className="flex items-center gap-2 text-xs text-white">
                  <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" style={{ color: current.color }} />
                  <span>{d}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
