"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Cpu,
  Wrench,
  Code2,
  Layers,
  Activity,
  FileText,
  Download,
  CheckCircle2,
  AlertTriangle,
  Play,
  RotateCcw,
  Sparkles,
  ArrowRight,
  ExternalLink,
  Eye,
  Copy,
  Check,
} from "lucide-react";
import { motion } from "framer-motion";
import { useData } from "@/context/DataContext";
import SectionHeader from "@/components/common/SectionHeader";
import Lightbox from "@/components/common/Lightbox";
import PDFViewerModal from "@/components/common/PDFViewerModal";
import ScrollReveal from "@/components/common/ScrollReveal";
import PageHeroBanner from "@/components/common/PageHeroBanner";
import { siteImages } from "@/data/siteImages";
import WaveGeneratorIllustration from "@/components/engineering/WaveGeneratorIllustration";
import GlowingEdgeCard from "@/components/common/GlowingEdgeCard";

const FIRMWARE_CODE = `// NRL 2026 Autonomous Routine
void executeAutonomousCycle() {
  int distance = readUltrasonic();
  
  if (distance < OBSTACLE_THRESHOLD_CM) {
    // Avoid obstacle via pivot maneuver
    setMotorSpeeds(-TURN_SPEED, TURN_SPEED);
    delay(PIVOT_DURATION_MS);
  } else {
    // Forward drive with PID line tracking
    int error = readLineSensors();
    int correction = computePID(error);
    setMotorSpeeds(
      BASE_SPEED - correction,
      BASE_SPEED + correction
    );
  }
}`;

