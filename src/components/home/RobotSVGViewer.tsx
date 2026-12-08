"use client";

import React, { useState, useRef, useEffect } from "react";
import { Cpu, Zap, Radio, Layers, Eye, ChevronRight } from "lucide-react";

type Part = {
  id: string;
  label: string;
  shortLabel: string;
  icon: React.ElementType;
  color: string;
  fill: string;
  stroke: string;
  desc: string;
  specs: { k: string; v: string }[];
  x: number; // tooltip anchor x %
  y: number; // tooltip anchor y %
};

const PARTS: Part[] = [
  {
    id: "chassis",
    label: "Chassis & Frame",
    shortLabel: "Chassis",
    icon: Layers,
    color: "#168CFF",
    fill: "#168CFF22",
    stroke: "#168CFF",
    desc: "Precision-machined aluminum 6061 extrusion frame, low centre of gravity, reinforced at all stress nodes.",
    specs: [
      { k: "Material", v: "Aluminum 6061" },
      { k: "Weight", v: "~2.1 kg" },
      { k: "Drive", v: "4-Wheel Independent" },
    ],
    x: 20,
    y: 38,
  },
  {
    id: "mcu",
    label: "Core MCU & Sensors",
    shortLabel: "MCU",
    icon: Cpu,
    color: "#A855F7",
    fill: "#A855F722",
    stroke: "#A855F7",
    desc: "High-speed microcontroller running deterministic C++ state machines with 6-axis IMU, ultrasonic arrays & line sensors.",
    specs: [
      { k: "CPU", v: "32-bit ARM Cortex" },
      { k: "IMU", v: "6-Axis Gyro + Accel" },
      { k: "Sensors", v: "Ultrasonic + Line" },
    ],
    x: 48,
    y: 30,
  },
  {
    id: "power",
    label: "Power System",
    shortLabel: "Power",
    icon: Zap,
    color: "#10B981",
    fill: "#10B98122",
    stroke: "#10B981",
    desc: "High-discharge LiPo paired with regulated buck converters, isolated sensor power rails and surge protection circuitry.",
    specs: [
      { k: "Battery", v: "LiPo 11.1V 2200mAh" },
      { k: "Regulated", v: "5V & 3.3V Rails" },
      { k: "Protection", v: "Surge + Short circuit" },
    ],
    x: 76,
    y: 42,
  },
  {
    id: "rf",
    label: "RF Wireless Remote",
    shortLabel: "RF Link",
    icon: Radio,
    color: "#E91E79",
    fill: "#E91E7922",
    stroke: "#E91E79",
    desc: "Custom 2.4 GHz dual-stick wireless remote with real-time telemetry feedback, 10 ms latency, 50 m range.",
    specs: [
      { k: "Frequency", v: "2.4 GHz" },
      { k: "Latency", v: "< 10 ms" },
      { k: "Range", v: "50 m LOS" },
    ],
    x: 48,
    y: 70,
  },
];

