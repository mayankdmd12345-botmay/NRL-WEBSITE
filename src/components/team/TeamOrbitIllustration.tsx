"use client";

import React, { useState } from "react";
import { Cpu, Wrench, Compass, Waves, Users } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import SpatialCard from "@/components/common/SpatialCard";

const DIVISIONS = [
  {
    id: "mechanical",
    label: "Mechanical & CAD",
    icon: Wrench,
    color: "#168CFF",
    cx: 85,
    cy: 75,
    lead: "Chassis, 4WD Drivetrain & 1,821-Part CAD Assembly",
    details:
      "Engineered the aluminum 6061 structural frame, planetary gearboxes, and precision wheel hubs for high-torque arena sprints.",
    tasks: ["6061 Aluminum Chassis", "4WD Planetary Hubs", "STL → GLB Twin"],
  },
  {
    id: "embedded",
    label: "Embedded & Firmware",
    icon: Cpu,
    color: "#E91E79",
    cx: 275,
    cy: 75,
    lead: "C++ State Machine, Motor Drivers & Power Bus",
    details:
      "Programmed deterministic control loops, PWM motor ramping, and 12V-to-5V regulated power distribution.",
    tasks: ["C++ State Machine", "Dual H-Bridge PWM", "12V Power Bus"],
  },
  {
    id: "autonomous",
    label: "Autonomous & Sensors",
    icon: Compass,
    color: "#34D399",
    cx: 85,
    cy: 205,
    lead: "6-Axis IMU Fusion & Ultrasonic Waypoints",
    details:
      "Calibrated gyro heading lock and ultrasonic obstacle avoidance to win the Autonomous Navigation Champions trophy.",
    tasks: ["6-Axis IMU Lock", "Ultrasonic Array", "PID Pathing"],
  },
  {
    id: "changemaker",
    label: "Changemaker Research",
    icon: Waves,
    color: "#A855F7",
    cx: 275,
    cy: 205,
    lead: "Ocean Wave Kinetic Energy Prototype",
    details:
      "Researched, modeled, and tested coastal wave-to-electricity harvesting using bidirectional mechanical rectification.",
    tasks: ["Wave Buoy Rig", "Rectifier Gearbox", "Impact Report"],
  },
];

export default function TeamOrbitIllustration() {
  const [activeId, setActiveId] = useState<string>("mechanical");
  const prefersReducedMotion = useReducedMotion();
  const active = DIVISIONS.find((d) => d.id === activeId) || DIVISIONS[0];
  const Icon = active.icon;

  return (
    <SpatialCard className="p-6 sm:p-8 space-y-6" intensity={3}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-widest text-[#E91E79] flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5" />
            INTERACTIVE SQUAD CONSTELLATION
          </span>
          <h2 className="font-heading font-black text-2xl text-white uppercase tracking-tight mt-1">
            Engineering Division Architecture
          </h2>
        </div>
        <span className="spatial-pill px-3 py-1 rounded-full text-[11px] font-mono text-[#B8C1D1]">
          Click any node to inspect division
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left 6 cols: Interactive SVG Constellation */}
        <div className="lg:col-span-6 bg-[#080D19]/85 border border-white/10 rounded-xl p-4 flex items-center justify-center">
          <svg viewBox="0 0 360 280" className="w-full max-w-[380px] h-auto select-none">
            {/* Orbital Rings */}
            <circle cx="180" cy="140" r="108" fill="none" stroke="#273449" strokeWidth="1" strokeDasharray="4 4" />
            <circle cx="180" cy="140" r="56" fill="none" stroke="#273449" strokeWidth="1" />

            {/* Connection Lines from Center Core (297) to Nodes */}
            {DIVISIONS.map((div) => {
              const isSelected = div.id === activeId;
              return (
                <line
                  key={`line-${div.id}`}
                  x1="180"
                  y1="140"
                  x2={div.cx}
                  y2={div.cy}
                  stroke={isSelected ? div.color : "#273449"}
                  strokeWidth={isSelected ? "2.5" : "1.5"}
                  strokeDasharray={isSelected ? undefined : "4 4"}
                />
              );
            })}

            {/* Center Core Node */}
            <circle cx="180" cy="140" r="30" fill="#101827" stroke="#E91E79" strokeWidth="2.5" />
            <text x="180" y="137" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold" fontFamily="monospace">
              TEAM 11
            </text>
            <text x="180" y="151" textAnchor="middle" fill="#168CFF" fontSize="9" fontWeight="bold" fontFamily="monospace">
              UNIT 297
            </text>

            {/* Interactive Division Nodes */}
            {DIVISIONS.map((div) => {
              const isSelected = div.id === activeId;
              return (
                <g
                  key={div.id}
                  onClick={() => setActiveId(div.id)}
                  className="cursor-pointer"
                >
                  <circle
                    cx={div.cx}
                    cy={div.cy}
                    r={isSelected ? 26 : 21}
                    fill={isSelected ? "#162032" : "#0E1626"}
                    stroke={div.color}
                    strokeWidth={isSelected ? "2.5" : "1.5"}
                  />
                  <text
                    x={div.cx}
                    y={div.cy + 4}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="9"
                    fontWeight="bold"
                    fontFamily="monospace"
                  >
                    {div.id.slice(0, 4).toUpperCase()}
                  </text>
                  <text
                    x={div.cx}
                    y={div.cy + (div.cy < 140 ? -32 : 38)}
                    textAnchor="middle"
                    fill={isSelected ? "#FFFFFF" : "#7E8B9F"}
                    fontSize="9.5"
                    fontFamily="sans-serif"
                    fontWeight="bold"
                  >
                    {div.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Right 6 cols: Selected Division Details */}
        <div className="lg:col-span-6 space-y-5">
          <div className="flex flex-wrap gap-2">
            {DIVISIONS.map((div) => (
              <button
                key={div.id}
                type="button"
                onClick={() => setActiveId(div.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono border transition-colors ${
                  div.id === activeId
                    ? "bg-[#162032] text-white border-[#168CFF]"
                    : "bg-[#080D19]/70 text-[#7E8B9F] border-[#273449] hover:text-white"
                }`}
              >
                {div.label}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#080D19]/80 border border-white/10 rounded-xl p-5 space-y-4"
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center border"
                  style={{
                    backgroundColor: `${active.color}1A`,
                    borderColor: `${active.color}55`,
                    color: active.color,
                  }}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading font-black text-lg text-white uppercase">
                    {active.label}
                  </h3>
                  <p className="text-xs font-mono text-[#168CFF]">{active.lead}</p>
                </div>
              </div>

              <p className="text-sm text-[#B8C1D1] leading-relaxed">{active.details}</p>

              <div className="flex flex-wrap gap-2 pt-1">
                {active.tasks.map((t) => (
                  <span
                    key={t}
                    className="spatial-pill px-2.5 py-1 rounded text-[11px] font-mono text-white"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </SpatialCard>
  );
}
