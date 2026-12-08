"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  Cpu,
  Radio,
  Zap,
  Compass,
  Layers,
  Crosshair,
  Gauge,
  Terminal,
  ArrowRight,
} from "lucide-react";
import { siteImages } from "@/data/siteImages";
import TextDecoder from "@/components/common/TextDecoder";
import ScrollReveal from "@/components/common/ScrollReveal";
import RobotViewer3D from "@/components/home/RobotViewer3D";

export default function InteractiveBlueprint() {
  const [activeTab, setActiveTab] = useState<"hud" | "model3d">("model3d");
  const [selectedSubsystem, setSelectedSubsystem] = useState<string>("chassis");

  // Lightweight telemetry simulation (2s interval, no heavy DOM)
  const [rpm, setRpm] = useState(420);
  const [voltage, setVoltage] = useState(12.38);
  const [heading, setHeading] = useState(42);
  const [proximity, setProximity] = useState(24.5);
  const [telemetryLogs, setTelemetryLogs] = useState<string[]>([
    "[INIT] NRL-2026 Core Firmware Boot OK",
    "[IMU] Calibrating 6-axis gyro bias: 0.002 rad/s",
    "[AUTO] Waypoint #1 Target Locked (X:140, Y:220)",
    "[MOTORS] Quad DC Planetary Drives Active @ PWM 85%",
  ]);

  useEffect(() => {
    const timer = setInterval(() => {
      setRpm(Math.round(415 + Math.random() * 18));
      setVoltage(Number((12.35 + Math.random() * 0.08).toFixed(2)));
      setHeading((prev) => Math.round((prev + (Math.random() * 4 - 2) + 360) % 360));
      setProximity(Number((23.5 + Math.random() * 3.2).toFixed(1)));
    }, 2000);

    return () => clearInterval(timer);
  }, []);

  const pushLog = (msg: string) => {
    setTelemetryLogs((prev) => [...prev.slice(-4), msg]);
  };

  const subsystems = [
    {
      id: "chassis",
      name: "Chassis & Drivetrain",
      icon: Layers,
      spec: "Precision-machined structural aluminum 6061 frame with 4-wheel independent planetary geared motors.",
      status: "FIELD PROVEN",
      accent: "#168CFF",
    },
    {
      id: "controller",
      name: "RF Dual-Stick Remote",
      icon: Radio,
      spec: "Custom 2.4GHz handheld wireless remote with dual-axis analog gimbals & real-time telemetry link.",
      status: "SYNCED (<10ms)",
      accent: "#E91E79",
    },
    {
      id: "microcontroller",
      name: "Core MCU & Sensors",
      icon: Cpu,
      spec: "High-speed onboard microcontroller running deterministic C++ state machines with IMU & ultrasonic array.",
      status: "EXECUTION ACTIVE",
      accent: "#A855F7",
    },
    {
      id: "power",
      name: "Regulated Power Rail",
      icon: Zap,
      spec: "High-discharge 3S LiPo battery paired with buck converters, isolated sensor grounds, and surge protection.",
      status: "STABLE (12.4V)",
      accent: "#10B981",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-transparent border-b border-[#8B5CF6]/20 relative overflow-hidden">
      {/* Subtle Blueprint Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#27344915_1px,transparent_1px),linear-gradient(to_bottom,#27344915_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        {/* HEADER */}
        <ScrollReveal animation="fade-up" duration={450}>
          <div className="text-center max-w-4xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-widest font-tech uppercase border border-[#168CFF]/40 text-[#168CFF] bg-[#168CFF]/10">
              <Crosshair className="w-3.5 h-3.5" />
              <span>INTERACTIVE TELEMETRY &amp; ROBOT ILLUSTRATION</span>
            </div>

            <h2 className="font-heading font-black text-3xl sm:text-5xl lg:text-6xl text-white uppercase tracking-tight">
              HYPERDRIVE-V1 <span className="text-[#E91E79]">BLUEPRINT</span>
            </h2>

            <div className="text-xs sm:text-sm text-[#7E8B9F] font-mono flex items-center justify-center gap-3">
              <span>SYSTEM ID: #NRL-297</span>
              <span>•</span>
              <TextDecoder text="AUTONOMOUS DOCKING STATE: VERIFIED" className="text-[#168CFF] font-bold" />
            </div>

            <p className="text-sm sm:text-base text-[#B8C1D1] max-w-2xl mx-auto leading-relaxed">
              Inspect our 3D GLB robot model and live telemetry HUD that powered TEAM 11 CM SHRI to championship victory at NRL 2026.
            </p>
          </div>
        </ScrollReveal>

        {/* INTERACTIVE MODE TOGGLES */}
        <div className="flex justify-center">
          <div className="inline-flex flex-wrap justify-center p-1.5 rounded-lg bg-[#101827] border border-[#273449] gap-2">
            {[
              { id: "model3d", label: "01 // 3D GLB Model", icon: Layers },
              { id: "hud", label: "02 // Telemetry HUD", icon: Activity },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as "hud" | "model3d")}
                  className={`flex items-center gap-2 px-4 py-2 rounded text-xs font-heading font-bold uppercase tracking-wider transition-colors duration-150 ${
                    isActive
                      ? "bg-[#E91E79] text-white"
                      : "text-[#B8C1D1] hover:text-white hover:bg-[#162032]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* MAIN INTERACTIVE DISPLAY BOARD */}
        {activeTab === "model3d" ? (
          <div className="spatial-panel rounded-xl p-5 sm:p-7 space-y-4">
            <div className="w-full h-[480px] lg:h-[540px]">
              <RobotViewer3D />
            </div>
            <div className="flex justify-end pt-2">
              <Link
                href="/our-robot"
                className="inline-flex items-center gap-2 text-xs font-heading font-bold uppercase tracking-wider text-[#168CFF] hover:text-white transition-colors"
              >
                <span>Open Full Robot Page &amp; Simulators</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 spatial-panel rounded-xl p-6 sm:p-8 relative">
            {/* Visual Screen (7 cols) */}
            <div className="lg:col-span-7 space-y-4">
                <div className="relative w-full h-80 sm:h-[400px] rounded-lg overflow-hidden border border-[#273449] bg-[#080D19] flex items-center justify-center group">
                  <Image
                    src={siteImages.robot.competition}
                    alt="HyperDrive-V1 CAD Blueprint"
                    fill
                    sizes="(max-width: 1024px) 100vw, 700px"
                    className="object-cover opacity-65 group-hover:opacity-80 transition-opacity duration-200"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080D19] via-transparent to-[#080D19]/60 pointer-events-none" />
                  <div className="absolute top-4 left-4 font-mono text-[11px] text-[#168CFF] bg-[#080D19]/90 px-2.5 py-1 rounded border border-[#273449] flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span>TELEMETRY STREAM // LIVE</span>
                  </div>

                  {/* Interactive Hotspot Pins (crisp, no ping/glow) */}
                  <button
                    type="button"
                    onClick={() => setSelectedSubsystem("chassis")}
                    className="absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2 cursor-pointer group/pin"
                  >
                    <span className="inline-flex rounded-full h-7 w-7 bg-[#168CFF] text-[10px] font-bold text-white items-center justify-center border-2 border-white">
                      01
                    </span>
                    <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-mono bg-[#080D19] text-white px-2 py-0.5 rounded border border-[#273449] opacity-0 group-hover/pin:opacity-100 transition-opacity">
                      Chassis Frame
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedSubsystem("microcontroller")}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer group/pin"
                  >
                    <span className="inline-flex rounded-full h-7 w-7 bg-[#E91E79] text-[10px] font-bold text-white items-center justify-center border-2 border-white">
                      02
                    </span>
                    <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-mono bg-[#080D19] text-white px-2 py-0.5 rounded border border-[#273449] opacity-0 group-hover/pin:opacity-100 transition-opacity">
                      Embedded Core
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedSubsystem("power")}
                    className="absolute bottom-1/4 right-1/4 -translate-x-1/2 -translate-y-1/2 cursor-pointer group/pin"
                  >
                    <span className="inline-flex rounded-full h-7 w-7 bg-emerald-500 text-[10px] font-bold text-white items-center justify-center border-2 border-white">
                      03
                    </span>
                    <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-mono bg-[#080D19] text-white px-2 py-0.5 rounded border border-[#273449] opacity-0 group-hover/pin:opacity-100 transition-opacity">
                      Power Bus
                    </span>
                  </button>

                  {/* Bottom Real-time Data Bar */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white bg-[#080D19]/90 p-3 rounded border border-[#273449]">
                    <div className="flex items-center gap-2">
                      <Gauge className="w-4 h-4 text-[#168CFF]" />
                      <span className="font-mono text-xs">
                        MOTORS: <strong className="text-white">{rpm} RPM</strong>
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Zap className="w-4 h-4 text-emerald-400" />
                      <span className="font-mono text-xs">
                        BUS: <strong className="text-white">{voltage} V</strong>
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Compass className="w-4 h-4 text-[#E91E79]" />
                      <span className="font-mono text-xs">
                        HEADING: <strong className="text-white">{heading}°</strong>
                      </span>
                    </div>
                  </div>
                </div>
              {/* Subsystem Select Buttons */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {subsystems.map((sub) => {
                  const isSelected = selectedSubsystem === sub.id;
                  return (
                    <button
                      key={sub.id}
                      onClick={() => setSelectedSubsystem(sub.id)}
                      className={`p-2.5 rounded text-left border transition-colors ${
                        isSelected
                          ? "bg-[#162032] border-[#168CFF]"
                          : "bg-[#101827] border-[#273449] hover:border-white/40"
                      }`}
                    >
                      <span className="text-[10px] font-mono uppercase text-[#7E8B9F] block">Node</span>
                      <span className="text-xs font-bold text-white truncate block">{sub.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Diagnostic Panel & Interactive Telemetry Console (5 cols) */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
              {/* Selected Subsystem Detail Card */}
              <div className="bg-[#101827] border border-[#273449] rounded-lg p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-[#168CFF]" />
                    <h3 className="font-heading font-black text-base text-white uppercase tracking-tight">
                      {subsystems.find((s) => s.id === selectedSubsystem)?.name}
                    </h3>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-800/80 px-2 py-0.5 rounded">
                    {subsystems.find((s) => s.id === selectedSubsystem)?.status}
                  </span>
                </div>

                <p className="text-xs text-[#B8C1D1] leading-relaxed">
                  {subsystems.find((s) => s.id === selectedSubsystem)?.spec}
                </p>

                {/* Rangefinder bar */}
                <div className="space-y-2 pt-2 border-t border-[#273449]/70 text-xs">
                  <div className="flex justify-between text-[#7E8B9F] font-mono">
                    <span>ULTRASONIC RANGEFINDER</span>
                    <span className="text-white font-bold">{proximity} cm</span>
                  </div>
                  <div className="w-full bg-[#080D19] h-2 rounded-full overflow-hidden border border-[#273449]">
                    <div
                      className="bg-gradient-to-r from-[#168CFF] to-[#E91E79] h-full transition-all duration-300"
                      style={{ width: `${Math.min(100, (proximity / 40) * 100)}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Interactive Terminal Logs Window */}
              <div className="bg-[#080D19] border border-[#273449] rounded-lg p-4 font-mono text-xs space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between border-b border-[#273449] pb-2 mb-2 text-[#7E8B9F]">
                    <span className="flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5 text-[#168CFF]" />
                      <span>AUTONOMOUS_DIAGNOSTICS.LOG</span>
                    </span>
                    <span className="text-[10px] text-emerald-400">STATUS: OK</span>
                  </div>

                  <div className="space-y-1 text-[11px]">
                    {telemetryLogs.map((log, i) => (
                      <div key={i} className="text-[#B8C1D1] flex items-start gap-2">
                        <span className="text-[#168CFF] select-none">&gt;</span>
                        <span className="truncate">{log}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Interactive Diagnostic Commands */}
                <div className="space-y-2 pt-2 border-t border-[#273449]/50">
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { label: "PING_RF", log: "[RF] 2.4GHz Link ACK: 8ms RTT (99.8% RX)" },
                      { label: "TEST_MOTORS", log: `[MOTORS] 4WD Test Spin OK @ ${rpm} RPM` },
                      { label: "CALIBRATE_IMU", log: `[IMU] Zeroed Heading: ${heading}° Bias OK` },
                      { label: "RUN_AUTON", log: "[AUTO] State Machine: DOCK_COMPLETE" },
                    ].map((cmd) => (
                      <button
                        key={cmd.label}
                        type="button"
                        onClick={() => pushLog(cmd.log)}
                        className="px-2 py-1 rounded bg-[#101827] hover:bg-[#162032] border border-[#273449] hover:border-[#168CFF] text-[10px] text-[#168CFF] transition-colors"
                      >
                        $ {cmd.label}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-[#7E8B9F]">
                    <span>LATENCY: 8ms</span>
                    <span>PACKETS: 99.8% RX</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
