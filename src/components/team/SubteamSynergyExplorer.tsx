"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Shield, Wrench, Cpu, Palette, CheckCircle2, Sparkles } from "lucide-react";
import { useData } from "@/context/DataContext";
import { teamMemberPhotos } from "@/data/teamMemberPhotos";
import GlowingEdgeCard from "@/components/common/GlowingEdgeCard";

interface SubteamUnit {
  id: string;
  title: string;
  tag: string;
  color: string;
  icon: React.ComponentType<{ className?: string }>;
  summary: string;
  memberIds: string[];
  capabilities: { name: string; score: number }[];
  outputs: string[];
}

const SUBTEAMS: SubteamUnit[] = [
  {
    id: "leadership",
    title: "Leadership & Match Strategy",
    tag: "UNIT 01 // COMMAND",
    color: "#E91E79",
    icon: Shield,
    summary:
      "Coordinates season roadmaps, judging dossiers, alliance match strategy, and human-player arena execution.",
    memberIds: ["member-1", "member-4", "member-9"],
    capabilities: [
      { name: "Alliance & Match Strategy", score: 96 },
      { name: "Award Dossier & Rubric Alignment", score: 98 },
      { name: "Pit Turnaround Execution", score: 95 },
    ],
    outputs: ["NRL Match Playbook", "Judging Presentations", "Pit Checklist"],
  },
  {
    id: "mechanical",
    title: "Mechanical & 3D CAD",
    tag: "UNIT 02 // HARDWARE",
    color: "#168CFF",
    icon: Wrench,
    summary:
      "Owns the 1,821-part HyperDrive-V1 CAD assembly, CNC aluminum chassis tolerances, 4WD planetary drivetrain, and rapid mechanical assembly.",
    memberIds: ["member-2", "member-8", "member-10"],
    capabilities: [
      { name: "3D Parametric CAD Assembly", score: 97 },
      { name: "Drivetrain Torque & CG Balance", score: 94 },
      { name: "Field Durability & Serviceability", score: 96 },
    ],
    outputs: ["Al-6061 Frame", "4WD Planetary Hubs", "GLB Digital Twin"],
  },
  {
    id: "firmware",
    title: "Autonomous & Firmware",
    tag: "UNIT 03 // CONTROL",
    color: "#8B5CF6",
    icon: Cpu,
    summary:
      "Authors deterministic 200Hz C++ state machines, 6-axis IMU heading locks, and ultrasonic sensor fusion that won Autonomous Navigation Champions.",
    memberIds: ["member-3", "member-1"],
    capabilities: [
      { name: "Deterministic C++ State Loops", score: 98 },
      { name: "IMU + Ultrasonic Sensor Fusion", score: 95 },
      { name: "Wave Energy Firmware Simulation", score: 94 },
    ],
    outputs: ["200Hz PID Control", "Autonomous Waypoint Logic", "Storm Dive State Machine"],
  },
  {
    id: "design",
    title: "Design, Docs & Impact",
    tag: "UNIT 04 // IDENTITY",
    color: "#10B981",
    icon: Palette,
    summary:
      "Crafts technical documentation, the 24-page Engineering Portfolio, 14-page Changemaker scientific report, jersey/pit branding, and web UI.",
    memberIds: ["member-5", "member-6", "member-7", "member-9"],
    capabilities: [
      { name: "Engineering & Changemaker Portfolios", score: 97 },
      { name: "Visual Identity & Pit Collateral", score: 95 },
      { name: "Interactive Web Showcase", score: 96 },
    ],
    outputs: ["24p Engineering PDF", "14p Changemaker PDF", "Team 297 Branding"],
  },
];

