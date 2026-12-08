"use client";

import React from "react";
import Link from "next/link";
import { Box, ArrowRight, Cpu, Users, Trophy, Radio, Camera } from "lucide-react";
import Hero from "@/components/home/Hero";
import RobotPillarsShowcase from "@/components/home/RobotPillarsShowcase";
import PortfoliosSection from "@/components/home/PortfoliosSection";
import HeroCircularGallery from "@/components/common/HeroCircularGallery";
import LandingPreloader from "@/components/common/LandingPreloader";
import PartnerLogoTicker from "@/components/common/PartnerLogoTicker";
import TechMarquee from "@/components/common/TechMarquee";
import RobotViewer3D from "@/components/home/RobotViewer3D";
import KineticSplitHeading from "@/components/common/KineticSplitHeading";
import ScrollReveal from "@/components/common/ScrollReveal";
import AnimatedCounter from "@/components/common/AnimatedCounter";
import GlowingEdgeCard from "@/components/common/GlowingEdgeCard";

const SEASON_TELEMETRY = [
  { label: "CAD Assembly Parts", value: 1821, suffix: "", icon: Cpu, color: "#168CFF" },
  { label: "Student Engineers", value: 10, suffix: "", icon: Users, color: "#E91E79" },
  { label: "NRL 2026 Trophies", value: 2, suffix: "×", icon: Trophy, color: "#F59E0B" },
  { label: "RF Link Latency", value: 10, prefix: "<", suffix: " ms", icon: Radio, color: "#10B981" },
  { label: "Archive Media", value: 158, suffix: "+", icon: Camera, color: "#A855F7" },
];

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <LandingPreloader />
      <Hero />

      {/* Partner, School & Team Logo Ticker Strip */}
      <PartnerLogoTicker />

      {/* Clean Kinetic Typography Marquee */}
      <div className="bg-[#101827]/75 border-y border-[#8B5CF6]/20">
        <TechMarquee
          items={[
            "TEAM 11 CM SHRI",
            "NRL 2026 HYPERDRIVE",
            "AUTONOMOUS NAVIGATION CHAMPIONS",
            "THE CHANGEMAKERS AWARD",
            "CMS SEC-11 ROHINI",
            "FIELD PROVEN ROBOTICS",
          ]}
          speed={26}
        />
      </div>

      {/* Live Animated Season Telemetry Strip */}
      <section className="py-10 bg-transparent border-b border-[#8B5CF6]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {SEASON_TELEMETRY.map((item, idx) => {
              const Icon = item.icon;
              return (
                <ScrollReveal
                  key={item.label}
                  animation="flip-up"
                  delay={idx * 70}
                  duration={480}
                  className="h-full"
                >
                  <GlowingEdgeCard className="rounded-xl h-full" innerClassName="p-4 sm:p-5 justify-between">
                    <div className="flex items-center justify-between mb-2.5">
                      <span
                        className="w-8 h-8 rounded-lg flex items-center justify-center border"
                        style={{
                          backgroundColor: `${item.color}1A`,
                          borderColor: `${item.color}45`,
                          color: item.color,
                        }}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="text-[10px] font-mono text-[#7E8B9F] uppercase">
                        UNIT #297
                      </span>
                    </div>
                    <div>
                      <div className="font-heading font-black text-2xl sm:text-3xl text-white tracking-tight">
                        <AnimatedCounter
                          value={item.value}
                          prefix={item.prefix}
                          suffix={item.suffix}
                        />
                      </div>
                      <div className="text-[11px] font-tech uppercase tracking-wider text-[#B8C1D1] mt-0.5">
                        {item.label}
                      </div>
                    </div>
                  </GlowingEdgeCard>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3D Robot CAD Assembly Section */}
      <section className="py-12 md:py-16 bg-transparent border-b border-[#8B5CF6]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <ScrollReveal animation="fade-up" duration={480}>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#168CFF]/15 border border-[#168CFF]/30 text-[#168CFF] text-[11px] font-mono font-bold uppercase tracking-widest mb-2">
                  <Box className="w-3.5 h-3.5" />
                  <span>3D CAD ASSEMBLY • 1,821 PARTS (robot.glb)</span>
                </div>
                <div>
                  <KineticSplitHeading
                    prefix="HYPERDRIVE-V1"
                    highlight="3D"
                    outline="CAD"
                    fontVariant="hkg"
                    className="fluid-section-title"
                    showUnderline
                  />
                </div>
              </div>
              <Link
                href="/our-robot"
                className="btn-specular inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#E91E79] via-[#8B5CF6] to-[#168CFF] text-white font-wide font-bold text-xs uppercase tracking-wider hover:opacity-95 transition-opacity self-start sm:self-auto"
              >
                <span>Full Robot Specs</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </ScrollReveal>

          <ScrollReveal animation="zoom-in" delay={90} duration={560}>
            <div className="relative w-full h-[340px] sm:h-[440px] lg:h-[540px] rounded-2xl overflow-hidden border border-[#8B5CF6]/30 shadow-2xl">
              <RobotViewer3D />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Animated 5-Pillar Bot Showcase */}
      <RobotPillarsShowcase />

      {/* Engineering & Team Portfolios */}
      <PortfoliosSection />

      {/* 3D WebGL Animated Gallery (All Photos) */}
      <section className="py-12 md:py-16 bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal animation="fade-up" duration={520}>
            <HeroCircularGallery showViewAllLink />
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
