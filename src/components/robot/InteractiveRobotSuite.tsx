"use client";

import React, { useState, useEffect } from "react";
import {
  Layers,
  Cpu,
  Zap,
  Radio,
  Compass,
  Play,
  Pause,
  RotateCcw,
  Eye,
  ArrowUp,
  ArrowDown,
  RotateCw,
  Sliders,
  Activity,
  ChevronRight,
} from "lucide-react";

type Mode = "cad" | "wiring" | "drive" | "arena";

interface PartInfo {
  id: string;
  name: string;
  short: string;
  color: string;
  layer: number; // for exploded view
  desc: string;
  specs: { k: string; v: string }[];
}

const ROBOT_PARTS: PartInfo[] = [
  {
    id: "chassis",
    name: "Aluminum 6061 Chassis",
    short: "Chassis",
    color: "#168CFF",
    layer: 0,
    desc: "CNC-cut structural 6061 aluminum frame with low center of gravity, cross-braced mounting rails, and impact-resistant bumpers.",
    specs: [
      { k: "Alloy", v: "Al-6061 T6" },
      { k: "Drive", v: "4-Wheel Independent" },
      { k: "Clearance", v: "18 mm" },
    ],
  },
  {
    id: "motors",
    name: "4× High-Torque DC Motors",
    short: "Motors",
    color: "#38BDF8",
    layer: 1,
    desc: "Planetary-geared 12V DC motors coupled to high-grip competition wheels for rapid acceleration and zero-radius pivot turns.",
    specs: [
      { k: "Voltage", v: "12V Nominal" },
      { k: "Max Speed", v: "450 RPM" },
      { k: "Control", v: "Dual H-Bridge PWM" },
    ],
  },
  {
    id: "mcu",
    name: "Core MCU & 6-Axis IMU",
    short: "MCU + IMU",
    color: "#A855F7",
    layer: 2,
    desc: "Deterministic C++ state-machine controller fused with 6-axis gyroscope/accelerometer for closed-loop heading correction.",
    specs: [
      { k: "Firmware", v: "C++ State Machine" },
      { k: "Loop Rate", v: "200 Hz" },
      { k: "IMU", v: "6-Axis Gyro/Accel" },
    ],
  },
  {
    id: "sensors",
    name: "8-Array Line & Ultrasonic",
    short: "Sensors",
    color: "#F59E0B",
    layer: 1,
    desc: "Front-mounted 8-channel IR reflectance array for high-speed PID line tracking paired with forward ultrasonic rangefinder.",
    specs: [
      { k: "IR Array", v: "8-Channel Multiplexed" },
      { k: "Rangefinder", v: "2 cm – 400 cm" },
      { k: "Sample Rate", v: "500 Hz" },
    ],
  },
  {
    id: "power",
    name: "11.1V LiPo & Buck Bus",
    short: "Power",
    color: "#10B981",
    layer: 2,
    desc: "3S 2200mAh LiPo battery feeding isolated 12V motor rails and regulated 5V/3.3V logic rails with surge protection.",
    specs: [
      { k: "Pack", v: "3S 11.1V 2200mAh" },
      { k: "Logic Rails", v: "5V & 3.3V Regulated" },
      { k: "Connector", v: "XT30 High-Current" },
    ],
  },
  {
    id: "rf",
    name: "2.4GHz RF Telemetry Link",
    short: "RF Link",
    color: "#E91E79",
    layer: 3,
    desc: "Custom dual-stick wireless controller link with sub-10ms packet latency and live battery/state telemetry feedback.",
    specs: [
      { k: "Band", v: "2.4 GHz ISM" },
      { k: "Latency", v: "< 10 ms" },
      { k: "Range", v: "50 m Arena LOS" },
    ],
  },
];