export default function SubteamSynergyExplorer() {
  const { teamMembers } = useData();
  const [activeId, setActiveId] = useState<string>("leadership");
  const prefersReducedMotion = useReducedMotion();

  const current = SUBTEAMS.find((s) => s.id === activeId) || SUBTEAMS[0];
  const Icon = current.icon;
  const assignedMembers = teamMembers.filter((m) => current.memberIds.includes(m.id));

  return (
    <GlowingEdgeCard className="rounded-2xl" innerClassName="p-6 sm:p-8 space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#273449] pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-[#E91E79] font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            INTERACTIVE SUBTEAM MATRIX
          </span>
          <h3 className="font-heading font-black text-2xl text-white uppercase tracking-tight mt-1">
            Squad Synergy &amp; Division Breakdown
          </h3>
        </div>

        {/* Subteam Selector Pills with layoutId indicator */}
        <div className="flex flex-wrap gap-2">
          {SUBTEAMS.map((unit) => {
            const isActive = unit.id === activeId;
            return (
              <button
                key={unit.id}
                type="button"
                onClick={() => setActiveId(unit.id)}
                className={`relative px-3.5 py-2 rounded-lg text-xs font-heading font-bold uppercase tracking-wider transition-colors border ${
                  isActive
                    ? "text-white border-transparent"
                    : "bg-[#080D19]/80 text-[#B8C1D1] border-[#273449] hover:border-white/40 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="subteam-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-lg"
                    style={{
                      background: `linear-gradient(135deg, ${unit.color}, #8B5CF6)`,
                    }}
                  />
                )}
                <span className="relative z-10">{unit.title.split("&")[0].trim()}</span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          {/* Left 7 cols: Division Summary + Animated Skill Bars */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-start gap-3.5">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center border flex-shrink-0"
                style={{
                  backgroundColor: `${current.color}1A`,
                  borderColor: `${current.color}55`,
                  color: current.color,
                }}
              >
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest block" style={{ color: current.color }}>
                  {current.tag}
                </span>
                <h4 className="font-heading font-black text-xl text-white uppercase tracking-tight">
                  {current.title}
                </h4>
              </div>
            </div>

            <p className="text-sm text-[#B8C1D1] leading-relaxed">{current.summary}</p>

            {/* Animated Capability Bars */}
            <div className="space-y-3 bg-[#080D19]/75 border border-[#273449] rounded-xl p-4">
              {current.capabilities.map((cap, idx) => (
                <div key={cap.name} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-[#E2E8F0]">{cap.name}</span>
                    <span className="font-bold text-white tabular-nums">{cap.score}%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-[#101827] overflow-hidden border border-white/5">
                    <motion.div
                      initial={prefersReducedMotion ? { width: `${cap.score}%` } : { width: 0 }}
                      animate={{ width: `${cap.score}%` }}
                      transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full rounded-full"
                      style={{
                        background: `linear-gradient(90deg, ${current.color}, #168CFF)`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Key Deliverables */}
            <div className="flex flex-wrap gap-2">
              {current.outputs.map((out) => (
                <span
                  key={out}
                  className="spatial-pill inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono text-white"
                >
                  <CheckCircle2 className="w-3 h-3" style={{ color: current.color }} />
                  {out}
                </span>
              ))}
            </div>
          </div>

          {/* Right 5 cols: Assigned Squad Members */}
          <div className="lg:col-span-5 space-y-3">
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#7E8B9F] block">
              Assigned Engineers ({assignedMembers.length})
            </span>
            <div className="space-y-2.5">
              {assignedMembers.map((member, idx) => {
                const photo = teamMemberPhotos[member.id];
                return (
                  <motion.div
                    key={member.id}
                    initial={prefersReducedMotion ? undefined : { opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.32, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                    className="flex items-center gap-3.5 p-3 rounded-xl bg-[#080D19]/85 border border-[#273449] hover:border-[#168CFF]/60 transition-colors"
                  >
                    <div className="relative w-12 h-12 rounded-full overflow-hidden border border-[#273449] flex-shrink-0 bg-[#101827]">
                      {photo && (
                        <Image
                          src={photo}
                          alt={member.name}
                          fill
                          sizes="48px"
                          className="object-cover object-[50%_28%]"
                        />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-heading font-bold text-sm text-white truncate">
                        {member.name}
                      </div>
                      <div className="text-xs font-tech text-[#168CFF] truncate">
                        {member.role}
                      </div>
                    </div>
                    <span className="text-[10px] font-mono text-[#7E8B9F] px-2 py-0.5 rounded bg-[#101827] border border-[#273449]">
                      #{String(member.order).padStart(2, "0")}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </GlowingEdgeCard>
  );
}