export default function EngineeringPortfolioPage() {
  const { robot } = useData();
  const [activeTab, setActiveTab] = useState<"overview" | "changemaker" | "mechanical" | "electronics" | "software" | "testing">("overview");
  const [copiedCode, setCopiedCode] = useState(false);

  const handleCopyFirmware = async () => {
    try {
      await navigator.clipboard.writeText(FIRMWARE_CODE);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  // State machine simulator for Changemaker Project
  const [simWaveDistance, setSimWaveDistance] = useState<number>(120);
  const [simTurbulence, setSimTurbulence] = useState<number>(450);
  const isStormCondition = simWaveDistance < 100 || simTurbulence > 700;

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [pdfOpen, setPdfOpen] = useState(false);
  const [activePdf, setActivePdf] = useState<"engineering" | "changemaker">("engineering");

  const openPdfModal = (doc: "engineering" | "changemaker") => {
    setActivePdf(doc);
    setPdfOpen(true);
  };

  // Engineering photos for lightbox
  // To change photos: update siteImages in src/data/siteImages.ts
  const engineeringPhotos = [
    {
      url: siteImages.robot.competition,
      title: "HyperDrive-V1 Competition Chassis",
      caption: "High-rigidity aluminum frame, 4-wheel drive gearing, and sensor decks.",
    },
    {
      url: siteImages.team.groupWithRobot,
      title: "Competition Robot & Telemetry Remote",
      caption: "Handheld dual-stick wireless remote and arena-ready robot platform.",
    },
    {
      url: siteImages.awards.ceremonyStage,
      title: "Autonomous Challenge Validation",
      caption: "Demonstrated autonomous navigation and decision-making at NRL 2026.",
    },
  ];

  return (
    <div className="min-h-screen bg-transparent py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* HEADER */}
        <PageHeroBanner
          badge="PORTFOLIO 02"
          telemetryTag="SYSTEMS ARCHITECTURE & VERIFICATION"
          titlePrefix="OUR ENGINEERING"
          titleHighlight="PORTFOLIO"
          subtitle="Designed. Built. Programmed. Tested."
          description="A comprehensive technical breakdown of our robotics systems: mechanical chassis design, power distribution, sensor integration, deterministic firmware state machines, and our award-winning ocean wave energy research."
          accent="blue"
          metrics={[
            { label: "Engineering Dossier", value: 24, suffix: " Pages", accent: "blue" },
            { label: "Changemaker Report", value: 14, suffix: " Pages", accent: "magenta" },
            { label: "Autonomous Loop", value: 100, suffix: " Hz", accent: "violet" },
            { label: "Wave Protection Modes", value: 3, accent: "emerald" },
          ]}
        >
          {/* PDF Portfolio Buttons (Engineering + Changemaker) */}
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => openPdfModal("engineering")}
              className="btn-specular inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#168CFF] hover:bg-[#0F76DF] text-white font-heading font-bold text-xs uppercase tracking-wider transition-colors shadow focus:outline-none focus:ring-2 focus:ring-[#168CFF]"
            >
              <Eye className="w-4 h-4" />
              View Engineering Portfolio PDF (24p)
            </button>
            <a
              href={siteImages.documents.engineeringPdf}
              download="TEAM-11-ENGINEERING-PORTFOLIO.pdf"
              className="spatial-pill inline-flex items-center gap-2 px-4 py-2.5 rounded-lg hover:border-[#168CFF] text-white font-heading font-bold text-xs uppercase tracking-wider transition-colors"
            >
              <Download className="w-4 h-4 text-[#168CFF]" />
              Download Engineering PDF
            </a>
            <button
              onClick={() => openPdfModal("changemaker")}
              className="btn-specular inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#E91E79] hover:bg-[#D8156B] text-white font-heading font-bold text-xs uppercase tracking-wider transition-colors shadow focus:outline-none focus:ring-2 focus:ring-[#E91E79]"
            >
              <Eye className="w-4 h-4" />
              View Changemaker Portfolio PDF (14p)
            </button>
            <a
              href={siteImages.documents.changemakerPdf}
              download="TEAM-11-CHANGEMAKER-PORTFOLIO.pdf"
              className="spatial-pill inline-flex items-center gap-2 px-4 py-2.5 rounded-lg hover:border-[#E91E79] text-white font-heading font-bold text-xs uppercase tracking-wider transition-colors"
            >
              <Download className="w-4 h-4 text-[#E91E79]" />
              Download Changemaker PDF
            </a>
          </div>
        </PageHeroBanner>

        {/* Quick Subsystem Nav Tabs with Sliding Indicator */}
        <div className="flex flex-wrap items-center gap-2 border-b border-[#273449]/70 pb-4">
          {[
            { id: "overview", label: "Robot Overview", icon: Cpu },
            { id: "changemaker", label: "Changemaker Wave Generator", icon: Sparkles },
            { id: "mechanical", label: "Mechanical & Chassis", icon: Wrench },
            { id: "electronics", label: "Electronics & Sensors", icon: Activity },
            { id: "software", label: "Software & Autonomous", icon: Code2 },
            { id: "testing", label: "Testing & Documentation", icon: FileText },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`relative flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-heading font-bold uppercase tracking-wider transition-colors border ${
                  isActive
                    ? "text-white border-transparent"
                    : "bg-[#101827] text-[#B8C1D1] border-[#273449] hover:border-white hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="eng-active-tab"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#168CFF] to-[#8B5CF6]"
                  />
                )}
                <Icon className="w-3.5 h-3.5 relative z-10" />
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: ROBOT OVERVIEW */}
        {(activeTab === "overview" || activeTab === "mechanical") && (
          <ScrollReveal animation="fade-up" duration={520}>
          <section className="space-y-8">
            <SectionHeader
              title="HyperDrive-V1 Robot Architecture"
              subtitle="NRL 2026 HYPERDRIVE Competition Robot: 4-Wheel Drive Platform"
              accent="blue"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Image & Quick Specs */}
              <div className="lg:col-span-5 space-y-4">
                {/* Robot photo: change siteImages.robot.competition in src/data/siteImages.ts */}
                <div
                  className="relative w-full h-80 rounded-lg overflow-hidden border border-[#273449] cursor-pointer group bg-[#101827]"
                  onClick={() => {
                    setLightboxIndex(0);
                    setLightboxOpen(true);
                  }}
                >
                  <Image
                    src={robot.heroImage || siteImages.robot.competition}
                    alt="HyperDrive-V1 Competition Robot"
                    fill
                    sizes="500px"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080D19] via-transparent to-transparent opacity-50" />
                  <span className="absolute bottom-3 left-3 bg-[#080D19]/80 border border-[#273449] px-2.5 py-1 rounded text-xs font-tech text-white">
                    HyperDrive-V1 • Click to Zoom
                  </span>
                </div>

                {/* Specs Table */}
                <GlowingEdgeCard className="rounded-lg" innerClassName="p-5">
                  <h4 className="font-heading font-bold text-sm text-white mb-3 flex items-center justify-between border-b border-[#273449] pb-2">
                    <span>Hardware Specifications</span>
                    <span className="text-[10px] font-mono text-[#7E8B9F]">Verified Specs</span>
                  </h4>
                  <dl className="space-y-2 text-xs">
                    <div className="flex justify-between py-1 border-b border-[#273449]/50">
                      <dt className="text-[#7E8B9F]">Category</dt>
                      <dd className="text-white font-medium">{robot.category}</dd>
                    </div>
                    <div className="flex justify-between py-1 border-b border-[#273449]/50">
                      <dt className="text-[#7E8B9F]">Drivetrain</dt>
                      <dd className="text-white font-medium text-right max-w-[200px]">4-Wheel Independent Drive</dd>
                    </div>
                    <div className="flex justify-between py-1 border-b border-[#273449]/50">
                      <dt className="text-[#7E8B9F]">Chassis Material</dt>
                      <dd className="text-white font-medium">Aluminum 6061 Alloy & Acrylic</dd>
                    </div>
                    <div className="flex justify-between py-1 border-b border-[#273449]/50">
                      <dt className="text-[#7E8B9F]">Dimensions</dt>
                      <dd className="text-[#B8C1D1] italic">{robot.mechanical.dimensions}</dd>
                    </div>
                    <div className="flex justify-between py-1">
                      <dt className="text-[#7E8B9F]">Total Weight</dt>
                      <dd className="text-[#B8C1D1] italic">{robot.mechanical.weight}</dd>
                    </div>
                  </dl>
                </GlowingEdgeCard>
              </div>

              {/* Technical Description */}
              <div className="lg:col-span-7 space-y-6">
                <GlowingEdgeCard className="rounded-lg" innerClassName="p-6 space-y-4">
                  <h3 className="font-heading font-black text-xl text-white uppercase tracking-tight flex items-center gap-2">
                    <Wrench className="w-5 h-5 text-[#168CFF]" />
                    Chassis & Mechanical Engineering
                  </h3>
                  <p className="text-sm text-[#B8C1D1] leading-relaxed">
                    {robot.mechanical.description}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div className="bg-[#080D19] p-3.5 rounded border border-[#273449]">
                      <span className="text-xs font-mono text-[#168CFF] block mb-1">Drivetrain Architecture</span>
                      <p className="text-xs text-[#B8C1D1]">{robot.mechanical.drivetrain}</p>
                    </div>
                    <div className="bg-[#080D19] p-3.5 rounded border border-[#273449]">
                      <span className="text-xs font-mono text-[#E91E79] block mb-1">Structural Frame</span>
                      <p className="text-xs text-[#B8C1D1]">{robot.mechanical.chassis}</p>
                    </div>
                  </div>
                </GlowingEdgeCard>

                <GlowingEdgeCard className="rounded-lg" innerClassName="p-6 space-y-4">
                  <h3 className="font-heading font-black text-xl text-white uppercase tracking-tight flex items-center gap-2">
                    <Activity className="w-5 h-5 text-[#E91E79]" />
                    Electronics & Control Wiring
                  </h3>
                  <p className="text-sm text-[#B8C1D1] leading-relaxed">
                    {robot.electronics.description}
                  </p>
                  <ul className="space-y-2 text-xs text-[#B8C1D1] pt-1">
                    {robot.electronics.sensors.map((sensor, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#168CFF]" />
                        <span>{sensor}</span>
                      </li>
                    ))}
                  </ul>
                </GlowingEdgeCard>
              </div>
            </div>
          </section>
          </ScrollReveal>
        )}

        {/* TAB 2: CHANGEMAKER PROJECT */}
        {(activeTab === "overview" || activeTab === "changemaker") && (
          <ScrollReveal animation="fade-up" duration={520}>
          <section className="bg-[#101827] border border-[#273449] rounded-xl p-6 sm:p-8 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#273449] pb-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-bold font-tech uppercase bg-[#E91E79] text-white">
                    Award-Winning Innovation
                  </span>
                  <span className="text-xs font-mono text-[#168CFF]">NRL 2026 Changemaker Challenge</span>
                </div>
                <h2 className="font-heading font-black text-2xl sm:text-3xl text-white uppercase tracking-tight">
                  Autonomous Ocean Wave Energy Generator
                </h2>
                <p className="text-xs sm:text-sm text-[#B8C1D1] mt-1">
                  Harnessing Sea Waves for a Greener Tomorrow with Intelligent Storm Protection
                </p>
              </div>

              {/* PDF Buttons */}
              <div className="flex flex-col sm:flex-row gap-2 flex-shrink-0">
                <button
                  onClick={() => setPdfOpen(true)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-[#E91E79] hover:bg-[#D8156B] text-white font-heading font-bold text-xs tracking-wider uppercase transition-colors"
                >
                  <Eye className="w-4 h-4" />
                  <span>View PDF</span>
                </button>
                <a
                  href={siteImages.documents.changemakerPdf}
                  download
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-[#168CFF] hover:bg-[#0D7BE6] text-white font-heading font-bold text-xs tracking-wider uppercase transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Download</span>
                </a>
              </div>
            </div>

            {/* 3 Automated Modes */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <GlowingEdgeCard className="rounded-lg h-full" innerClassName="p-5 space-y-2">
                <div className="flex items-center gap-2 text-green-400 font-heading font-bold text-sm">
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  1. Normal Mode
                </div>
                <p className="text-xs text-[#B8C1D1] leading-relaxed">
                  Floating buoy converts vertical wave heave into electricity. Ultrasonic & turbulence sensors constantly poll ocean state. Generator active (PWM 180).
                </p>
              </GlowingEdgeCard>

              <GlowingEdgeCard className="rounded-lg h-full" innerClassName="p-5 space-y-2">
                <div className="flex items-center gap-2 text-[#E91E79] font-heading font-bold text-sm">
                  <div className="w-3 h-3 rounded-full bg-[#E91E79]" />
                  2. Storm Mode (Submersion)
                </div>
                <p className="text-xs text-[#B8C1D1] leading-relaxed">
                  Triggered when wave clearance is &lt; 100cm or turbulence &gt; 700. Servo dives 90° to submerge unit beneath turbulent wave energy. Generator stops.
                </p>
              </GlowingEdgeCard>

              <GlowingEdgeCard className="rounded-lg h-full" innerClassName="p-5 space-y-2">
                <div className="flex items-center gap-2 text-yellow-400 font-heading font-bold text-sm">
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  3. Autonomous Recovery
                </div>
                <p className="text-xs text-[#B8C1D1] leading-relaxed">
                  When sea parameters return to safe levels, the system enters recovery for 4 continuous seconds (servo 45°) before smoothly surfacing back to Normal mode.
                </p>
              </GlowingEdgeCard>
            </div>

            {/* INTERACTIVE STATE MACHINE SIMULATOR */}
            <div className="bg-[#080D19] border border-[#273449] rounded-lg p-6 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-heading font-bold text-base text-white flex items-center gap-2">
                    <Activity className="w-4 h-4 text-[#168CFF]" />
                    Interactive Arduino Firmware Simulation
                  </h3>
                  <p className="text-xs text-[#7E8B9F]">
                    Adjust wave clearance and turbulence sliders to test our firmware state machine in real-time.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => { setSimWaveDistance(120); setSimTurbulence(450); }}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#101827] border border-[#273449] text-xs text-[#B8C1D1] hover:text-white"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Reset Calm
                  </button>
                  <button
                    onClick={() => { setSimWaveDistance(65); setSimTurbulence(850); }}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#E91E79]/20 border border-[#E91E79] text-xs text-[#E91E79] hover:bg-[#E91E79] hover:text-white"
                  >
                    <AlertTriangle className="w-3 h-3" />
                    Trigger Storm
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-6 space-y-4 bg-[#101827] p-4 rounded border border-[#273449]">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-[#B8C1D1]">Wave Clearance (HC-SR04):</span>
                      <span className="font-mono text-white font-bold">{simWaveDistance} cm</span>
                    </div>
                    <input
                      type="range" min="30" max="200" value={simWaveDistance}
                      onChange={(e) => setSimWaveDistance(Number(e.target.value))}
                      className="w-full accent-[#168CFF] bg-[#080D19]"
                    />
                    <span className="text-[10px] text-[#7E8B9F]">Threshold: &lt; 100 cm indicates high wave crest</span>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-[#B8C1D1]">Water Agitation / Turbulence:</span>
                      <span className="font-mono text-white font-bold">{simTurbulence} / 1023</span>
                    </div>
                    <input
                      type="range" min="100" max="1023" value={simTurbulence}
                      onChange={(e) => setSimTurbulence(Number(e.target.value))}
                      className="w-full accent-[#E91E79] bg-[#080D19]"
                    />
                    <span className="text-[10px] text-[#7E8B9F]">Threshold: &gt; 700 analog triggers storm dive</span>
                  </div>
                </div>

                <div className="md:col-span-6 flex flex-col items-center">
                  <div className="w-full max-w-sm bg-[#1A2610] border-4 border-[#3D5A27] rounded-md p-4 font-mono text-green-300 shadow-inner">
                    <div className="flex items-center justify-between text-[11px] text-green-500/70 border-b border-green-500/30 pb-1 mb-2">
                      <span>I2C 16x2 LCD</span>
                      <span>ADDR: 0x27</span>
                    </div>
                    <div className="text-base tracking-widest font-bold">
                      {isStormCondition ? "ALERT: STORM!   " : "MODE: NORMAL    "}
                    </div>
                    <div className="text-sm tracking-wider mt-1 text-green-400">
                      W:{simWaveDistance}cm T:{simTurbulence}
                    </div>
                  </div>
                </div>
              </div>

              <WaveGeneratorIllustration
                waveDistance={simWaveDistance}
                turbulence={simTurbulence}
                isStorm={isStormCondition}
              />

              <div className="flex flex-wrap items-center gap-6 pt-2 text-xs">
                <div className="flex items-center gap-1.5">
                  <div className={`w-3 h-3 rounded-full ${!isStormCondition ? "bg-green-500" : "bg-green-950"}`} />
                  <span className="text-[#7E8B9F]">Green LED</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className={`w-3 h-3 rounded-full ${isStormCondition ? "bg-[#E91E79]" : "bg-red-950"}`} />
                  <span className="text-[#7E8B9F]">Red LED</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[#7E8B9F]">Ballast Servo:</span>
                  <span className="font-mono text-white font-bold">{isStormCondition ? "90° (Dived)" : "0° (Surface)"}</span>
                </div>
              </div>
            </div>

            {/* BOM Table */}
            <div className="space-y-4">
              <h4 className="font-heading font-bold text-sm text-white uppercase tracking-wider">
                Prototype Bill of Materials (BOM) & Electronic Architecture
              </h4>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border border-[#273449]">
                  <thead className="bg-[#080D19] text-[#7E8B9F] uppercase font-tech tracking-wider border-b border-[#273449]">
                    <tr>
                      <th className="p-3">Ref ID</th>
                      <th className="p-3">Component Name</th>
                      <th className="p-3">Quantity</th>
                      <th className="p-3">Engineering Purpose</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#273449] bg-[#101827]">
                    {[
                      ["U1", "Arduino Uno R3", "1", "Microcontroller executing 3-mode state machine"],
                      ["DIST1", "HC-SR04 Ultrasonic Distance Sensor", "1", "Measures wave crest clearance (<100 cm threshold)"],
                      ["Rpot1", "250 kΩ Potentiometer", "1", "Turbulence and surge motion proxy (>700 threshold)"],
                      ["SERVO1", "Positional Micro Servo", "1", "Rotates active ballast chamber (0° float / 90° dive)"],
                      ["M1", "DC Motor Generator Simulation", "1", "Runs at PWM 180 during normal wave generation"],
                      ["U2", "16x2 I2C LiquidCrystal Display", "1", "Real-time operational telemetry (Mode, W cm, T val)"],
                    ].map(([ref, name, qty, purpose]) => (
                      <tr key={ref}>
                        <td className="p-3 font-mono text-[#168CFF]">{ref}</td>
                        <td className="p-3 font-semibold text-white">{name}</td>
                        <td className="p-3">{qty}</td>
                        <td className="p-3 text-[#B8C1D1]">{purpose}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* UN SDG Alignment */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="bg-[#080D19] p-4 rounded border border-[#273449]">
                <span className="text-xs font-bold text-amber-400 block mb-1">SDG 7: Clean Energy</span>
                <p className="text-xs text-[#B8C1D1]">Harnessing continuous ocean kinetic wave energy to diversify decentralized electricity generation.</p>
              </div>
              <div className="bg-[#080D19] p-4 rounded border border-[#273449]">
                <span className="text-xs font-bold text-emerald-400 block mb-1">SDG 13: Climate Action</span>
                <p className="text-xs text-[#B8C1D1]">Zero carbon emissions hardware with storm resilience against extreme climate events.</p>
              </div>
              <div className="bg-[#080D19] p-4 rounded border border-[#273449]">
                <span className="text-xs font-bold text-blue-400 block mb-1">SDG 14: Life Below Water</span>
                <p className="text-xs text-[#B8C1D1]">Closed-loop design preventing marine debris from storm-shattered offshore equipment.</p>
              </div>
            </div>
          </section>
          </ScrollReveal>
        )}

        {/* TAB 3: SOFTWARE & AUTONOMOUS NAVIGATION */}
        {(activeTab === "overview" || activeTab === "software") && (
          <ScrollReveal animation="fade-up" duration={520}>
          <section className="space-y-6">
            <SectionHeader
              title="Programming & Autonomous Navigation"
              subtitle="Winner of the NRL 2026 Autonomous Navigation Champions award: Deterministic state logic and sensor processing."
              accent="magenta"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-6 space-y-4">
                <GlowingEdgeCard className="rounded-lg" innerClassName="p-6 space-y-4">
                  <h3 className="font-heading font-black text-xl text-white uppercase tracking-tight">
                    Deterministic Firmware Architecture
                  </h3>
                  <p className="text-sm text-[#B8C1D1] leading-relaxed">
                    Rather than relying on heavy operating systems with non-deterministic thread latency, our competition robot executes an embedded state machine running at 100 Hz. Ultrasonic echo times are converted directly to safety clearance vectors.
                  </p>
                  <ul className="space-y-2 text-xs text-[#B8C1D1]">
                    {["Non-blocking millisecond timing loops", "Dual-stage ultrasonic noise rejection filter", "Emergency stop interrupt routine on communications drop"].map((f, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#E91E79]" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </GlowingEdgeCard>

                <GlowingEdgeCard className="rounded-lg" innerClassName="p-6 space-y-3">
                  <h4 className="font-heading font-bold text-sm text-white">Autonomous Scoring Routine</h4>
                  <p className="text-xs text-[#B8C1D1] leading-relaxed">
                    During the Autonomous Challenge round, the robot self-navigated across the arena, aligned with designated challenge targets, and successfully scored without driver intervention.
                  </p>
                </GlowingEdgeCard>
              </div>

              <div className="lg:col-span-6">
                <div className="bg-[#080D19] border border-[#273449] rounded-xl overflow-hidden font-mono text-xs">
                  <div className="bg-[#101827] px-4 py-2.5 border-b border-[#273449] flex items-center justify-between text-[#7E8B9F]">
                    <span>Arduino C++ / Firmware Core</span>
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] text-[#168CFF]">Compiled &amp; Verified</span>
                      <button
                        type="button"
                        onClick={handleCopyFirmware}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded bg-[#080D19] border border-[#273449] hover:border-[#168CFF] text-[10px] text-white transition-colors"
                      >
                        {copiedCode ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-400" />
                            <span className="text-emerald-400">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                  <pre className="p-4 text-xs text-[#B8C1D1] overflow-x-auto leading-relaxed max-h-[380px]">
                    {FIRMWARE_CODE}
                  </pre>
                </div>
              </div>
            </div>
          </section>
          </ScrollReveal>
        )}

        {/* TAB 4: TESTING, CAD & DOCUMENTATION */}
        {(activeTab === "overview" || activeTab === "testing") && (
          <ScrollReveal animation="fade-up" duration={520}>
          <section className="bg-[#101827] border border-[#273449] rounded-xl p-6 sm:p-8 space-y-6">
            <SectionHeader
              title="Development Timeline & Technical Documentation"
              subtitle="Verified engineering stages, CAD files, and test protocols."
              accent="blue"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {robot.developmentStages.map((stage, idx) => (
                <ScrollReveal
                  key={idx}
                  animation="flip-up"
                  delay={idx * 75}
                  duration={480}
                  className="h-full"
                >
                  <div className="bg-[#080D19] p-5 rounded-xl border border-[#273449] hover:border-[#168CFF]/60 transition-colors space-y-2 h-full">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono text-[#168CFF] font-bold">{stage.stage}</span>
                      <span className="text-[10px] font-tech text-emerald-400 bg-emerald-950/50 px-2 py-0.5 rounded border border-emerald-800">
                        {stage.status}
                      </span>
                    </div>
                    <h4 className="font-heading font-bold text-sm text-white">{stage.title}</h4>
                    <p className="text-xs text-[#B8C1D1] leading-relaxed">{stage.description}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <div className="pt-4 border-t border-[#273449] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-[#7E8B9F]">
                Specifications not supplied say <strong className="text-white">&ldquo;To be updated&rdquo;</strong>. Real files available for download above.
              </div>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => openPdfModal("engineering")}
                  className="inline-flex items-center gap-2 text-xs font-heading font-bold text-[#168CFF] hover:underline"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>View Engineering Portfolio (PDF)</span>
                </button>
                <button
                  onClick={() => openPdfModal("changemaker")}
                  className="inline-flex items-center gap-2 text-xs font-heading font-bold text-[#E91E79] hover:underline"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>View Changemaker Portfolio (PDF)</span>
                </button>
              </div>
            </div>
          </section>
          </ScrollReveal>
        )}

      </div>

      {/* Lightbox */}
      <Lightbox
        isOpen={lightboxOpen}
        images={engineeringPhotos}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxOpen(false)}
        onPrev={() => setLightboxIndex((prev) => (prev > 0 ? prev - 1 : engineeringPhotos.length - 1))}
        onNext={() => setLightboxIndex((prev) => (prev < engineeringPhotos.length - 1 ? prev + 1 : 0))}
      />

      {/* PDF Viewer Modal */}
      <PDFViewerModal
        isOpen={pdfOpen}
        onClose={() => setPdfOpen(false)}
        pdfUrl={
          activePdf === "engineering"
            ? siteImages.documents.engineeringPdf
            : siteImages.documents.changemakerPdf
        }
        title={
          activePdf === "engineering"
            ? "Engineering Portfolio (24 Pages) — TEAM 11 CM SHRI"
            : "Changemaker Portfolio (14 Pages) — TEAM 11 CM SHRI"
        }
        downloadFilename={
          activePdf === "engineering"
            ? "TEAM-11-ENGINEERING-PORTFOLIO.pdf"
            : "TEAM-11-CHANGEMAKER-PORTFOLIO.pdf"
        }
      />
    </div>
  );
}

