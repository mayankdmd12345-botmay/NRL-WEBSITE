"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Cpu,
  Wrench,
  Activity,
  Layers,
  ArrowRight,
  ShieldCheck,
  Zap,
  Radio,
  FileCheck,
  Box,
} from "lucide-react";
import { useData } from "@/context/DataContext";
import SectionHeader from "@/components/common/SectionHeader";
import Lightbox from "@/components/common/Lightbox";
import ScrollReveal from "@/components/common/ScrollReveal";
import { siteImages } from "@/data/siteImages";
import InteractiveRobotSuite from "@/components/robot/InteractiveRobotSuite";
import RobotPerformanceBenchmarks from "@/components/robot/RobotPerformanceBenchmarks";
import GlowingEdgeCard from "@/components/common/GlowingEdgeCard";
import PageHeroBanner from "@/components/common/PageHeroBanner";

export default function OurRobotPage() {
  const { robot } = useData();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const robotGallery = [
    {
      url: siteImages.robot.competition,
      title: "HyperDrive-V1 Chassis Frame",
      caption: "Structural aluminum frame and 4-wheel drive gearing.",
    },
    {
      url: siteImages.team.groupWithRobot,
      title: "Robot & Wireless Controller Display",
      caption: "Team members displaying the arena robot and handheld wireless controller.",
    },
    {
      url: siteImages.hero.winningTeam,
      title: "Post-Match Victory Celebration",
      caption: "HyperDrive-V1 held by the drive team following victory.",
    },
    {
      url: siteImages.branding.bannerFabric,
      title: "Competition Arena Presence",
      caption: "Arena banner and team pit setup.",
    },
  ];

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <div className="min-h-screen bg-transparent py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* HEADER */}
        <PageHeroBanner
          badge="OFFICIAL ARENA ROBOT"
          telemetryTag={`NRL 2026 — HYPERDRIVE • ${robot.name}`}
          titlePrefix="OUR ROBOT:"
          titleHighlight={robot.name}
          subtitle={`${robot.season} • ${robot.category}`}
          description="Engineered from the ground up for high agility, low center of gravity, and autonomous precision. Tested extensively across rigorous field trials to compete in the National Robotics League 2026 HYPERDRIVE arena."
          accent="blue"
          metrics={[
            { label: "CAD Assembly Parts", value: 1821, accent: "blue" },
            { label: "Peak Motor Speed", value: 450, suffix: " RPM", accent: "magenta" },
            { label: "PID Control Loop", value: 200, suffix: " Hz", accent: "violet" },
            { label: "RF Link Latency", value: 10, prefix: "<", suffix: " ms", accent: "emerald" },
          ]}
        />

        {/* INTERACTIVE ROBOT ILLUSTRATION SUITE */}
        <ScrollReveal animation="fade-up" duration={520}>
          <section className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <Box className="w-5 h-5 text-[#168CFF]" />
              <h2 className="font-heading font-black text-xl text-white uppercase tracking-tight">
                Interactive Robot Explorer
              </h2>
              <span className="text-[10px] font-mono text-[#168CFF] bg-[#168CFF]/10 px-2 py-0.5 rounded border border-[#168CFF]/30">
                CAD Outlining · Wiring · 4WD Sim · Arena Path
              </span>
            </div>
            <InteractiveRobotSuite />
          </section>
        </ScrollReveal>

        {/* HERO SHOWCASE & SPECS TABLE */}
        <ScrollReveal animation="fade-up" duration={600}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Photo (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div
              className="relative w-full h-80 sm:h-[420px] rounded-lg overflow-hidden border border-[#273449] cursor-pointer group bg-[#101827]"
              onClick={() => openLightbox(0)}
            >
              <Image
                src={robot.heroImage || "/images/robot/competition-robot.jpg"}
                alt={`${robot.name} Competition Robot`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 700px"
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080D19] via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white bg-[#080D19]/90 p-2.5 rounded border border-[#273449]">
                <span className="font-heading font-bold">{robot.name} — Real Competition Photo</span>
                <span className="text-[#168CFF] font-tech uppercase font-bold text-[11px]">Click to Expand</span>
              </div>
            </div>

            {/* Quick Badges */}
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="bg-[#101827] p-3 rounded border border-[#273449]">
                <span className="text-[10px] text-[#7E8B9F] block font-tech uppercase">Configuration</span>
                <span className="text-xs font-bold text-white">4-Wheel Drive</span>
              </div>
              <div className="bg-[#101827] p-3 rounded border border-[#273449]">
                <span className="text-[10px] text-[#7E8B9F] block font-tech uppercase">Status</span>
                <span className="text-xs font-bold text-emerald-400">Field Proven</span>
              </div>
              <div className="bg-[#101827] p-3 rounded border border-[#273449]">
                <span className="text-[10px] text-[#7E8B9F] block font-tech uppercase">Award</span>
                <span className="text-xs font-bold text-[#E91E79]">Autonomous Winner</span>
              </div>
            </div>
          </div>

          {/* Specifications Table (5 cols) */}
          <GlowingEdgeCard className="lg:col-span-5 rounded-lg" innerClassName="p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[#273449] pb-3">
              <h3 className="font-heading font-black text-lg text-white uppercase tracking-tight">
                Technical Specifications
              </h3>
              <span className="text-[10px] font-mono text-[#168CFF] bg-[#168CFF]/10 px-2 py-0.5 rounded border border-[#168CFF]/30">
                Verified
              </span>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between py-1.5 border-b border-[#273449]/50">
                <span className="text-[#7E8B9F]">Robot Name</span>
                <span className="font-semibold text-white">{robot.name}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-[#273449]/50">
                <span className="text-[#7E8B9F]">Season / League</span>
                <span className="font-semibold text-white">{robot.season}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-[#273449]/50">
                <span className="text-[#7E8B9F]">Chassis Frame</span>
                <span className="font-semibold text-white text-right max-w-[200px]">Aluminum 6061 Extrusions</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-[#273449]/50">
                <span className="text-[#7E8B9F]">Drive Actuators</span>
                <span className="font-semibold text-white">4x High-Torque DC Motors</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-[#273449]/50">
                <span className="text-[#7E8B9F]">Controller System</span>
                <span className="font-semibold text-white text-right max-w-[200px]">Dual-Stick Wireless Remote</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-[#273449]/50">
                <span className="text-[#7E8B9F]">Autonomous Sensors</span>
                <span className="font-semibold text-white text-right max-w-[200px]">Ultrasonic, Line Arrays, IMU</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-[#273449]/50">
                <span className="text-[#7E8B9F]">Physical Dimensions</span>
                <span className="text-[#B8C1D1] italic">{robot.mechanical.dimensions}</span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-[#7E8B9F]">Total System Weight</span>
                <span className="text-[#B8C1D1] italic">{robot.mechanical.weight}</span>
              </div>
            </div>

            <div className="pt-2 text-[11px] text-[#7E8B9F] bg-[#080D19] p-3 rounded border border-[#273449]">
              * Dimensions and exact weight to be confirmed upon final competition weigh-in documentation.
            </div>
          </GlowingEdgeCard>

        </div>
        </ScrollReveal>

        {/* SUBSYSTEM BREAKDOWNS */}
        <ScrollReveal animation="fade-up" delay={100} duration={540}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Mechanical */}
          <GlowingEdgeCard className="rounded-lg h-full" innerClassName="p-6 space-y-3">
            <div className="flex items-center gap-2 text-[#168CFF] font-heading font-bold text-sm">
              <Wrench className="w-4 h-4" />
              <span>Mechanical Subsystem</span>
            </div>
            <p className="text-xs text-[#B8C1D1] leading-relaxed">
              {robot.mechanical.description}
            </p>
            <div className="pt-2 border-t border-[#273449] text-xs text-[#7E8B9F]">
              <strong className="text-white block mb-0.5">Drivetrain:</strong>
              {robot.mechanical.drivetrain}
            </div>
          </GlowingEdgeCard>

          {/* Electronics */}
          <GlowingEdgeCard className="rounded-lg h-full" innerClassName="p-6 space-y-3">
            <div className="flex items-center gap-2 text-[#E91E79] font-heading font-bold text-sm">
              <Activity className="w-4 h-4" />
              <span>Electronics & Power</span>
            </div>
            <p className="text-xs text-[#B8C1D1] leading-relaxed">
              {robot.electronics.description}
            </p>
            <div className="pt-2 border-t border-[#273449] text-xs text-[#7E8B9F]">
              <strong className="text-white block mb-0.5">Microcontroller:</strong>
              {robot.electronics.microcontroller}
            </div>
          </GlowingEdgeCard>

          {/* Programming */}
          <GlowingEdgeCard className="rounded-lg h-full" innerClassName="p-6 space-y-3">
            <div className="flex items-center gap-2 text-white font-heading font-bold text-sm">
              <Cpu className="w-4 h-4 text-[#168CFF]" />
              <span>Embedded Control</span>
            </div>
            <p className="text-xs text-[#B8C1D1] leading-relaxed">
              {robot.programming.description}
            </p>
            <div className="pt-2 border-t border-[#273449] text-xs text-[#7E8B9F]">
              <strong className="text-white block mb-0.5">Architecture:</strong>
              {robot.programming.architecture}
            </div>
          </GlowingEdgeCard>
        </div>
        </ScrollReveal>

        {/* INTERACTIVE TELEMETRY & PERFORMANCE PROFILES */}
        <ScrollReveal animation="flip-up" delay={80} duration={540}>
          <RobotPerformanceBenchmarks />
        </ScrollReveal>

        {/* ROBOT PHOTO GALLERY */}
        <ScrollReveal animation="fade-up" delay={100} duration={540}>
        <section className="space-y-6">
          <SectionHeader
            title="Robot Visual Gallery"
            subtitle="Authentic photos of HyperDrive-V1 throughout fabrication and competition."
            accent="blue"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {robotGallery.map((item, index) => (
              <ScrollReveal
                key={index}
                animation="zoom-in"
                delay={index * 70}
                duration={480}
                className="h-full"
              >
                <div
                  className="group bg-[#101827] border border-[#273449] hover:border-[#168CFF] rounded-xl overflow-hidden cursor-pointer transition-smooth shadow h-full flex flex-col"
                  onClick={() => openLightbox(index)}
                >
                  <div className="relative w-full h-48 bg-[#080D19]">
                    <Image
                      src={item.url}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 300px"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-3.5">
                    <h4 className="font-heading font-bold text-xs text-white truncate">{item.title}</h4>
                    <p className="text-[11px] text-[#7E8B9F] line-clamp-1 mt-0.5">{item.caption}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>
        </ScrollReveal>

      </div>

      <Lightbox
        isOpen={lightboxOpen}
        images={robotGallery}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxOpen(false)}
        onPrev={() => setLightboxIndex((prev) => (prev > 0 ? prev - 1 : robotGallery.length - 1))}
        onNext={() => setLightboxIndex((prev) => (prev < robotGallery.length - 1 ? prev + 1 : 0))}
      />
    </div>
  );
}