const WIRING_NODES = [
  { id: "bat", label: "3S LiPo 11.1V", sub: "XT30 Main", x: 55, y: 70, color: "#10B981", detail: "Primary 11.1V–12.6V high-discharge power source with inline 15A fuse." },
  { id: "buck", label: "Buck Regulator", sub: "5V / 3.3V", x: 55, y: 185, color: "#10B981", detail: "Steps 11.1V down to clean, isolated 5V & 3.3V for MCU and sensors." },
  { id: "drv", label: "Motor Driver", sub: "Dual H-Bridge", x: 215, y: 70, color: "#38BDF8", detail: "Receives 12V motor rail + PWM/DIR signals from MCU to drive 4 motors." },
  { id: "mcu", label: "Core MCU", sub: "C++ Controller", x: 215, y: 185, color: "#A855F7", detail: "Runs 200Hz PID & autonomous state machine; reads IMU, IR, Ultrasonic & RF." },
  { id: "motors", label: "4× DC Motors", sub: "Left & Right", x: 375, y: 70, color: "#168CFF", detail: "Differential 4-wheel drive pairs wired in parallel per side for max torque." },
  { id: "sensors", label: "IR + Ultrasonic", sub: "MUX + Trig/Echo", x: 375, y: 165, color: "#F59E0B", detail: "8-channel line array via analog MUX + HC-SR04 obstacle rangefinder." },
  { id: "rf", label: "2.4GHz RF + OLED", sub: "SPI / I2C", x: 375, y: 250, color: "#E91E79", detail: "SPI wireless transceiver for driver input & I2C 1.3\" OLED status display." },
];

const ARENA_WAYPOINTS = [
  { x: 70, y: 230, label: "WP1: Start Dock", state: "INIT_CALIBRATE", desc: "IMU zeroes heading & checks battery bus (12.4V OK)." },
  { x: 170, y: 230, label: "WP2: Line Lock", state: "PID_LINE_TRACK", desc: "8-array IR sensor locks onto arena guide track at 85% PWM." },
  { x: 260, y: 120, label: "WP3: Obstacle Scan", state: "ULTRASONIC_AVOID", desc: "Ultrasonic detects barrier at 24 cm; executes 90° pivot." },
  { x: 385, y: 80, label: "WP4: Target Dock", state: "DOCK_COMPLETE", desc: "Autonomous zone reached & verified. Scoring complete!" },
];

