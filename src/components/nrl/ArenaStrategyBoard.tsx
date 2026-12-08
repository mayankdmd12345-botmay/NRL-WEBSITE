"use client";

import React, { useState } from "react";
import { Target, Zap, Compass, Flag, CheckCircle2 } from "lucide-react";

const ARENA_ZONES = [
  {
    id: "dock",
    name: "Autonomous Start Dock",
    badge: "AUTON",
    color: "#168CFF",
    x: 40,
    y: 165,
    w: 95,
    h: 75,
    strategy:
      "Robot initializes 6-axis IMU heading lock and verifies 12.4V battery rail before launching into the autonomous period.",
  },
  {
    id: "track",
    name: "High-Speed Line Track",
    badge: "PID 200Hz",
    color: "#10B981",
    x: 155,
    y: 165,
    w: 145,
    h: 75,
    strategy:
      "8-channel multiplexed IR array feeds a 200Hz PID loop for smooth, zero-oscillation tracking at 85% motor PWM.",
  },
  {
    id: "chicane",
    name: "Ultrasonic Obstacle Zone",
    badge: "SENSORS",
    color: "#F59E0B",
    x: 155,
    y: 45,
    w: 145,
    h: 95,
    strategy:
      "Forward ultrasonic rangefinder detects arena barriers at <25 cm and triggers deterministic 90° pivot maneuvers.",
  },
  {
    id: "goal",
    name: "HYPERDRIVE Scoring Bay",
    badge: "TELEOP + AUTON",
    color: "#E91E79",
    x: 325,
    y: 45,
    w: 95,
    h: 195,
    strategy:
      "Final autonomous docking target and high-speed teleoperated scoring chamber using our <10ms 2.4GHz RF dual-stick remote.",
  },
];

export default function ArenaStrategyBoard() {
  const [selectedZone, setSelectedZone] = useState("dock");
  const [autonTasks, setAutonTasks] = useState(3);
  const [teleopCycles, setTeleopCycles] = useState(6);
  const [docked, setDocked] = useState(true);

  const currentZone = ARENA_ZONES.find((z) => z.id === selectedZone) || ARENA_ZONES[0];
  const estimatedScore = autonTasks * 20 + teleopCycles * 10 + (docked ? 25 : 0);

  return (
    <section className="bg-[#101827] border border-[#273449] rounded-xl p-6 sm:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#273449] pb-4">
        <div>
          <span className="text-[10px] font-mono text-[#168CFF] uppercase tracking-widest">
            INTERACTIVE ARENA MAP &amp; STRATEGY
          </span>
          <h3 className="font-heading font-black text-2xl text-white uppercase tracking-tight mt-1">
            HYPERDRIVE <span className="text-[#E91E79]">TACTICAL BOARD</span>
          </h3>
        </div>
        <span className="text-xs font-mono text-[#B8C1D1] bg-[#080D19] px-3 py-1.5 rounded border border-[#273449]">
          Click any arena zone to inspect strategy
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Interactive SVG Arena */}
        <div className="lg:col-span-7 bg-[#080D19] border border-[#273449] rounded-xl p-4 flex items-center justify-center">
          <svg viewBox="0 0 460 280" className="w-full h-auto select-none">
            <rect x="20" y="20" width="420" height="240" rx="10" fill="#0B1220" stroke="#273449" strokeWidth="2" />

            {ARENA_ZONES.map((z) => {
              const active = selectedZone === z.id;
              return (
                <g
                  key={z.id}
                  className="cursor-pointer"
                  onClick={() => setSelectedZone(z.id)}
                >
                  <rect
                    x={z.x}
                    y={z.y}
                    width={z.w}
                    height={z.h}
                    rx="6"
                    fill={active ? `${z.color}25` : "#101827"}
                    stroke={active ? z.color : "#273449"}
                    strokeWidth={active ? "2.5" : "1.5"}
                  />
                  <text
                    x={z.x + z.w / 2}
                    y={z.y + z.h / 2 - 4}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="9"
                    fontWeight="bold"
                    fontFamily="sans-serif"
                  >
                    {z.name.split(" ")[0]} {z.name.split(" ")[1]}
                  </text>
                  <text
                    x={z.x + z.w / 2}
                    y={z.y + z.h / 2 + 10}
                    textAnchor="middle"
                    fill={z.color}
                    fontSize="8"
                    fontFamily="monospace"
                  >
                    {z.badge}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Zone Strategy + Match Score Estimator */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4">
          <div className="bg-[#080D19] border border-[#273449] rounded-xl p-5 space-y-2.5">
            <span
              className="inline-block text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded border"
              style={{
                color: currentZone.color,
                borderColor: `${currentZone.color}50`,
                backgroundColor: `${currentZone.color}15`,
              }}
            >
              {currentZone.badge}
            </span>
            <h4 className="font-heading font-black text-lg text-white uppercase">
              {currentZone.name}
            </h4>
            <p className="text-xs text-[#B8C1D1] leading-relaxed">{currentZone.strategy}</p>
          </div>

          {/* Interactive Match Score Estimator */}
          <div className="bg-[#080D19] border border-[#273449] rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-heading font-bold text-white uppercase flex items-center gap-1.5">
                <Target className="w-4 h-4 text-[#E91E79]" />
                Match Score Simulator
              </span>
              <span className="text-xl font-heading font-black text-[#168CFF]">
                {estimatedScore} PTS
              </span>
            </div>

            <div className="space-y-2.5 text-xs">
              <div>
                <div className="flex justify-between text-[#B8C1D1] mb-1">
                  <span>Autonomous Waypoints (20 pts)</span>
                  <span className="font-mono text-white">{autonTasks}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={5}
                  value={autonTasks}
                  onChange={(e) => setAutonTasks(Number(e.target.value))}
                  className="w-full accent-[#168CFF] cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-[#B8C1D1] mb-1">
                  <span>Teleop Scoring Cycles (10 pts)</span>
                  <span className="font-mono text-white">{teleopCycles}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={12}
                  value={teleopCycles}
                  onChange={(e) => setTeleopCycles(Number(e.target.value))}
                  className="w-full accent-[#E91E79] cursor-pointer"
                />
              </div>

              <label className="flex items-center justify-between pt-1 cursor-pointer">
                <span className="text-[#B8C1D1] flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  Endgame Precision Dock (+25 pts)
                </span>
                <input
                  type="checkbox"
                  checked={docked}
                  onChange={(e) => setDocked(e.target.checked)}
                  className="accent-emerald-500 w-4 h-4"
                />
              </label>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