export default function RobotSVGViewer() {
  const [active, setActive] = useState<string | null>("chassis");
  const [hovered, setHovered] = useState<string | null>(null);

  const activePart = PARTS.find((p) => p.id === active);

  return (
    <div className="w-full flex flex-col lg:flex-row gap-6 items-stretch">
      {/* ── SVG Robot Illustration ─────────────────────────── */}
      <div
        className="relative flex-1 min-h-[380px] rounded-xl bg-[#080D19] border border-[#273449] overflow-hidden select-none"
        onMouseLeave={() => { setHovered(null); }}
      >
        {/* Grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#27344910_1px,transparent_1px),linear-gradient(to_bottom,#27344910_1px,transparent_1px)] bg-[size:3rem_3rem]" />

        {/* Static crisp ring decoration */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[340px] h-[340px] rounded-full border border-dashed border-[#168CFF]/15" />
        </div>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[260px] h-[260px] rounded-full border border-dashed border-[#E91E79]/15" />
        </div>

        {/* SVG Robot */}
        <svg
          viewBox="0 0 400 440"
          className="w-full h-full absolute inset-0"
          style={{ maxHeight: "480px" }}
        >
          <defs>
            <linearGradient id="bodyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1a2d4a" />
              <stop offset="100%" stopColor="#0d1a2e" />
            </linearGradient>
            <linearGradient id="topGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#203555" />
              <stop offset="100%" stopColor="#162640" />
            </linearGradient>
            <linearGradient id="wheelGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2a3f5a" />
              <stop offset="100%" stopColor="#121e30" />
            </linearGradient>
          </defs>

          {/* ── WHEELS ── */}
          {/* Front-left */}
          <ellipse cx="90" cy="320" rx="38" ry="20" fill="url(#wheelGrad)" stroke="#273449" strokeWidth="2" />
          <ellipse cx="90" cy="320" rx="22" ry="12" fill="#101827" stroke="#168CFF" strokeWidth="1.5" strokeDasharray="4 3" />
          <circle cx="90" cy="320" r="5" fill="#168CFF" opacity="0.8" />
          {/* Front-right */}
          <ellipse cx="310" cy="320" rx="38" ry="20" fill="url(#wheelGrad)" stroke="#273449" strokeWidth="2" />
          <ellipse cx="310" cy="320" rx="22" ry="12" fill="#101827" stroke="#168CFF" strokeWidth="1.5" strokeDasharray="4 3" />
          <circle cx="310" cy="320" r="5" fill="#168CFF" opacity="0.8" />
          {/* Rear-left */}
          <ellipse cx="90" cy="380" rx="38" ry="20" fill="url(#wheelGrad)" stroke="#273449" strokeWidth="2" />
          <ellipse cx="90" cy="380" rx="22" ry="12" fill="#101827" stroke="#168CFF" strokeWidth="1.5" strokeDasharray="4 3" />
          <circle cx="90" cy="380" r="5" fill="#168CFF" opacity="0.8" />
          {/* Rear-right */}
          <ellipse cx="310" cy="380" rx="38" ry="20" fill="url(#wheelGrad)" stroke="#273449" strokeWidth="2" />
          <ellipse cx="310" cy="380" rx="22" ry="12" fill="#101827" stroke="#168CFF" strokeWidth="1.5" strokeDasharray="4 3" />
          <circle cx="310" cy="380" r="5" fill="#168CFF" opacity="0.8" />

          {/* ── CHASSIS BODY ── */}
          <rect
            x="80" y="280" width="240" height="80" rx="8"
            fill="url(#bodyGrad)" stroke="#273449" strokeWidth="2"
          />
          {/* Side rails */}
          <rect x="80" y="290" width="10" height="60" rx="3" fill="#1e3050" stroke="#273449" strokeWidth="1" />
          <rect x="310" y="290" width="10" height="60" rx="3" fill="#1e3050" stroke="#273449" strokeWidth="1" />
          {/* Chassis detail lines */}
          <line x1="90" y1="310" x2="310" y2="310" stroke="#273449" strokeWidth="1" />
          <line x1="90" y1="330" x2="310" y2="330" stroke="#273449" strokeWidth="1" />

          {/* ── ELECTRONICS DECK ── */}
          <rect
            x="100" y="210" width="200" height="75" rx="6"
            fill="url(#topGrad)" stroke="#273449" strokeWidth="2"
          />
          {/* PCB trace lines */}
          <line x1="120" y1="225" x2="280" y2="225" stroke="#168CFF" strokeWidth="0.8" opacity="0.4" />
          <line x1="120" y1="235" x2="200" y2="235" stroke="#E91E79" strokeWidth="0.8" opacity="0.3" />
          <line x1="200" y1="235" x2="280" y2="250" stroke="#A855F7" strokeWidth="0.8" opacity="0.3" />

          {/* ── MCU CHIP (center) ── */}
          <rect x="168" y="225" width="64" height="48" rx="4"
            fill="#101827" stroke="#A855F7" strokeWidth="2"
          />
          <rect x="175" y="232" width="50" height="34" rx="2" fill="#0d1522" />
          <text x="200" y="253" textAnchor="middle" fill="#A855F7" fontSize="8" fontFamily="monospace">MCU</text>
          <text x="200" y="263" textAnchor="middle" fill="#7E8B9F" fontSize="6" fontFamily="monospace">ARM</text>
          {/* MCU pins */}
          {[0,1,2,3].map(i => (
            <React.Fragment key={i}>
              <line x1={168} y1={232 + i * 10} x2={160} y2={232 + i * 10} stroke="#A855F7" strokeWidth="1.5" opacity="0.7" />
              <line x1={232} y1={232 + i * 10} x2={240} y2={232 + i * 10} stroke="#A855F7" strokeWidth="1.5" opacity="0.7" />
            </React.Fragment>
          ))}

          {/* ── BATTERY ── */}
          <rect x="108" y="228" width="52" height="38" rx="3"
            fill="#0d1f14" stroke="#10B981" strokeWidth="2"
          />
          <rect x="156" y="239" width="6" height="16" rx="2" fill="#10B981" opacity="0.8" />
          <text x="134" y="248" textAnchor="middle" fill="#10B981" fontSize="7" fontFamily="monospace">LIPO</text>
          <text x="134" y="258" textAnchor="middle" fill="#10B981" fontSize="6" fontFamily="monospace">11.1V</text>
          {/* Battery bars */}
          {[0,1,2].map(i => (
            <rect key={i} x={113 + i * 11} y={260} width={8} height={4} rx={1}
              fill="#10B981" opacity={1 - i * 0.25} />
          ))}

          {/* ── RF MODULE (top right) ── */}
          <rect x="244" y="224" width="48" height="38" rx="3"
            fill="#1a0d18" stroke="#E91E79" strokeWidth="2"
          />
          {/* Antenna */}
          <line x1="268" y1="224" x2="268" y2="208" stroke="#E91E79" strokeWidth="2" strokeLinecap="round" />
          <line x1="268" y1="208" x2="260" y2="200" stroke="#E91E79" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="268" y1="208" x2="276" y2="200" stroke="#E91E79" strokeWidth="1.5" strokeLinecap="round" />
          <text x="268" y="244" textAnchor="middle" fill="#E91E79" fontSize="7" fontFamily="monospace">2.4GHz</text>
          <text x="268" y="254" textAnchor="middle" fill="#7E8B9F" fontSize="6" fontFamily="monospace">RF LINK</text>
          {/* Signal arcs */}
          <path d="M 255 204 Q 268 196 281 204" fill="none" stroke="#E91E79" strokeWidth="1" opacity="0.5" strokeDasharray="3 2" />
          <path d="M 251 200 Q 268 190 285 200" fill="none" stroke="#E91E79" strokeWidth="0.8" opacity="0.3" strokeDasharray="3 2" />

          {/* ── SENSOR ARRAY (front bottom) ── */}
          <rect x="120" y="275" width="160" height="12" rx="4"
            fill="#0d1522" stroke="#168CFF" strokeWidth="1.5"
          />
          {[0,1,2,3,4,5,6,7].map(i => (
            <rect key={i} x={124 + i * 19} y={277} width={12} height={8} rx={2}
              fill={i % 3 === 1 ? "#168CFF" : "#273449"} opacity="0.9"
            />
          ))}

          {/* ── TOP PLATE ── */}
          <rect x="95" y="195" width="210" height="20" rx="4"
            fill="#1a2d4a" stroke="#273449" strokeWidth="1.5"
          />
          <line x1="110" y1="205" x2="290" y2="205" stroke="#168CFF" strokeWidth="0.8" opacity="0.3" />

          {/* ── DISPLAY ── */}
          <rect x="155" y="175" width="90" height="24" rx="4"
            fill="#000d1a" stroke="#168CFF" strokeWidth="1.5"
          />
          <rect x="159" y="178" width="82" height="17" rx="2" fill="#001a33" />
          <text x="200" y="190" textAnchor="middle" fill="#168CFF" fontSize="7" fontFamily="monospace">NRL-2026 // ONLINE</text>

          {/* ── INTERACTIVE HOTSPOT ZONES (invisible click areas) ── */}
          {/* Chassis hotspot */}
          <rect x="80" y="260" width="240" height="100" fill="transparent" className="cursor-pointer"
            onClick={() => setActive(active === "chassis" ? null : "chassis")}
            onMouseEnter={() => setHovered("chassis")}
            onMouseLeave={() => setHovered(null)}
          />
          {/* MCU hotspot */}
          <rect x="155" y="210" width="90" height="65" fill="transparent" className="cursor-pointer"
            onClick={() => setActive(active === "mcu" ? null : "mcu")}
            onMouseEnter={() => setHovered("mcu")}
            onMouseLeave={() => setHovered(null)}
          />
          {/* Power hotspot */}
          <rect x="100" y="210" width="68" height="65" fill="transparent" className="cursor-pointer"
            onClick={() => setActive(active === "power" ? null : "power")}
            onMouseEnter={() => setHovered("power")}
            onMouseLeave={() => setHovered(null)}
          />
          {/* RF hotspot */}
          <rect x="238" y="195" width="68" height="90" fill="transparent" className="cursor-pointer"
            onClick={() => setActive(active === "rf" ? null : "rf")}
            onMouseEnter={() => setHovered("rf")}
            onMouseLeave={() => setHovered(null)}
          />

          {/* ── HOVER / ACTIVE HIGHLIGHT RINGS ── */}
          {(hovered === "chassis" || active === "chassis") && (
            <rect x="80" y="260" width="240" height="100" rx="6"
              fill="#168CFF" fillOpacity="0.06" stroke="#168CFF" strokeWidth="1.5" strokeDasharray="6 3"
              className="pointer-events-none"
            />
          )}
          {(hovered === "mcu" || active === "mcu") && (
            <rect x="155" y="210" width="90" height="65" rx="4"
              fill="#A855F7" fillOpacity="0.08" stroke="#A855F7" strokeWidth="1.5" strokeDasharray="6 3"
              className="pointer-events-none"
            />
          )}
          {(hovered === "power" || active === "power") && (
            <rect x="100" y="210" width="68" height="65" rx="4"
              fill="#10B981" fillOpacity="0.08" stroke="#10B981" strokeWidth="1.5" strokeDasharray="6 3"
              className="pointer-events-none"
            />
          )}
          {(hovered === "rf" || active === "rf") && (
            <rect x="238" y="195" width="68" height="90" rx="4"
              fill="#E91E79" fillOpacity="0.08" stroke="#E91E79" strokeWidth="1.5" strokeDasharray="6 3"
              className="pointer-events-none"
            />
          )}

          {/* ── CALLOUT LINES + LABELS ── */}
          {/* Chassis label */}
          <line x1="80" y1="310" x2="40" y2="300" stroke="#168CFF" strokeWidth="1" opacity="0.6" />
          <rect x="4" y="290" width="36" height="20" rx="2" fill="#080D19" stroke="#168CFF" strokeWidth="1" opacity="0.8" />
          <text x="22" y="303" textAnchor="middle" fill="#168CFF" fontSize="6.5" fontFamily="monospace">CHASSIS</text>

          {/* MCU label */}
          <line x1="200" y1="225" x2="200" y2="195" stroke="#A855F7" strokeWidth="1" opacity="0.5" />

          {/* Power label */}
          <line x1="108" y1="247" x2="70" y2="240" stroke="#10B981" strokeWidth="1" opacity="0.5" />
          <rect x="30" y="232" width="38" height="16" rx="2" fill="#080D19" stroke="#10B981" strokeWidth="1" opacity="0.8" />
          <text x="49" y="243" textAnchor="middle" fill="#10B981" fontSize="6.5" fontFamily="monospace">POWER</text>

          {/* RF label */}
          <line x1="292" y1="243" x2="332" y2="240" stroke="#E91E79" strokeWidth="1" opacity="0.5" />
          <rect x="333" y="232" width="34" height="16" rx="2" fill="#080D19" stroke="#E91E79" strokeWidth="1" opacity="0.8" />
          <text x="350" y="243" textAnchor="middle" fill="#E91E79" fontSize="6.5" fontFamily="monospace">RF</text>

          {/* Sensor label */}
          <line x1="200" y1="287" x2="200" y2="430" stroke="#168CFF" strokeWidth="1" opacity="0.3" strokeDasharray="4 3" />
          <text x="200" y="420" textAnchor="middle" fill="#7E8B9F" fontSize="7" fontFamily="monospace">8×LINE SENSOR ARRAY</text>
        </svg>

        {/* Click to explore hint */}
        <div className="absolute top-3 left-3 flex items-center gap-2 bg-[#080D19]/80 backdrop-blur-sm border border-[#273449] rounded px-2.5 py-1.5">
          <Eye className="w-3 h-3 text-[#168CFF]" />
          <span className="text-[9px] font-tech uppercase text-[#7E8B9F] tracking-widest">Click parts to inspect</span>
        </div>

        {/* Part indicator pills */}
        <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-1.5">
          {PARTS.map((p) => (
            <button
              key={p.id}
              onClick={() => setActive(active === p.id ? null : p.id)}
              className="flex items-center gap-1 px-2 py-1 rounded text-[9px] font-tech uppercase tracking-wider border transition-all"
              style={{
                background: active === p.id ? p.fill : "rgba(8,13,25,0.8)",
                borderColor: active === p.id ? p.color : "#273449",
                color: active === p.id ? p.color : "#7E8B9F",
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: p.color }} />
              {p.shortLabel}
            </button>
          ))}
        </div>
      </div>

      {/* ── Detail Panel ───────────────────────────────────── */}
      <div className="lg:w-72 flex flex-col gap-3">
        {activePart ? (
          <div
            className="flex-1 rounded-xl border p-5 space-y-4 transition-all duration-300"
            style={{ background: activePart.fill, borderColor: activePart.stroke + "60" }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <activePart.icon className="w-4 h-4" style={{ color: activePart.color }} />
                <h3 className="font-heading font-black text-sm text-white uppercase tracking-tight">
                  {activePart.label}
                </h3>
              </div>
              <button
                onClick={() => setActive(null)}
                className="text-[#7E8B9F] hover:text-white transition-colors text-xs"
              >✕</button>
            </div>
            <p className="text-xs text-[#B8C1D1] leading-relaxed">{activePart.desc}</p>
            <div className="space-y-2 pt-2 border-t" style={{ borderColor: activePart.stroke + "30" }}>
              {activePart.specs.map((s) => (
                <div key={s.k} className="flex justify-between text-xs">
                  <span className="text-[#7E8B9F] font-mono">{s.k}</span>
                  <span className="font-semibold text-white">{s.v}</span>
                </div>
              ))}
            </div>
            <div className="pt-2 flex items-center gap-1.5 text-[10px] font-tech uppercase tracking-widest"
              style={{ color: activePart.color }}>
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: activePart.color }} />
              System Online
            </div>
          </div>
        ) : (
          <div className="flex-1 rounded-xl border border-[#273449] bg-[#0E1626] p-5 flex flex-col gap-3">
            <p className="text-xs text-[#7E8B9F] font-tech uppercase tracking-wider">Select a component</p>
            <div className="space-y-2">
              {PARTS.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setActive(p.id)}
                  className="w-full flex items-center gap-3 p-3 rounded-lg border border-[#273449] hover:border-[#273449]/80 bg-[#101827] hover:bg-[#162032] transition-all text-left group"
                >
                  <span className="w-6 h-6 rounded flex items-center justify-center flex-shrink-0"
                    style={{ background: p.fill, border: `1px solid ${p.stroke}40` }}>
                    <p.icon className="w-3.5 h-3.5" style={{ color: p.color }} />
                  </span>
                  <span className="text-xs font-semibold text-white flex-1">{p.label}</span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#273449] group-hover:text-[#7E8B9F] transition-colors" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Mini telemetry strip */}
        <div className="rounded-xl border border-[#273449] bg-[#080D19] p-4 grid grid-cols-2 gap-3">
          {[
            { label: "Drive Motors", value: "4×DC", color: "#168CFF" },
            { label: "Battery", value: "11.1V", color: "#10B981" },
            { label: "RF Latency", value: "< 10ms", color: "#E91E79" },
            { label: "Firmware", value: "C++ SM", color: "#A855F7" },
          ].map((s) => (
            <div key={s.label} className="space-y-0.5">
              <span className="text-[9px] text-[#7E8B9F] font-mono uppercase block">{s.label}</span>
              <span className="text-xs font-bold" style={{ color: s.color }}>{s.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