export default function InteractiveRobotSuite() {
  const [mode, setMode] = useState<Mode>("cad");

  // CAD state
  const [outlineEnabled, setOutlineEnabled] = useState(true);
  const [selectedPart, setSelectedPart] = useState<string>("chassis");
  const [hoveredPart, setHoveredPart] = useState<string | null>(null);
  const [explode, setExplode] = useState(0); // 0 to 100

  // Wiring state
  const [activeWireNode, setActiveWireNode] = useState<string>("mcu");

  // Drive Simulator state
  const [driveCmd, setDriveCmd] = useState<"idle" | "fwd" | "rev" | "left" | "right">("idle");
  const [throttle, setThrottle] = useState(75);
  const [simHeading, setSimHeading] = useState(0);

  // Arena Simulator state
  const [arenaStep, setArenaStep] = useState(0);
  const [arenaPlaying, setArenaPlaying] = useState(false);

  // Smooth heading update when turning in Drive Simulator
  useEffect(() => {
    if (mode !== "drive" || (driveCmd !== "left" && driveCmd !== "right")) return;
    const id = setInterval(() => {
      setSimHeading((h) => (h + (driveCmd === "right" ? 6 : -6) + 360) % 360);
    }, 50);
    return () => clearInterval(id);
  }, [mode, driveCmd]);

  // Arena auto-stepper
  useEffect(() => {
    if (!arenaPlaying) return;
    const id = setInterval(() => {
      setArenaStep((s) => {
        if (s >= ARENA_WAYPOINTS.length - 1) {
          setArenaPlaying(false);
          return s;
        }
        return s + 1;
      });
    }, 1500);
    return () => clearInterval(id);
  }, [arenaPlaying]);

  const currentPart = ROBOT_PARTS.find((p) => p.id === selectedPart) || ROBOT_PARTS[0];
  const currentWire = WIRING_NODES.find((w) => w.id === activeWireNode) || WIRING_NODES[3];
  const currentWP = ARENA_WAYPOINTS[arenaStep];

  const isHighlighted = (id: string) =>
    outlineEnabled && (hoveredPart === id || selectedPart === id);

  // Compute wheel RPMs for Drive Simulator
  const leftRpm =
    driveCmd === "idle"
      ? 0
      : driveCmd === "fwd"
      ? throttle * 4.5
      : driveCmd === "rev"
      ? -throttle * 4.5
      : driveCmd === "left"
      ? -throttle * 3.2
      : throttle * 3.2;
  const rightRpm =
    driveCmd === "idle"
      ? 0
      : driveCmd === "fwd"
      ? throttle * 4.5
      : driveCmd === "rev"
      ? -throttle * 4.5
      : driveCmd === "left"
      ? throttle * 3.2
      : -throttle * 3.2;

  const explodeOffset = (layer: number) => (explode / 100) * layer * 16;

  return (
    <div className="cinematic-keep-dark bg-[#0E1626] border border-[#273449] rounded-xl overflow-hidden">
      {/* Top Mode Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 bg-[#101827] border-b border-[#273449]">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: "cad", label: "01 // CAD & Outlining", icon: Layers },
            { id: "wiring", label: "02 // Wiring Schematic", icon: Zap },
            { id: "drive", label: "03 // 4WD Drive Sim", icon: Sliders },
            { id: "arena", label: "04 // Autonomous Path", icon: Compass },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setMode(tab.id as Mode)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-heading font-bold uppercase tracking-wider transition-colors ${
                  active
                    ? "bg-[#168CFF] text-white"
                    : "bg-[#080D19] text-[#B8C1D1] hover:text-white border border-[#273449]"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {mode === "cad" && (
          <button
            onClick={() => setOutlineEnabled((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-tech font-bold uppercase tracking-wider border transition-colors ${
              outlineEnabled
                ? "bg-[#E91E79]/15 border-[#E91E79] text-[#E91E79]"
                : "bg-[#080D19] border-[#273449] text-[#7E8B9F]"
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Outlining: {outlineEnabled ? "ON" : "OFF"}</span>
          </button>
        )}
      </div>

      {/* Main Content Area */}
      <div className="p-5 sm:p-6">
        {/* ══ MODE 1: CAD BLUEPRINT & OUTLINING ══ */}
        {mode === "cad" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-8 flex flex-col gap-4">
              <div className="relative bg-[#080D19] border border-[#273449] rounded-xl p-4 min-h-[380px] flex items-center justify-center overflow-hidden">
                {/* Crisp CAD Grid */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#27344918_1px,transparent_1px),linear-gradient(to_bottom,#27344918_1px,transparent_1px)] bg-[size:2.5rem_2.5rem] pointer-events-none" />

                <svg viewBox="0 0 460 340" className="w-full max-w-[540px] h-auto relative z-10 select-none">
                  {/* Dimensions / CAD Crosshairs */}
                  <line x1="20" y1="170" x2="440" y2="170" stroke="#273449" strokeWidth="1" strokeDasharray="4 4" />
                  <line x1="230" y1="20" x2="230" y2="320" stroke="#273449" strokeWidth="1" strokeDasharray="4 4" />

                  {/* 4× WHEELS & MOTORS (Layer 1) */}
                  <g
                    transform={`translate(0, ${-explodeOffset(1)})`}
                    className="cursor-pointer transition-transform duration-200"
                    onClick={() => setSelectedPart("motors")}
                    onMouseEnter={() => setHoveredPart("motors")}
                    onMouseLeave={() => setHoveredPart(null)}
                  >
                    {[
                      { x: 92, y: 78 },
                      { x: 332, y: 78 },
                      { x: 92, y: 214 },
                      { x: 332, y: 214 },
                    ].map((w, i) => (
                      <g key={i}>
                        <rect
                          x={w.x}
                          y={w.y}
                          width="36"
                          height="56"
                          rx="6"
                          fill="#121E32"
                          stroke={isHighlighted("motors") ? "#38BDF8" : "#273449"}
                          strokeWidth={isHighlighted("motors") ? "2.5" : "1.5"}
                        />
                        {/* Tire treads */}
                        {[0, 1, 2, 3].map((t) => (
                          <line
                            key={t}
                            x1={w.x + 4}
                            y1={w.y + 11 + t * 11}
                            x2={w.x + 32}
                            y2={w.y + 11 + t * 11}
                            stroke="#273449"
                            strokeWidth="2"
                          />
                        ))}
                      </g>
                    ))}
                    {isHighlighted("motors") && (
                      <rect
                        x="86"
                        y="72"
                        width="288"
                        height="204"
                        rx="10"
                        fill="none"
                        stroke="#38BDF8"
                        strokeWidth="1.5"
                        strokeDasharray="6 4"
                      />
                    )}
                  </g>

                  {/* ALUMINUM CHASSIS (Layer 0) */}
                  <g
                    className="cursor-pointer"
                    onClick={() => setSelectedPart("chassis")}
                    onMouseEnter={() => setHoveredPart("chassis")}
                    onMouseLeave={() => setHoveredPart(null)}
                  >
                    <rect
                      x="134"
                      y="72"
                      width="192"
                      height="204"
                      rx="10"
                      fill="#101A2C"
                      stroke={isHighlighted("chassis") ? "#168CFF" : "#273449"}
                      strokeWidth={isHighlighted("chassis") ? "3" : "2"}
                    />
                    {/* Aluminum extrusion cutouts */}
                    <rect x="148" y="86" width="164" height="176" rx="6" fill="#0A1220" stroke="#1E2D45" strokeWidth="1" />
                    <text x="230" y="252" textAnchor="middle" fill="#7E8B9F" fontSize="9" fontFamily="monospace">
                      AL-6061 FRAME // 297
                    </text>
                  </g>

                  {/* 8-ARRAY LINE & ULTRASONIC SENSORS (Layer 1) */}
                  <g
                    transform={`translate(0, ${explodeOffset(1.4)})`}
                    className="cursor-pointer transition-transform duration-200"
                    onClick={() => setSelectedPart("sensors")}
                    onMouseEnter={() => setHoveredPart("sensors")}
                    onMouseLeave={() => setHoveredPart(null)}
                  >
                    <rect
                      x="155"
                      y="266"
                      width="150"
                      height="22"
                      rx="4"
                      fill="#1A1508"
                      stroke={isHighlighted("sensors") ? "#F59E0B" : "#4B3B15"}
                      strokeWidth={isHighlighted("sensors") ? "2.5" : "1.5"}
                    />
                    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                      <circle
                        key={i}
                        cx={167 + i * 18}
                        cy="277"
                        r="4"
                        fill={i === 3 || i === 4 ? "#F59E0B" : "#334155"}
                      />
                    ))}
                    {/* Ultrasonic eyes */}
                    <circle cx="205" cy="64" r="9" fill="#0B1322" stroke={isHighlighted("sensors") ? "#F59E0B" : "#273449"} strokeWidth="2" />
                    <circle cx="255" cy="64" r="9" fill="#0B1322" stroke={isHighlighted("sensors") ? "#F59E0B" : "#273449"} strokeWidth="2" />
                    <text x="230" y="45" textAnchor="middle" fill="#F59E0B" fontSize="8" fontFamily="monospace">
                      ULTRASONIC + 8×IR
                    </text>
                  </g>

                  {/* 11.1V LIPO BATTERY & POWER BUS (Layer 2) */}
                  <g
                    transform={`translate(${-explodeOffset(1.2)}, ${-explodeOffset(0.8)})`}
                    className="cursor-pointer transition-transform duration-200"
                    onClick={() => setSelectedPart("power")}
                    onMouseEnter={() => setHoveredPart("power")}
                    onMouseLeave={() => setHoveredPart(null)}
                  >
                    <rect
                      x="156"
                      y="102"
                      width="62"
                      height="84"
                      rx="5"
                      fill="#0B1E15"
                      stroke={isHighlighted("power") ? "#10B981" : "#1F4D37"}
                      strokeWidth={isHighlighted("power") ? "2.5" : "1.5"}
                    />
                    <text x="187" y="138" textAnchor="middle" fill="#10B981" fontSize="9" fontFamily="monospace" fontWeight="bold">
                      3S LiPo
                    </text>
                    <text x="187" y="152" textAnchor="middle" fill="#7E8B9F" fontSize="8" fontFamily="monospace">
                      11.1V
                    </text>
                    <text x="187" y="166" textAnchor="middle" fill="#10B981" fontSize="7" fontFamily="monospace">
                      2200mAh
                    </text>
                  </g>

                  {/* CORE MCU & 6-AXIS IMU (Layer 2) */}
                  <g
                    transform={`translate(${explodeOffset(1.2)}, ${-explodeOffset(0.8)})`}
                    className="cursor-pointer transition-transform duration-200"
                    onClick={() => setSelectedPart("mcu")}
                    onMouseEnter={() => setHoveredPart("mcu")}
                    onMouseLeave={() => setHoveredPart(null)}
                  >
                    <rect
                      x="234"
                      y="102"
                      width="70"
                      height="84"
                      rx="5"
                      fill="#181029"
                      stroke={isHighlighted("mcu") ? "#A855F7" : "#44287A"}
                      strokeWidth={isHighlighted("mcu") ? "2.5" : "1.5"}
                    />
                    <rect x="249" y="122" width="40" height="40" rx="4" fill="#0F091A" stroke="#A855F7" strokeWidth="1.5" />
                    <text x="269" y="145" textAnchor="middle" fill="#A855F7" fontSize="9" fontFamily="monospace" fontWeight="bold">
                      MCU
                    </text>
                    <text x="269" y="176" textAnchor="middle" fill="#7E8B9F" fontSize="7" fontFamily="monospace">
                      ARM + IMU
                    </text>
                  </g>

                  {/* 2.4GHz RF MODULE & OLED (Layer 3) */}
                  <g
                    transform={`translate(0, ${-explodeOffset(1.8)})`}
                    className="cursor-pointer transition-transform duration-200"
                    onClick={() => setSelectedPart("rf")}
                    onMouseEnter={() => setHoveredPart("rf")}
                    onMouseLeave={() => setHoveredPart(null)}
                  >
                    <rect
                      x="170"
                      y="196"
                      width="120"
                      height="42"
                      rx="5"
                      fill="#230E1B"
                      stroke={isHighlighted("rf") ? "#E91E79" : "#612047"}
                      strokeWidth={isHighlighted("rf") ? "2.5" : "1.5"}
                    />
                    <text x="230" y="215" textAnchor="middle" fill="#E91E79" fontSize="9" fontFamily="monospace" fontWeight="bold">
                      2.4GHz RF + OLED
                    </text>
                    <text x="230" y="229" textAnchor="middle" fill="#B8C1D1" fontSize="7" fontFamily="monospace">
                      TELEMETRY &lt;10ms
                    </text>
                  </g>
                </svg>

                {/* Exploded View Slider */}
                <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-3 bg-[#101827]/95 border border-[#273449] rounded-lg px-3 py-2">
                  <span className="text-[11px] font-mono text-[#B8C1D1]">
                    EXPLODED VIEW: <strong className="text-white">{explode}%</strong>
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={explode}
                    onChange={(e) => setExplode(Number(e.target.value))}
                    className="flex-1 max-w-xs accent-[#168CFF] cursor-pointer"
                  />
                  <span className="text-[10px] font-tech text-[#7E8B9F] uppercase">
                    Click any part to outline & inspect
                  </span>
                </div>
              </div>

              {/* Part Selector Pills */}
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {ROBOT_PARTS.map((p) => {
                  const active = selectedPart === p.id;
                  return (
                    <button
                      key={p.id}
                      onClick={() => setSelectedPart(p.id)}
                      onMouseEnter={() => setHoveredPart(p.id)}
                      onMouseLeave={() => setHoveredPart(null)}
                      className="px-2.5 py-2 rounded-lg text-[11px] font-tech font-bold uppercase tracking-wider border text-center transition-colors"
                      style={{
                        backgroundColor: active ? `${p.color}20` : "#080D19",
                        borderColor: active ? p.color : "#273449",
                        color: active ? p.color : "#B8C1D1",
                      }}
                    >
                      {p.short}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Part Inspector Panel */}
            <div className="lg:col-span-4 bg-[#101827] border border-[#273449] rounded-xl p-5 flex flex-col justify-between space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-[#273449] pb-3">
                  <span
                    className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded border"
                    style={{
                      color: currentPart.color,
                      borderColor: `${currentPart.color}50`,
                      backgroundColor: `${currentPart.color}15`,
                    }}
                  >
                    SELECTED SUBSYSTEM
                  </span>
                  <span className="text-[10px] font-mono text-[#7E8B9F]">LAYER {currentPart.layer}</span>
                </div>

                <h3 className="font-heading font-black text-xl text-white uppercase tracking-tight">
                  {currentPart.name}
                </h3>

                <p className="text-xs sm:text-sm text-[#B8C1D1] leading-relaxed">
                  {currentPart.desc}
                </p>

                <div className="space-y-2 pt-2 border-t border-[#273449]">
                  {currentPart.specs.map((s) => (
                    <div key={s.k} className="flex justify-between text-xs py-1 border-b border-[#273449]/50 last:border-none">
                      <span className="text-[#7E8B9F] font-mono">{s.k}</span>
                      <span className="font-semibold text-white">{s.v}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#080D19] border border-[#273449] rounded-lg p-3 text-[11px] text-[#7E8B9F]">
                Tip: Drag the <strong className="text-white">Exploded View</strong> slider to separate internal electronics layers, and toggle <strong className="text-white">Outlining</strong> to highlight vector boundaries.
              </div>
            </div>
          </div>
        )}

        {/* ══ MODE 2: WIRING & POWER BUS SCHEMATIC ══ */}
        {mode === "wiring" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-8 bg-[#080D19] border border-[#273449] rounded-xl p-4 flex items-center justify-center">
              <svg viewBox="0 0 490 310" className="w-full h-auto select-none">
                {/* Connection Wires */}
                {[
                  { from: "bat", to: "buck", path: "M 95 95 L 95 185", color: "#10B981", label: "11.1V" },
                  { from: "bat", to: "drv", path: "M 135 80 L 215 80", color: "#10B981", label: "12V PWR" },
                  { from: "buck", to: "mcu", path: "M 135 205 L 215 205", color: "#10B981", label: "5V / 3.3V" },
                  { from: "mcu", to: "drv", path: "M 255 185 L 255 105", color: "#A855F7", label: "PWM/DIR" },
                  { from: "drv", to: "motors", path: "M 295 80 L 375 80", color: "#38BDF8", label: "4× DRIVE" },
                  { from: "mcu", to: "sensors", path: "M 295 195 L 375 180", color: "#F59E0B", label: "MUX/TRIG" },
                  { from: "mcu", to: "rf", path: "M 295 215 L 375 260", color: "#E91E79", label: "SPI/I2C" },
                ].map((w, idx) => {
                  const active = activeWireNode === w.from || activeWireNode === w.to;
                  return (
                    <g key={idx}>
                      <path
                        d={w.path}
                        fill="none"
                        stroke={active ? w.color : "#273449"}
                        strokeWidth={active ? "3" : "1.8"}
                        strokeDasharray={active ? "6 3" : undefined}
                      />
                    </g>
                  );
                })}

                {/* Nodes */}
                {WIRING_NODES.map((n) => {
                  const active = activeWireNode === n.id;
                  return (
                    <g
                      key={n.id}
                      transform={`translate(${n.x}, ${n.y})`}
                      className="cursor-pointer"
                      onClick={() => setActiveWireNode(n.id)}
                    >
                      <rect
                        width="105"
                        height="48"
                        rx="6"
                        fill={active ? `${n.color}22` : "#101827"}
                        stroke={active ? n.color : "#273449"}
                        strokeWidth={active ? "2.5" : "1.5"}
                      />
                      <text x="52" y="21" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="bold" fontFamily="sans-serif">
                        {n.label}
                      </text>
                      <text x="52" y="36" textAnchor="middle" fill={n.color} fontSize="8" fontFamily="monospace">
                        {n.sub}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="lg:col-span-4 bg-[#101827] border border-[#273449] rounded-xl p-5 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <span className="text-[10px] font-mono uppercase text-[#168CFF] bg-[#168CFF]/10 px-2 py-0.5 rounded border border-[#168CFF]/30">
                  ACTIVE CIRCUIT NODE
                </span>
                <h3 className="font-heading font-black text-xl text-white uppercase">
                  {currentWire.label}
                </h3>
                <p className="text-xs font-mono" style={{ color: currentWire.color }}>
                  BUS: {currentWire.sub}
                </p>
                <p className="text-xs sm:text-sm text-[#B8C1D1] leading-relaxed">
                  {currentWire.detail}
                </p>
              </div>
              <div className="space-y-1.5 pt-3 border-t border-[#273449]">
                <span className="text-[10px] font-mono text-[#7E8B9F] uppercase">Quick Jump Node</span>
                <div className="flex flex-wrap gap-1.5">
                  {WIRING_NODES.map((n) => (
                    <button
                      key={n.id}
                      onClick={() => setActiveWireNode(n.id)}
                      className={`px-2 py-1 rounded text-[10px] font-mono border transition-colors ${
                        activeWireNode === n.id
                          ? "bg-[#168CFF]/20 border-[#168CFF] text-white"
                          : "bg-[#080D19] border-[#273449] text-[#7E8B9F] hover:text-white"
                      }`}
                    >
                      {n.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ══ MODE 3: 4WD DRIVETRAIN & STEERING SIMULATOR ══ */}
        {mode === "drive" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 bg-[#080D19] border border-[#273449] rounded-xl p-6 flex items-center justify-center min-h-[340px]">
              <svg viewBox="0 0 300 300" className="w-64 h-64 select-none">
                <circle cx="150" cy="150" r="128" fill="none" stroke="#273449" strokeWidth="1" strokeDasharray="4 4" />
                <text x="150" y="16" textAnchor="middle" fill="#7E8B9F" fontSize="9" fontFamily="monospace">
                  {simHeading}° HEADING
                </text>

                <g transform={`rotate(${simHeading} 150 150)`}>
                  {/* Robot body */}
                  <rect x="105" y="95" width="90" height="110" rx="8" fill="#101A2C" stroke="#168CFF" strokeWidth="2" />
                  {/* Front indicator */}
                  <polygon points="150,82 140,95 160,95" fill="#E91E79" />
                  {/* 4 Wheels */}
                  {[
                    { x: 86, y: 105, rpm: leftRpm },
                    { x: 198, y: 105, rpm: rightRpm },
                    { x: 86, y: 165, rpm: leftRpm },
                    { x: 198, y: 165, rpm: rightRpm },
                  ].map((w, i) => (
                    <g key={i}>
                      <rect
                        x={w.x}
                        y={w.y}
                        width="16"
                        height="30"
                        rx="3"
                        fill={w.rpm !== 0 ? "#168CFF" : "#1E293B"}
                        stroke="#273449"
                        strokeWidth="1.5"
                      />
                      {w.rpm !== 0 && (
                        <text
                          x={w.x + 8}
                          y={w.rpm > 0 ? w.y - 5 : w.y + 40}
                          textAnchor="middle"
                          fill={w.rpm > 0 ? "#10B981" : "#E91E79"}
                          fontSize="10"
                          fontWeight="bold"
                        >
                          {w.rpm > 0 ? "▲" : "▼"}
                        </text>
                      )}
                    </g>
                  ))}
                  <text x="150" y="154" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontFamily="monospace" fontWeight="bold">
                    NRL-297
                  </text>
                </g>
              </svg>
            </div>

            <div className="lg:col-span-5 bg-[#101827] border border-[#273449] rounded-xl p-5 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-heading font-black text-lg text-white uppercase">
                    Differential Drive Controls
                  </h3>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/50 border border-emerald-800 px-2 py-0.5 rounded">
                    {driveCmd.toUpperCase()}
                  </span>
                </div>

                {/* D-Pad Buttons */}
                <div className="grid grid-cols-3 gap-2 max-w-[220px] mx-auto">
                  <div />
                  <button
                    onClick={() => setDriveCmd("fwd")}
                    className={`p-3 rounded-lg border flex items-center justify-center transition-colors ${
                      driveCmd === "fwd" ? "bg-[#168CFF] border-[#168CFF] text-white" : "bg-[#080D19] border-[#273449] text-[#B8C1D1] hover:text-white"
                    }`}
                  >
                    <ArrowUp className="w-5 h-5" />
                  </button>
                  <div />
                  <button
                    onClick={() => setDriveCmd("left")}
                    className={`p-3 rounded-lg border flex items-center justify-center transition-colors ${
                      driveCmd === "left" ? "bg-[#E91E79] border-[#E91E79] text-white" : "bg-[#080D19] border-[#273449] text-[#B8C1D1] hover:text-white"
                    }`}
                  >
                    <RotateCcw className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setDriveCmd("idle")}
                    className="p-3 rounded-lg border border-[#273449] bg-[#080D19] text-xs font-mono text-[#7E8B9F] hover:text-white"
                  >
                    STOP
                  </button>
                  <button
                    onClick={() => setDriveCmd("right")}
                    className={`p-3 rounded-lg border flex items-center justify-center transition-colors ${
                      driveCmd === "right" ? "bg-[#E91E79] border-[#E91E79] text-white" : "bg-[#080D19] border-[#273449] text-[#B8C1D1] hover:text-white"
                    }`}
                  >
                    <RotateCw className="w-5 h-5" />
                  </button>
                  <div />
                  <button
                    onClick={() => setDriveCmd("rev")}
                    className={`p-3 rounded-lg border flex items-center justify-center transition-colors ${
                      driveCmd === "rev" ? "bg-[#168CFF] border-[#168CFF] text-white" : "bg-[#080D19] border-[#273449] text-[#B8C1D1] hover:text-white"
                    }`}
                  >
                    <ArrowDown className="w-5 h-5" />
                  </button>
                  <div />
                </div>

                {/* Throttle */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-[#7E8B9F]">PWM THROTTLE</span>
                    <span className="text-white font-bold">{throttle}%</span>
                  </div>
                  <input
                    type="range"
                    min={20}
                    max={100}
                    value={throttle}
                    onChange={(e) => setThrottle(Number(e.target.value))}
                    className="w-full accent-[#E91E79] cursor-pointer"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#273449]">
                <div className="bg-[#080D19] p-3 rounded border border-[#273449]">
                  <span className="text-[10px] font-mono text-[#7E8B9F] block">LEFT WHEELS</span>
                  <span className="text-sm font-bold text-[#168CFF] font-mono">{Math.round(leftRpm)} RPM</span>
                </div>
                <div className="bg-[#080D19] p-3 rounded border border-[#273449]">
                  <span className="text-[10px] font-mono text-[#7E8B9F] block">RIGHT WHEELS</span>
                  <span className="text-sm font-bold text-[#E91E79] font-mono">{Math.round(rightRpm)} RPM</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ══ MODE 4: AUTONOMOUS ARENA PATH SIMULATOR ══ */}
        {mode === "arena" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-8 bg-[#080D19] border border-[#273449] rounded-xl p-4 flex items-center justify-center">
              <svg viewBox="0 0 460 280" className="w-full h-auto select-none">
                {/* Arena Floor */}
                <rect x="20" y="20" width="420" height="240" rx="8" fill="#0B1220" stroke="#273449" strokeWidth="2" />
                {/* Guide Line */}
                <polyline
                  points="70,230 170,230 260,120 385,80"
                  fill="none"
                  stroke="#168CFF"
                  strokeWidth="3"
                  strokeDasharray="8 4"
                  opacity="0.6"
                />
                {/* Obstacle */}
                <rect x="245" y="165" width="46" height="46" rx="4" fill="#2A1215" stroke="#E91E79" strokeWidth="1.5" />
                <text x="268" y="192" textAnchor="middle" fill="#E91E79" fontSize="8" fontFamily="monospace">
                  OBSTACLE
                </text>

                {/* Waypoints */}
                {ARENA_WAYPOINTS.map((wp, idx) => {
                  const done = idx <= arenaStep;
                  return (
                    <g key={idx} className="cursor-pointer" onClick={() => setArenaStep(idx)}>
                      <circle
                        cx={wp.x}
                        cy={wp.y}
                        r="11"
                        fill={done ? "#168CFF" : "#101827"}
                        stroke={done ? "#FFFFFF" : "#273449"}
                        strokeWidth="2"
                      />
                      <text x={wp.x} y={wp.y + 3.5} textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="bold">
                        {idx + 1}
                      </text>
                    </g>
                  );
                })}

                {/* Robot Marker */}
                <g
                  transform={`translate(${currentWP.x}, ${currentWP.y})`}
                  style={{ transition: "transform 0.5s ease-out" }}
                >
                  {/* Ultrasonic cone */}
                  <polygon points="0,0 38,-14 38,14" fill="#F59E0B" fillOpacity="0.18" />
                  <rect x="-14" y="-14" width="28" height="28" rx="5" fill="#E91E79" stroke="#FFFFFF" strokeWidth="2" />
                  <text x="0" y="3" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="bold">
                    297
                  </text>
                </g>
              </svg>
            </div>

            <div className="lg:col-span-4 bg-[#101827] border border-[#273449] rounded-xl p-5 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-[#E91E79] bg-[#E91E79]/10 border border-[#E91E79]/30 px-2 py-0.5 rounded">
                    STATE: {currentWP.state}
                  </span>
                  <span className="text-xs font-mono text-[#7E8B9F]">
                    Step {arenaStep + 1} / {ARENA_WAYPOINTS.length}
                  </span>
                </div>

                <h3 className="font-heading font-black text-lg text-white uppercase">
                  {currentWP.label}
                </h3>
                <p className="text-xs sm:text-sm text-[#B8C1D1] leading-relaxed">
                  {currentWP.desc}
                </p>

                <div className="space-y-1.5 pt-2">
                  {ARENA_WAYPOINTS.map((wp, idx) => (
                    <button
                      key={idx}
                      onClick={() => { setArenaPlaying(false); setArenaStep(idx); }}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs border text-left transition-colors ${
                        arenaStep === idx
                          ? "bg-[#168CFF]/15 border-[#168CFF] text-white"
                          : "bg-[#080D19] border-[#273449] text-[#7E8B9F] hover:text-white"
                      }`}
                    >
                      <span className="font-semibold">{wp.label}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2 border-t border-[#273449]">
                <button
                  onClick={() => {
                    if (arenaStep >= ARENA_WAYPOINTS.length - 1) setArenaStep(0);
                    setArenaPlaying((p) => !p);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#E91E79] hover:bg-[#D8156B] text-white font-heading font-bold text-xs uppercase tracking-wider transition-colors"
                >
                  {arenaPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  <span>{arenaPlaying ? "Pause Routine" : "Run Auton"}</span>
                </button>
                <button
                  onClick={() => { setArenaPlaying(false); setArenaStep(0); }}
                  className="p-2.5 rounded-lg bg-[#080D19] border border-[#273449] text-[#B8C1D1] hover:text-white transition-colors"
                  aria-label="Reset autonomous simulation"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
